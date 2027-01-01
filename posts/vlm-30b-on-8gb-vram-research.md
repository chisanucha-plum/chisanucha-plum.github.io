---
title: "อ่านเอกสารด้วย VLM 30B บนการ์ดจอ 8 GB ทำอะไรได้บ้าง"
date: "2026-12-31"
readingTime: "16 min"
excerpt: "ไล่ตัวเลข VRAM ของ Muse Glimmer 1.5 บน RTX 5060 8 GB แล้วเทียบ 3 วิธีทำระบบอ่านเอกสารที่ใช้งานจริงและมีมุมวิจัยต่อได้ ทั้ง Knowledge Distillation, Cloud QLoRA กับ Quantization และ Hybrid Pipeline กับ Prefix Caching"
tags: ["VLM", "Quantization", "Distillation", "Research"]
---

ถ้าจะจับโมเดล Vision-Language (VLM) ขนาด 30B แบบ dense อย่าง Meta Muse Glimmer 1.5 มา fine-tune บนการ์ดจอ 8 GB อย่าง NVIDIA GeForce RTX 5060 ตรงๆ จะติดเพดานตั้งแต่ตอนโหลด weight ยังไปไม่ถึงขั้นคำนวณ gradient หรือเก็บ activation เลย

สาเหตุเป็นเรื่องขนาดหน่วยความจำล้วนๆ ด้านล่างนี้คือตัวเลขที่คำนวณจริง เทียบกับโมเดลเล็กลงมาอย่าง 4B และ 8B รวมถึง 3 วิธีที่ยังใช้การ์ด 8 GB ทำงานอ่านเอกสารและต่อยอดเป็นงานวิจัยได้

## ทำไม 8 GB ถึงเอา 30B ไม่อยู่

ตามสเปกที่เปิดให้ใช้งาน Muse Glimmer 1.5 มีพารามิเตอร์รวมราว 29.6B (นับรวม perception encoder แบบ ViT-G/14 ขนาดประมาณ 1.8B) สถาปัตยกรรมสลับ attention แบบ `[Local, Local, Local, Global]` ใช้ sliding window 2,048 tokens และ Grouped-Query Attention (32 Q heads ต่อ 2 KV heads) รับภาพได้สูงสุด 4,096 visual tokens ต่อหน้า และขยาย context ได้ถึง 1M tokens

ส่วน NVIDIA GeForce RTX 5060 รุ่น 8 GB (Blackwell) ใช้ GDDR7 บัส 128-bit แบนด์วิดท์ 448 GB/s และรองรับ FP4 / NVFP4 บน Tensor Core รุ่นที่ 5 แรงคำนวณพอใช้ได้ ปัญหาอยู่ที่ความจุ 8 GB เท่านั้น

คิดแบบเร็วๆ เฉพาะ weight ดิบตามสูตร `params × (bits / 8)` ได้ตามโค้ดนี้

```python
def weight_gb(params_b, bits_per_param):
    return params_b * (bits_per_param / 8.0)

models = [
    ("Muse Glimmer 1.5 (29.6B)", 29.6),
    ("Qwen3-VL-8B (8.0B)", 8.0),
    ("Qwen3-VL-4B (4.0B)", 4.0),
]

for name, p in models:
    print(
        f"{name:26s} | FP16={weight_gb(p,16):5.1f} GB"
        f" | INT8={weight_gb(p,8):5.1f} GB"
        f" | 4-bit={weight_gb(p,4):5.1f} GB"
        f" | Q4_K_M(~4.8bpw)={weight_gb(p,4.8):5.1f} GB"
        f" | IQ3_XXS(~3.06bpw)={weight_gb(p,3.06):5.1f} GB"
    )
# Muse Glimmer 1.5 (29.6B)   | FP16= 59.2 GB | INT8= 29.6 GB | 4-bit= 14.8 GB | Q4_K_M(~4.8bpw)= 17.8 GB | IQ3_XXS(~3.06bpw)= 11.3 GB
# Qwen3-VL-8B (8.0B)         | FP16= 16.0 GB | INT8=  8.0 GB | 4-bit=  4.0 GB | Q4_K_M(~4.8bpw)=  4.8 GB | IQ3_XXS(~3.06bpw)=  3.1 GB
# Qwen3-VL-4B (4.0B)         | FP16=  8.0 GB | INT8=  4.0 GB | 4-bit=  2.0 GB | Q4_K_M(~4.8bpw)=  2.4 GB | IQ3_XXS(~3.06bpw)=  1.5 GB
```

