---
title: "RAG, Semantic Search และ Hybrid Search: บทเรียนจากการทำระบบค้นหาสินค้า (พ.ค. 2025)"
date: "2025-05-15"
readingTime: "12 min"
excerpt: "บันทึกช่วงพฤษภาคม 2025 ตอนทำผู้ช่วยค้นหาสินค้าบนแค็ตตาล็อก 1,000+ SKU ตั้งแต่ RAG สองเฟส, Semantic Search, BM25 ไปจนถึงการรวมผลด้วย Reciprocal Rank Fusion (RRF) พร้อมโค้ด Python และแหล่งอ้างอิง"
tags: ["RAG", "LLM", "Search", "Python"]
---

ตอนเดือนพฤษภาคม 2025 ผมมีโอกาสได้ร่วมทำผู้ช่วย AI ภายในสำหรับตอบคำถามสินค้าให้ทีมซัพพอร์ต บนชุดข้อมูลทดลองขนาด 1,000+ SKU โดยมีโจทย์ชัดคือข้อมูลสินค้าเปลี่ยนตลอด ห้ามให้โมเดลตอบมั่ว และเวลาดึงข้อมูลต้องต่ำกว่า 3 วินาที

ถ้าเอาข้อมูลสินค้าทั้งหมดไปยัดไว้ใน prompt หรือ finetune โมเดลใหม่ทุกครั้งที่มีสินค้าอัปเดต ค่าใช้จ่ายและเวลาดูแลจะบานทันที แนวทางที่ทีมเลือกจึงเป็น RAG (Retrieval-Augmented Generation) แต่พอใช้งานกับคำค้นหาจริงกลับเจอว่า Semantic Search อย่างเดียวตอบรหัสสินค้าและรุ่นเฉพาะทางพลาดบ่อย จนต้องขยับมาใช้ Hybrid Search

## 1. RAG แยกงานค้นข้อมูลออกจากงานสร้างคำตอบ

งานวิจัยของ Lewis และคณะ (2020) เสนอโครงสร้าง RAG โดยต่อระบบดึงข้อมูล (retriever) เข้ากับโมเดลภาษา (generator) เพื่อให้โมเดลตอบคำถามจากเอกสารที่ดึงมาในเวลารันจริง แทนที่จะอาศัยแต่ความรู้ที่ติดอยู่ใน weight ของโมเดล

![RAG Diagram](assets/posts/rag-wiki-diagram.svg)
*ภาพจาก Wikimedia Commons (`File:RAG_diagram.svg`, CC BY-SA 4.0, Turtlecrown): ขั้นตอนการทำ RAG ตั้งแต่แปลงเอกสารเป็น embedding ใน vector database ไปจนถึงดึง context chunks มารวมกับคำถามก่อนส่งให้ LLM ตอบ*

ในงานจริงฝั่งที่ต้องดูแลแยกเป็นสองจังหวะชัดเจน

- ฝั่ง offline (Indexing) รับเอกสารหรือรายการสินค้าเข้ามา ตัดแบ่งเป็นท่อนย่อย (chunking) แนบ metadata เช่น หมวดหมู่ ยี่ห้อ หรือรหัสสินค้า แล้วแปลงเก็บทั้งในดัชนี vector และดัชนีคำค้น
- ฝั่ง online (Retrieval & Generation) รับคำถามจากผู้ใช้ ดึงเฉพาะท่อนที่เกี่ยวข้องมากที่สุด (`top-k`) มาแปะเป็น context ร่วมกับ guardrails แล้วให้ LLM เรียบเรียงคำตอบพร้อมอ้างอิง

ข้อดีคือตอนอัปเดตสเปกสินค้าหรือเพิ่ม SKU ใหม่ เราแก้แค่ดัชนีในฐานข้อมูล ไม่ต้องเทรนโมเดลใหม่เลย

## 2. Semantic Search (Dense Retrieval)

Semantic Search แปลงทั้งคำถามและเอกสารให้เป็นเวกเตอร์ตัวเลขหนาแน่น (dense vector) ด้วยโมเดล embedding อย่างแนวทาง Dense Passage Retrieval (Karpukhin และคณะ, 2020) หรือ Sentence-BERT (Reimers และ Gurevych, 2019) จากนั้นวัดความใกล้กันของความหมายด้วย cosine similarity