| โมเดล | FP16 (Weight ดิบ) | 4-bit (Weight ดิบ) | Q4_K_M (~4.8 bpw) | IQ3_XXS (~3.06 bpw) |
|---|---|---|---|---|
| Muse Glimmer 1.5 (29.6B) | 59.2 GB | 14.8 GB | 17.8 GB | 11.3 GB |
| Qwen3-VL-8B (8.0B) | 16.0 GB | 4.0 GB | 4.8 GB | 3.1 GB |
| Qwen3-VL-4B (4.0B) | 8.0 GB | 2.0 GB | 2.4 GB | 1.5 GB |

ตัวเลขในตารางยังแค่ weight ดิบ พอไปดูไฟล์ที่ Meta ปล่อยจริงบน Hugging Face ชุด `meta-models/Muse-Glimmer-1.5-30B-NVFP4` กินพื้นที่ราว 21.8 GiB และรุ่น INT4 ราว 22.1 GiB เพราะรวม scale metadata บางเลเยอร์ที่ยังละเอียดกว่า 4-bit และตัว vision encoder เข้าไปด้วย

ยังไม่จบแค่นั้น พอเปิดเทรนหรือรันเอกสารจริงยังมีของกิน VRAM อีกสี่อย่าง

1. Activation memory จากภาพหน้าเอกสารความละเอียดสูง โดยเฉพาะเมื่อหนึ่งหน้าแตกออกมาได้ถึง 4,096 visual tokens
2. Gradient และ optimizer state ของ LoRA adapter ต่อให้ใช้ QLoRA กับ paged optimizer ช่วยพักช่วงพีค ก็ยังต้องใช้ VRAM ทำงานอยู่ดี
3. KV cache ที่โตตามความยาว context และจำนวนหน้าที่ส่งเข้าไปพร้อมกัน
4. หน่วยความจำของ CUDA, cuBLAS และระบบปฏิบัติการบนเครื่องทำงาน

เมื่อตัวเลขออกมาแบบนี้ ทางเลือกบนการ์ด 8 GB มีอยู่สามทาง คือย่อขนาดโมเดลลงเหลือ 4B ถึง 8B, แยกเครื่องเทรนไปอยู่บน Cloud แล้วค่อยบีบมารัน, หรือตัดจำนวน visual tokens ที่ส่งเข้าโมเดลให้น้อยที่สุด

## วิธีที่ 1: ปั้นโมเดลเล็กด้วย Knowledge Distillation

ถ้าต้องจบงานทั้งเทรนและรันบน 8 GB วิธีนี้เขียนเป็นงานวิจัยได้ชัดสุด เราใช้ Muse Glimmer 1.5 เป็นครู (Teacher) แล้วย้ายความรู้เฉพาะงานเอกสารลงโมเดลนักเรียน (Student) ขนาด 4B หรือ 8B อย่าง Qwen3-VL-4B และ Qwen3-VL-8B (จากรายงาน `arXiv:2511.21631`)

![Knowledge Distillation Teacher-Student Diagram](assets/posts/vlm-kd.png)
*ภาพจาก Wikimedia Commons (`File:Knowledge-distillation-example.png`, CC0): Knowledge Distillation แบบ Teacher-Student ที่รวม distillation loss จาก soft labels ของครูกับ student loss จากเฉลยจริง*

แนวคิดดั้งเดิมของ Hinton, Vinyals และ Dean (2015) เทรนโมเดลเล็กด้วยผลรวมของ cross-entropy จากเฉลยจริงกับ KL divergence เทียบ soft probabilities ที่ปรับด้วย temperature $T$ ของครู

$$\mathcal{L}_{\text{KD}} = (1 - \alpha)\,\mathcal{L}_{\text{CE}}(y, \sigma(z_s)) + \alpha\, T^2\, D_{\text{KL}}\!\left(\sigma\!\left(\frac{z_t}{T}\right) \;\middle\|\; \sigma\!\left(\frac{z_s}{T}\right)\right)$$

แต่ถ้าเรียกครูผ่าน API จนดึง logits ออกมาตรงๆ ไม่ได้ งาน *Distilling Step-by-Step!* ของ Hsieh และคณะ (2023) เสนอวิธีที่ทำตามง่ายกว่า คือให้ครูสร้างทั้งคำตอบปลายทาง (เช่น JSON ที่ดึงจากบิล) และคำอธิบายเหตุผลทีละขั้น (Chain-of-Thought) มาเทรนนักเรียนแบบ multi-task ช่วยลดปริมาณข้อมูลที่ต้องใช้เมื่อเทียบกับการเทรนด้วยคำตอบอย่างเดียว

ลำดับงานคร่าวๆ เป็นแบบนี้

1. เรียก Muse Glimmer 1.5 (open-weights ภายใต้ Apache 2.0) ผ่าน API หรือเช่า Cloud GPU ชั่วคราวมาสร้างคู่คำถาม-คำตอบ, JSON schema และเหตุผลประกอบ
2. กรองชุดข้อมูลก่อนเทรนทุกครั้ง ใช้ทั้งกฎอัตโนมัติ (เช็กยอดรวมในใบแจ้งหนี้, เช็กฟอร์แมตวันที่, เช็ก schema JSON) และสุ่มตรวจด้วยมือ ถ้าครูตอบผิดแล้วเราเอาไปเทรนตรงๆ นักเรียนจะจำความผิดนั้นไปด้วย
3. เอาชุดข้อมูลที่ผ่านการกรองมา fine-tune Qwen3-VL-4B (weight 4-bit ราว 2.0 GB) หรือ Qwen3-VL-8B (ราว 4.0 GB) ด้วย QLoRA บน RTX 5060 8 GB เปิด gradient checkpointing และคุมความละเอียดภาพให้อยู่แค่ระดับที่อ่านตัวอักษรไทยออกชัด
4. วัดเทียบทั้ง Student ก่อนเทรน, Student หลังเทรน และ Teacher บนชุดทดสอบที่แยกเทมเพลตเอกสารออกจากชุดเทรน

ในฝั่งเปเปอร์ จุดที่น่าเขียนคือการถ่ายทอดงานอ่านเอกสารภาษาไทยหรือเอกสารเฉพาะทางจาก VLM 30B ลงมาบนโมเดล 4B ถึง 8B ใต้ข้อจำกัดการ์ดจอ 8 GB โดยรายงานคู่กันทั้ง Field F1, Exact Match, อัตราที่ JSON ผ่าน schema, latency (TTFT กับ tokens/s), peak VRAM และต้นทุนต่อ 1,000 หน้า

## วิธีที่ 2: เทรน QLoRA บน Cloud แล้วบีบอัดมารัน Local

กรณีจำเป็นต้องใช้ Muse Glimmer 1.5 เป็นโมเดลหลักตอนใช้งานจริง ต้องแยกฝั่งเทรนไปเช่า Cloud GPU (VRAM 40 ถึง 80 GB แบบรายชั่วโมง) แล้วค่อยลดขนาดไฟล์นำกลับมารันบนเครื่อง 8 GB

![LoRA Architecture Diagram](assets/posts/vlm-lora.png)
*ภาพจาก Hugging Face PEFT Documentation: LoRA ตรึง weight เดิม $W$ แล้วฝึกเฉพาะเมทริกซ์อันดับต่ำ $A$ กับ $B$ จากนั้นค่อย merge กลับเข้าโมเดลเมื่อจบการเทรน*