$$\text{sim}(q, d) = \frac{q \cdot d}{\|q\| \, \|d\|}$$

เมื่อ $q$ คือเวกเตอร์ของคำถาม และ $d$ คือเวกเตอร์ของเอกสาร ยิ่งค่าเข้าใกล้ 1 แปลว่าความหมายใกล้กัน

จุดที่วิธีนี้ช่วยมากคือเวลาผู้ใช้พิมพ์คำไม่ตรงกับชื่อสินค้าในระบบ เช่น ในระบบบันทึกว่า "กระดาษถ่ายเอกสาร A4" แต่ผู้ใช้ถามหา "กระดาษพิมพ์รายงาน" หรือ "รีมกระดาษเข้าออฟฟิศ" เวกเตอร์จะจับความใกล้เคียงของบริบทได้แม้คำสะกดไม่ตรงกันสักตัว

ปัญหาที่เจอตอนทดลองกับแค็ตตาล็อกสินค้าคือเวกเตอร์มัก "เฉลี่ยความหมาย" จนละเลยรายละเอียดเฉพาะตัว ถ้าผู้ใช้พิมพ์รหัสสินค้าอย่าง `SKU-4012` ขนาด `80g` หรือชื่อรุ่นที่ต่างกันแค่ตัวเลขท้ายตัวเดียว Semantic Search อาจดึงสินค้ารุ่นใกล้เคียงที่คำอธิบายคล้ายกันขึ้นมาแทนตัวที่ถูกต้อง

## 3. Keyword Search และ BM25 ยังจำเป็นอยู่

ฝั่งดัชนีคำค้น (sparse / lexical retrieval) อย่าง BM25 (Robertson และ Zaragoza, 2009) ทำงานตรงไปตรงมากว่ามาก มันนับการตรงกันของคำจริงในคำถามและเอกสาร พร้อมถ่วงน้ำหนักคำที่หายากด้วย IDF (Inverse Document Frequency)

$$\text{BM25}(D, Q) = \sum_{t \in Q} \text{IDF}(t) \cdot \frac{f(t, D) \cdot (k_1 + 1)}{f(t, D) + k_1 \cdot \left(1 - b + b \cdot \frac{|D|}{\text{avgdl}}\right)}$$

ตัวแปรสำคัญมีแค่สองตัวให้เข้าใจ

- $k_1$ คุมความอิ่มตัวของจำนวนครั้งที่คำปรากฏซ้ำ ช่วยไม่ให้เอกสารที่ยัดคำเดิมซ้ำยี่สิบครั้งได้คะแนนพุ่งเกินจริง
- $b$ คุมการปรับโทษตามความยาวเอกสาร $|D|$ เทียบกับความยาวเฉลี่ย `avgdl`

ในงานสินค้า BM25 จับรหัส SKU รหัสรุ่น ตัวเลขกำลังวัตต์ หรือชื่อยี่ห้อเฉพาะทางได้แม่นกว่า Semantic Search มาก เพราะถ้ามีโทเคนตรงเป๊ะมันให้คะแนนสูงทันที ข้อควรระวังสำหรับภาษาไทยคือ BM25 พึ่งพาการตัดคำ ถ้าใช้ tokenizer ที่ตัดคำไทยไม่ดี เช่น แยกชื่อสินค้าหรือรหัสที่มีขีดกลางผิดที่ คะแนนคำค้นจะตกลงเร็วมาก

## 4. รวมทั้งสองฝั่งด้วย Hybrid Search และ RRF

เมื่อ Semantic Search เก่งเรื่องคำพ้องความหมาย ส่วน BM25 เก่งเรื่องรหัสและคำตรงตัว วิธีที่ตรงจุดคือรันค้นหาทั้งคู่แล้วเอารายการผลลัพธ์มารวมกัน

ปัญหาแรกที่คนมักพลาดคือเอาคะแนนดิบมาบวกกันตรงๆ ไม่ได้ ค่า cosine similarity อยู่ในช่วง `[-1, 1]` ส่วนคะแนน BM25 ไม่มีเพดานตายตัว (บางคำได้ `2.3` บางคำได้ `18.5`) ถ้าบวกกันแบบไม่ปรับสเกล ฝั่ง BM25 จะกลบฝั่งเวกเตอร์หมด หรือต้องมานั่งจูนค่า normalize ใหม่ทุกครั้งที่เปลี่ยนชุดข้อมูล