Hu และคณะ (2021) ออกแบบ LoRA ให้ตรึง weight เดิม $W \in \mathbb{R}^{d \times k}$ แล้วแทรกเมทริกซ์เล็ก $B \in \mathbb{R}^{d \times r}$ และ $A \in \mathbb{R}^{r \times k}$ โดยให้ $r \ll \min(d, k)$

$$h = Wx + \frac{\alpha}{r} BAx$$

ต่อมา Dettmers และคณะ (2023) เสนอ QLoRA เพื่อลดหน่วยความจำตอนเทรนเพิ่มอีกสามชั้น คือ 4-bit NormalFloat (`NF4`), Double Quantization สำหรับบีบ scaling constants และ Paged Optimizers สำหรับกันหน่วยความจำชนเพดานช่วง batch ยาว

พอ merge adapter บน Cloud เสร็จ ขั้นถัดไปคือแปลงเป็นไฟล์ `Q4_K_M` หรือ `IQ3_XXS` สำหรับ `llama.cpp` แล้วตั้ง `-ngl` แบ่งบางเลเยอร์ไว้ใน VRAM กับ offload ส่วนที่เหลือไป RAM เครื่อง หรือทดสอบ `NVFP4` ของ Blackwell ที่ใช้ floating-point 4-bit แบบ block scaling บน Tensor Core รุ่นที่ 5

แต่พอลงเครื่อง 8 GB คอขวดจะย้ายจากความจุไปเป็นแบนด์วิดท์ทันที GDDR7 ของ RTX 5060 วิ่งได้ที่ 448 GB/s ส่วนเลเยอร์ที่ล้นไป RAM เครื่องต้องเดินทางข้าม PCIe ความเร็วจึงร่วงหนัก วิธีนี้จึงเหมาะกับงาน batch ข้ามคืนที่ไม่รีบ หรือเอาไว้ทำ quantization ablation study มากกว่างานแชตโต้ตอบ

ถ้าเลือกมุม ablation แนะนำให้อิงหลักจาก GPTQ (Frantar และคณะ, 2022) และ AWQ (Lin และคณะ, 2023) เพื่ออธิบายว่าทำไมการปัดเศษแบบไม่ดู activation ถึงทำให้ตัวเลขจำนวนเงิน วันที่ และตารางหลายคอลัมน์พังก่อนข้อความปกติ ลองเทียบ `BF16`, `NVFP4`, `Q4_K_M` และ `IQ3_XXS` บนชุดเอกสารที่มีตัวเลขเยอะจะเห็น trade-off ชัดมาก

## วิธีที่ 3: Hybrid Pipeline กับ Prefix Caching

ถ้าไม่อยากแตะสถาปัตยกรรมโมเดลเลย อีกทางคือลดจำนวน token ที่ป้อนเข้าไป

Vision Transformer (Dosovitskiy และคณะ, 2020) ตัดภาพเป็น patch แล้วแปลงเป็นลำดับ token เอกสารที่มีขอบว่างหรือหัวกระดาษซ้ำๆ เลยอาจกินโควตาได้ถึง 4,096 visual tokens บน Muse Glimmer 1.5 ทั้งที่ข้อความที่อยากได้จริงอยู่แค่ตรงตารางหรือช่องยอดสุทธิ

งานอ่านเอกสารมีแนวทางตั้งต้นสองแบบที่มักถูกหยิบมาเทียบ คือ Donut (Kim และคณะ, 2022) ที่อ่านภาพตรงๆ แบบไม่ใช้ OCR กับ LayoutLMv3 (Huang และคณะ, 2022) ที่ใส่พิกัด layout เข้ามาด้วย บนเครื่อง 8 GB เราจับมาจัดเป็น cascading pipeline ได้ โดยให้ตัวตรวจจับ layout หรือ OCR น้ำหนักเบาครอปเฉพาะ Region of Interest (ROI) ก่อนส่งให้ VLM เพื่อตัด token ส่วนเกินทิ้ง

อีกตัวช่วยตอนยิงเอกสารคล้ายๆ กันจำนวนมากคือ prefix caching ตามแนว PagedAttention ใน vLLM (Kwon และคณะ, 2023) และ RadixAttention ใน SGLang (Zheng และคณะ, 2024) ระบบจะจำ KV tensors ของ system prompt, JSON schema และ template เอกสารที่ใช้ร่วมกันไว้ ทำให้ไม่ต้องคำนวณ prefill ซ้ำทุกหน้า

![SGLang RadixAttention Prefix Caching Diagram](assets/posts/vlm-radix-attn.jpg)
*ภาพจาก LMSYS / SGLang Blog: RadixAttention เก็บ KV cache ของ prefix ที่ใช้ร่วมกันไว้ใน radix tree เพื่อดึงมาใช้ซ้ำข้ามคำขอ และ evict กิ่งเก่าเมื่อหน่วยความจำเต็ม*

มีสองเรื่องที่พลาดกันบ่อยตอนวางระบบจริง

- ถ้าเอาค่าที่เปลี่ยนทุกรอบอย่าง timestamp หรือเลขที่บิลไปวางไว้หัว prompt ตัว cache hit จะกลายเป็นศูนย์ ควรกันส่วนคงที่ทั้งหมดไว้ด้านหน้า
- Cascading pipeline เสี่ยงเจอ error propagation ถ้าตัวตัด ROI ครอปช่องยอดเงินหรือรหัสสินค้าขาดตั้งแต่ขั้นแรก VLM จะเดาหรือกู้ข้อมูลนั้นกลับไม่ได้ เวลาเขียนผลทดลองจึงต้องแยกตัวเลข recall ของตัวตัด ROI ออกจากความแม่นยำการดึงข้อมูลของ VLM

## เทียบทั้ง 3 วิธีแบบสั้น

| วิธี | เทรนบน RTX 5060 8 GB ได้ไหม | ความเร็วตอนรันบน 8 GB | ความเสี่ยงหลัก | มุมเปเปอร์ที่เข้าทาง |
|---|---|---|---|---|
| 1. Knowledge Distillation (4B/8B) | ได้ (QLoRA บน 4B/8B) | สูง (อยู่ใน VRAM ล้วน) | ความผิดพลาดของครูหลุดเข้าชุดเทรน | Edge distillation, เอกสารไทย |
| 2. Cloud QLoRA + Offload | ไม่ได้ (ต้องเช่า Cloud) | ต่ำ (ติดแบนด์วิดท์ RAM offload) | ตัวเลข/ตารางเพี้ยนตอนกดบิตต่ำ | Quantization ablation |
| 3. Hybrid Pipeline + Prefix Caching | ไม่ต้องเทรน VLM (เทรนแค่ตัวตัด ROI) | ปานกลาง (ตามขนาด VLM) | Error propagation จากตัวตัดภาพ | System architecture, ลด latency |

## ถ้าจะทดลองส่งเปเปอร์ ควรวัดอะไรบ้าง

- แบ่ง train / val / test ตามเอกสารหรือเทมเพลตบริษัท กันบิลหน้าตาเดียวกันหลุดไปทั้งสองฝั่ง
- เทียบอย่างน้อย 4 ระดับ คือ `OCR + Regex/NER` → `Zero-shot Qwen3-VL-4B/8B` → `Distilled QLoRA 4B/8B` → `Teacher 30B`
- เก็บตัวเลข Field-level F1, Exact Match สำหรับช่องตัวเลข/วันที่/เลขผู้เสียภาษี, JSON schema validity, TTFT, throughput (tokens/s หรือหน้า/นาที), peak VRAM และต้นทุนต่อ 1,000 หน้า
- แยกดูจุดพลาดตามประเภทเอกสาร เช่น ตารางซ้อน ตัวหนังสือไทยเล็กหรือลายมือ และภาพเอียงหรือแสงน้อย