![Milvus Hybrid Search Workflow](assets/posts/rag-milvus-hybrid.png)
*ภาพจาก Milvus Documentation: เวิร์กโฟลว์ Hybrid Search ที่ส่งคำค้นเข้าทั้งดัชนี sparse vector และ dense vector พร้อมกัน แล้วนำผลทั้งสองฝั่งมารวมและจัดอันดับใหม่*

![Milvus RRF Ranker](assets/posts/rag-milvus-rrf.png)
*ภาพจาก Milvus Documentation: ขั้นตอน Reciprocal Rank Fusion (RRF) ที่แปลงลำดับจากแต่ละตัวค้นหาด้วยสูตร $\sum 1 / (k + \text{rank}_i(d))$ แล้วรวมเป็นอันดับสุดท้าย*

วิธีที่นิยมและดูแลง่ายกว่าคือ Reciprocal Rank Fusion หรือ RRF (Cormack และคณะ, 2009) ซึ่งเลิกสนใจคะแนนดิบ แล้วคำนวณจาก "ลำดับที่" (`rank`) ของเอกสารในแต่ละรายการแทน

$$\text{RRF}(d) = \sum_{m \in M} \frac{1}{k + r_m(d)}$$

โดย $r_m(d)$ คืออันดับของเอกสาร $d$ ในตัวค้นหา $m$ (เริ่มนับที่ 1) และ $k$ เป็นค่าคงที่ลดแรงเหวี่ยงของอันดับต้นๆ งานต้นฉบับของ Cormack และคณะใช้ $k = 60$

เอกสารที่โผล่อยู่ในอันดับดีทั้งสองฝั่งจะได้คะแนนบวกทบกันและขยับขึ้นบนสุด ลองดูตัวอย่างโค้ด Python จำลองสั้นๆ ด้านล่าง

```python
def rrf_fuse(rankings, k=60):
    scores = {}
    for ranking in rankings:
        for rank, doc_id in enumerate(ranking, start=1):
            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda item: item[1], reverse=True)

bm25_hits = ["doc_A", "doc_C", "doc_D"]
vector_hits = ["doc_B", "doc_A", "doc_C"]

for doc_id, score in rrf_fuse([bm25_hits, vector_hits], k=60):
    print(f"{doc_id}: {score:.4f}")
# doc_A: 0.0325
# doc_C: 0.0320
# doc_B: 0.0164
# doc_D: 0.0159
```

ในตัวอย่างจำลองนี้ `doc_B` แม้จะได้อันดับ 1 จากฝั่งความหมาย แต่ไม่ติดฝั่งคำค้น จึงหล่นไปอยู่อันดับ 3 ส่วน `doc_A` ที่อยู่อันดับ 1 ใน BM25 และอันดับ 2 ในความหมายขึ้นมาเป็นอันดับ 1 ด้วยคะแนน `0.0325` แนวทางรวมคะแนนแบบนี้สอดคล้องกับสถาปัตยกรรม hybrid search ที่ฐานข้อมูลเวกเตอร์อย่าง Qdrant และ Milvus ใช้จริง (Qdrant Documentation; Milvus Documentation)

## 5. เปรียบเทียบการใช้งานแต่ละแบบ

| รูปแบบ | จุดเด่น | จุดพลาดที่พบบ่อย | เหมาะกับคำถามแบบไหน |
|---|---|---|---|
| BM25 (Keyword) | จับรหัส SKU ชื่อรุ่น ตัวเลขตรงตัวแม่น เร็ว | พลาดคำพ้องความหมาย พึ่งการตัดคำภาษาไทย | ค้นรหัสสินค้า เบอร์รุ่น คำเฉพาะ |
| Semantic Search | เข้าใจเจตนา คำใกล้เคียง ข้ามสำนวนได้ | เดาผิดเวลาเจอตัวเลขหรือรหัสใกล้กัน | คำถามเชิงบรรยาย เช่น "ของใช้กันกระแทก" |
| Hybrid (BM25 + Vector + RRF) | สมดุลทั้งคำตรงและความหมาย ไม่ต้องจูนสเกลคะแนนดิบ | ต้องดูแลสองดัชนีและเพิ่มขั้นตอนรวมอันดับ | แค็ตตาล็อกสินค้าจริงที่มีทั้งคำถามทั่วไปและรหัส |