ถ้างบและเวลามีจำกัด เริ่มจากวิธีที่ 1 บน Qwen3-VL-4B หรือ 8B แล้วค่อยเอาขั้นครอป ROI จากวิธีที่ 3 มาใส่เป็น ablation เสริม จะคุมทั้งความเร็วบนการ์ด 8 GB และได้ตารางผลทดลองที่อ่านรู้เรื่องในเปเปอร์เดียว

## แหล่งอ้างอิง

### โมเดลและฮาร์ดแวร์
- Meta Muse Glimmer 1.5 (NVFP4 Model Card): [meta-models/Muse-Glimmer-1.5-30B-NVFP4](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B-NVFP4)
- Qwen3-VL Technical Report: [arXiv:2511.21631](https://arxiv.org/abs/2511.21631) และน้ำหนักโมเดล [Qwen3-VL-4B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct), [Qwen3-VL-8B-Instruct](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct)
- NVIDIA Developer Blog (NVFP4): [Introducing NVFP4 for Efficient and Accurate Low-Precision Inference](https://developer.nvidia.com/blog/introducing-nvfp4-for-efficient-and-accurate-low-precision-inference/)

### งานวิจัยหลัก
- Hinton, G., Vinyals, O., & Dean, J. (2015). *Distilling the Knowledge in a Neural Network*. ([arXiv:1503.02531](https://arxiv.org/abs/1503.02531))
- Hsieh, C.-Y., et al. (2023). *Distilling Step-by-Step! Outperforming Larger Language Models with Less Training Data and Smaller Model Sizes*. ([arXiv:2305.02301](https://arxiv.org/abs/2305.02301))
- Hu, E. J., et al. (2021). *LoRA: Low-Rank Adaptation of Large Language Models*. ([arXiv:2106.09685](https://arxiv.org/abs/2106.09685))
- Dettmers, T., et al. (2023). *QLoRA: Efficient Finetuning of Quantized LLMs*. ([arXiv:2305.14314](https://arxiv.org/abs/2305.14314))
- Frantar, E., et al. (2022). *GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers*. ([arXiv:2210.17323](https://arxiv.org/abs/2210.17323))
- Lin, J., et al. (2023). *AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration*. ([arXiv:2306.00978](https://arxiv.org/abs/2306.00978))
- Dosovitskiy, A., et al. (2020). *An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale*. ([arXiv:2010.11929](https://arxiv.org/abs/2010.11929))
- Kim, G., et al. (2022). *OCR-free Document Understanding Transformer (Donut)*. ([arXiv:2111.15664](https://arxiv.org/abs/2111.15664))
- Huang, Y., et al. (2022). *LayoutLMv3: Pre-training for Document AI with Unified Text and Image Masking*. ([arXiv:2204.08387](https://arxiv.org/abs/2204.08387))
- Kwon, W., et al. (2023). *Efficient Memory Management for Large Language Model Serving with PagedAttention*. ([arXiv:2309.06180](https://arxiv.org/abs/2309.06180))
- Zheng, L., et al. (2024). *SGLang: Efficient Execution of Structured Language Model Programs*. ([arXiv:2312.07104](https://arxiv.org/abs/2312.07104))

### เอกสารเครื่องมือและที่มาของภาพประกอบ
- `llama.cpp` repository: [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)
- Hugging Face PEFT Documentation: [LoRA conceptual guide](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora) และ [Quantization guide](https://huggingface.co/docs/peft/main/en/developer_guides/quantization) (ที่มาของแผนภาพ LoRA)
- vLLM Documentation: [Automatic Prefix Caching](https://docs.vllm.ai/en/latest/features/automatic_prefix_caching.html)
- LMSYS / SGLang Blog: [Fast and Expressive LLM Serving with SGLang](https://lmsys.org/blog/2024-01-17-sglang/) (ที่มาของแผนภาพ RadixAttention)
- Wikimedia Commons: [`File:Knowledge-distillation-example.png`](https://commons.wikimedia.org/wiki/File:Knowledge-distillation-example.png) โดย arvindpdmn, Varsha2018 (CC0)