## 6. สิ่งที่เจอตอนทำจริง (พ.ค. 2025)

- การแบ่ง chunk สำคัญไม่แพ้ตัวโมเดล ถ้าตัดตามจำนวนตัวอักษรตายตัวจนรหัสสินค้า หน่วยขาย หรือสเปกสำคัญแยกไปอยู่คนละ chunk ระบบจะดึงข้อมูลได้ไม่ครบก่อนส่งให้ LLM ด้วยซ้ำ
- อย่าเพิ่งโยนภาระให้ retriever อย่างเดียวถ้ามี metadata อยู่แล้ว การกรองหมวดหมู่หรือสถานะสินค้าก่อนจัดอันดับช่วยตัดตัวเลือกที่หลุดบริบทออกได้เยอะและคุมเวลาตอบให้อยู่ต่ำกว่า 3 วินาทีได้ง่ายขึ้น
- ลองเตรียมชุดคำถามทดสอบแยกหลายกลุ่มเสมอ ได้แก่ คำถามรหัสตรง คำถามใช้คำพ้อง และคำถามที่ไม่มีสินค้าในแค็ตตาล็อก เพราะชุดสุดท้ายจะฟ้องทันทีว่า guardrails กันโมเดลแต่งคำตอบได้จริงไหม
- เวลาทำ ingestion และ chunking ควรแยกทำผ่าน pipeline ฝั่ง offline เพื่อไม่ให้ช่วงถามตอบจริงต้องรออ่านไฟล์หรือสร้าง embedding ซ้ำ
- ค่า `top-k` ที่กว้างเกินไปไม่ได้ช่วยให้คำตอบดีขึ้นเสมอ บางครั้งยิ่งส่ง chunk ที่เกี่ยวข้องน้อยปนเข้าไปใน context ยิ่งทำให้ LLM หลงประเด็นและกินเวลาและ token เพิ่มขึ้น

ถ้าเริ่มทำระบบค้นหาสินค้าหรือคลังความรู้ใหม่จากศูนย์ การตั้ง BM25 คู่กับ Dense Vector แล้วเชื่อมด้วย RRF เป็นฐานตั้งแต่แรกมักคุ้มกว่าการไปไล่แก้ prompt ตอนปลายทาง เพราะถ้า retriever หยิบเอกสารผิดมาให้ LLM เก่งแค่ไหนก็ตอบถูกได้ยาก

## แหล่งอ้างอิง

- Lewis, P., et al. (2020). *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. NeurIPS 2020. ([arXiv:2005.11401](https://arxiv.org/abs/2005.11401))
- Karpukhin, V., et al. (2020). *Dense Passage Retrieval for Open-Domain Question Answering*. EMNLP 2020. ([arXiv:2004.04906](https://arxiv.org/abs/2004.04906))
- Reimers, N., & Gurevych, I. (2019). *Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks*. EMNLP 2019. ([arXiv:1908.10084](https://arxiv.org/abs/1908.10084))
- Robertson, S., & Zaragoza, H. (2009). *The Probabilistic Relevance Framework: BM25 and Beyond*. Foundations and Trends in Information Retrieval. ([PDF](https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf))
- Cormack, G. V., Clarke, C. L. A., & Buettcher, S. (2009). *Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods*. SIGIR 2009. ([PDF](https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf))
- Qdrant Technical Guide: [Hybrid Search](https://qdrant.tech/articles/hybrid-search/)
- Milvus Documentation: [Hybrid Search](https://milvus.io/docs/multi-vector-search.md) และ [RRF Ranker](https://milvus.io/docs/rrf-ranker.md) (ที่มาของแผนภาพ Hybrid Search และ RRF)
- ภาพประกอบ RAG จาก Wikimedia Commons: [`File:RAG_diagram.svg`](https://commons.wikimedia.org/wiki/File:RAG_diagram.svg) โดย Turtlecrown (CC BY-SA 4.0)
