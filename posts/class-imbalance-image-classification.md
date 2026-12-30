---
title: "Handling Class Imbalance in Image Classification: การจัดการข้อมูลภาพที่ไม่สมดุล"
date: "2026-01-23"
readingTime: "13 min"
excerpt: "ตั้งแต่ Random Over/Under-Sampling, SMOTE, Data Augmentation ไปจนถึง Class Weight, Focal Loss และ Class-Balanced Loss พร้อม Code ตัวอย่างและ Best Practice สำหรับงานจริง"
tags: ["Machine Learning", "Computer Vision", "Data Science", "Python"]
---

ในหนังสือหรือคอร์สเรียน **Image Classification** เรามักเจอ Dataset สวยๆ อย่าง MNIST หรือ CIFAR-10 ที่แต่ละคลาสมีจำนวนภาพใกล้เคียงกัน แต่พอลงมือทำโปรเจกต์จริง เราจะเจอความจริงที่แสนขมคือ **ข้อมูลแต่ละคลาสแทบไม่เคยมาเท่ากัน**

- ระบบตรวจชิ้นงานในโรงงาน: ภาพชิ้นงาน **ปกติ** หลายหมื่นใบ แต่ภาพ **ชำรุด** อาจมีแค่ไม่กี่ร้อยใบ
- ระบบช่วยวินิจฉัยภาพถ่ายทางการแพทย์: ภาพคนปกติมีมากกว่าภาพผู้ป่วยโรคหายากหลายเท่าตัว
- กล้องดักสัตว์ (Camera Trap) ในงานอนุรักษ์: เจอภาพใบไม้พลิ้วกับสัตว์ไม่มีชนิดใดเลยเป็นหมื่นภาพ แต่ภาพเสือโคร่งหายากมาก

ปรากฏการณ์นี้เรียกว่า **Class Imbalance** และเมื่อคลาสส่วนใหญ่ มีจำนวนมากจนคลาสส่วนน้อย แทบมองไม่เห็น ข้อมูลจะมีรูปร่างคล้ายกราฟที่หัวใหญ่และหางยาวยืดจนสุดขอบ เรียกกันว่า **Long-Tailed Distribution**

![Long Tail Distribution](assets/posts/ci-long-tail.svg)
*ภาพจาก Wikimedia Commons: การกระจายแบบ Long Tail คลาสยอดนิยมไม่กี่คลาส (สีเขียว) กับคลาสส่วนท้ายจำนวนมาก (สีเหลือง)*

---

## 1. ทำไม Accuracy ถึงหลอกเรา

สมมติว่าเรามี Dataset ตรวจชิ้นงาน 1,000 ภาพ แบ่งเป็น **Normal 950 ภาพ, Scratch 30 ภาพ, Dent 20 ภาพ** ลองเขียนโมเดลที่ "ฉลาดที่สุดในโลก" ขึ้นมาตัวหนึ่ง: **ตอบว่า Normal ทุกครั้งไปเลย**

ผลลัพธ์คือ Accuracy = 950 / 1,000 = **95%** สูงลิ่ว! แต่ Recall ของคลาส Scratch และ Dent เท่ากับ **0%** เป๊ะๆ โมเดลนี้จับของเสียไม่เจอแม้แต่ใบเดียว ถ้าเอาไปใช้จริงคือหายนะ ปัญหาคือเมื่อคลาสไม่สมดุล **ค่า Accuracy เดี่ยวๆ จะสะท้อนสุขภาพของโมเดลผิดพลาดเสมอ**

### 1.1 เมตริกที่ควรใช้แทน

| เมตริก | สิ่งที่วัด | เหมาะกับ |
|---|---|---|
| **Per-class Precision / Recall** | ความแม่นของการทำนายแต่ละคลาส และความสามารถจับคลาสนั้นให้ครบ | ดูรายคลาสเสมอ โดยเฉพาะ Recall ของ Minority Class |
| **Macro-F1** | ค่าเฉลี่ย F1 ของทุกคลาสแบบถ่วงน้ำหนักเท่ากัน | ทำให้คลาสเล็กมี "เสียง" เท่าคลาสใหญ่ |
| **Balanced Accuracy** | ค่าเฉลี่ย Recall ของทุกคลาส | ตัวเลขเดียวที่สรุปได้เร็ว ในตัวอย่างข้างบนจะได้แค่ 33.3% |
| **AUC-PR (Average Precision)** | พื้นที่ใต้กราฟ Precision-Recall | ไวต่อคลาสหายากกว่า AUC-ROC มาก เหมาะกับงานที่คลาสบวกน้อยมาก |
| **Confusion Matrix** | ตารางดูว่าโมเดลสับสนคลาสไหนกับคลาสไหน | วิเคราะห์รายละเอียดก่อนแก้ปัญหา |

![Precision and Recall](assets/posts/ci-precision-recall.png)
*ภาพจาก Wikimedia Commons: Precision วัดความถูกต้องของสิ่งที่โมเดลเลือกมา ส่วน Recall วัดว่าโมเดลครอบคลุมสิ่งที่เกี่ยวข้องทั้งหมดได้แค่ไหน*

> **กฎเหล็กข้อแรกของงาน Imbalanced:** อย่าตัดสินโมเดลด้วย Accuracy เพียงค่าเดียว และอย่าลืมว่าทุกการ Resampling / Augmentation ต้องทำ **เฉพาะ Training Set** เท่านั้น ห้ามแตะ Validation / Test Set เด็ดขาด ไม่อย่างนั้นจะเกิด **Data Leakage** และคะแนนที่วัดได้จะเกินจริงทั้งหมด

---

## 2. ภาพรวม: จัดการ Imbalance ได้ 3 ระดับ

ก่อนลงรายละเอียด ขอแบ่งกลยุทธ์ออกเป็น 3 กลุ่มใหญ่:

1. **Data-Level**: ปรับสมดุลที่ตัวข้อมูล เช่น Resampling (Over/Under-Sampling), สังเคราะห์ข้อมูลใหม่ (SMOTE), ทำ Data Augmentation
2. **Algorithm-Level**: ปรับสมดุลที่ตัวโมเดล เช่น ใส่ Class Weight ใน Loss Function, ใช้ Focal Loss หรือ Class-Balanced Loss
3. **Ensemble**: รวมหลายโมเดลที่ถูกเทรนบนข้อมูลสมดุลคนละชุด

ในทางปฏิบัติ วิธีที่ได้ผลที่สุดมักเป็นการ **ผสมหลายระดับเข้าด้วยกัน** ไม่ใช่เลือกอย่างเดียว

---

## 3. Data-Level: การปรับสมดุลข้อมูลด้วย Resampling

### 3.1 Random Over-Sampling: สุ่มซ้ำคลาสเล็ก

วิธีที่เก่าแก่และตรงไปตรงมาที่สุด คือสุ่มภาพจากคลาสส่วนน้อยมา **คัดลอกซ้ำ** (Duplicate) จนจำนวนใกล้เคียงคลาสใหญ่ จากงานวิจัยถือเป็นวิธีที่ **Robust** และใช้งานง่ายมาก แต่ข้อจำกัดคือ **ไม่สร้างข้อมูลใหม่เพิ่มเลย** ทำให้โมเดลเห็นภาพเดิมซ้ำๆ จึงเสี่ยงจำ (Memorize) ภาพคลาสเล็กจน Overfit

ในงานภาพ คนนิยมใช้เทคนิคนี้คู่กับ Data Augmentation เพื่อให้ทุกครั้งที่ภาพเดิมถูก "สุ่มซ้ำ" มันจะถูกแปลงร่างไม่เหมือนเดิมเสมอ (ดูหัวข้อ 3.5)

### 3.2 Random Under-Sampling: ตัดคลาสใหญ่ให้เหลือน้อยลง

อีกฝั่งตรงข้ามคือ **สุ่มทิ้ง** ภาพจากคลาสใหญ่จนสมดุลกับคลาสเล็ก เหมาะกับยุค Big Data ที่ข้อมูลล้นมือและต้นทุนการเทรนแพง แต่ข้อเสียคือข้อมูลที่ถูกทิ้งอาจมีประโยชน์ ทำให้โมเดลมี **Variance สูงขึ้น** และเรียนรู้คลาสใหญ่ได้ไม่ครบถ้วน

เพื่อลดการสูญเสีย มีเวอร์ชัน "ตัดอย่างมีสติ" ให้เลือกใช้:

| เทคนิค | หลักการ | จุดขาย |
|---|---|---|
| **Cluster Centroids** | รัน K-Means บนคลาสใหญ่ แล้วแทนที่กลุ่มด้วย Centroid ของกลุ่ม | สรุปข้อมูลคลาสใหญ่ให้เหลือแก่น แต่สูญเสียรายละเอียดรายภาพ |
| **Tomek Links** | หาคู่ภาพคนละคลาสที่เป็นเพื่อนบ้านใกล้กันที่สุดของกันและกัน (Tomek Link) แล้วตัดภาพคลาสใหญ่ในคู่นั้นทิ้ง | เก็บภาพสะอาดไว้ ตัดเฉพาะจุดที่สองคลาสซ้อนทับกัน ทำให้เส้นแบ่งคลาสคมชัดขึ้น |

### 3.3 SMOTE: สังเคราะห์ตัวอย่างใหม่แบบ Interpolation

**SMOTE (Synthetic Minority Over-sampling Technique)** ถูกเสนอโดย Chawla และคณะ ในปี 2002 (Journal of Artificial Intelligence Research) เพื่อแก้ปัญหา "คัดลอกซ้ำเฉยๆ ไม่เพิ่มข้อมูล" โดยสร้างตัวอย่างสังเคราะห์ขึ้นมาใหม่จริงๆ ด้วยสูตร:

$$x_{new} = x_i + \lambda \times (\hat{x}_i - x_i), \quad \lambda \in [0, 1]$$

โดย $x_i$ คือภาพคลาสน้อยตัวหนึ่ง และ $\hat{x}_i$ คือเพื่อนบ้านคลาสเดียวกันที่ใกล้ที่สุด (k-Nearest Neighbors) ตัวอย่างใหม่จะถูกสุ่มวางอยู่ **บนเส้นเชื่อมระหว่างสองภาพนี้** งานต้นฉบับพบว่าการใช้ SMOTE ร่วมกับ Under-Sampling ของคลาสใหญ่ให้ผลดีกว่าการทำอย่างใดอย่างหนึ่งโดดๆ

![Over-Sampling Comparison](assets/posts/ci-oversampling.png)
*Source: imbalanced-learn documentation: เปรียบเทียบข้อมูลต้นฉบับกับผลลัพธ์ของ RandomOverSampler, SMOTE และ ADASYN*

SMOTE ยังมีตระกูลขยายความสามารถมากมาย:

- **ADASYN**: สร้างตัวอย่างเพิ่มมากขึ้นเฉพาะบริเวณที่โมเดลเรียนรู้ยาก (ใช้การถ่วงน้ำหนักตามความยาก)
- **Borderline-SMOTE**: โฟกัสสังเคราะห์เฉพาะภาพที่อยู่ชายแดนระหว่างคลาส ซึ่งเป็นจุดตัดสินชี้ขาดของเส้นแบ่ง
- **SVM-SMOTE / KMeans-SMOTE**: ใช้ SVM หรือ Clustering ช่วยเลือกจุดที่ควรสังเคราะห์

![SMOTE Variants](assets/posts/ci-smote-variants.png)
*Source: imbalanced-learn documentation: เปรียบเทียบ SMOTE ตระกูลต่างๆ ได้แก่ Borderline-SMOTE, KMeans-SMOTE และ SVM-SMOTE*

> **ข้อควรระวัง:** งานวิจัยพบว่าโมเดลที่เทรนบนข้อมูลจาก SMOTE มักให้ค่าความน่าจะเป็น (Probability) ที่ **Calibrate ไม่ดี** (เกินจริงไปทางคลาสส่วนน้อย) ถ้าระบบของเราต้องใช้ค่า Probability เป็นตัวตัดสิน (เช่น ตั้ง Threshold แจ้งเตือน) ต้องทำ Probability Calibration เพิ่มเสมอ

### 3.4 จุดสำคัญของงานภาพ: SMOTE ใช้กับรูปตรงๆ ไม่ค่อยได้

นี่คือจุดที่หลายคนพลาด: SMOTE ถูกออกแบบมาสำหรับ **Feature Vector** ในตารางข้อมูล (เช่น ข้อมูลลูกค้า, ข้อมูลการแพทย์) แต่ถ้าลองเอาสูตร Interpolation ไปผสม **ค่าพิกเซลดิบของภาพสองใบ** สิ่งที่ได้คือภาพเหลวกลืนกันเบลอๆ ที่ไม่มีอยู่จริงในโลกความเป็นไปได้ของข้อมูล เช่น หน้าแมวซ้อนกับหน้าหมา

ทางออกที่นิยมในงาน Image Classification มี 2 แนวทาง:

1. **สังเคราะห์ใน Feature Space แทน Pixel Space**: ให้โมเดล (เช่น CNN ที่ Pretrain มาแล้ว) แปลงภาพเป็น Embedding ก่อน แล้วค่อยรัน SMOTE บน Embedding ซึ่งเป็นพื้นที่ที่ Interpolation มีความหมายมากกว่า
2. **ใช้ Data Augmentation แบบเฉพาะภาพแทน**: ซึ่งเป็นวิธีหลักที่คนทำ Deep Learning ใช้จริง ตามหัวข้อถัดไป

### 3.5 Data Augmentation: การสร้างภาพใหม่แบบที่ "ภาพจริง" น่าจะเป็น

แทนที่จะผสมพิกเซล เราสร้างตัวแปรใหม่ของภาพคลาสน้อยด้วยการแปลงที่ **คงความหมายของคลาสเอาไว้ (Label-Preserving)**:

- **Geometric:** พลิกซ้ายขวา, หมุน, ครอปสุ่ม, Scale
- **Photometric:** ปรับความสว่าง/คอนทราสต์/สี, เพิ่ม Noise, Blur
- **Occlusion:** Cutout / Random Erasing: ปิดบังบริเวณสุ่มของภาพด้วยสีดำ ฝึกให้โมเดลไม่โลภกับพิกเซลบางจุด

และเทคนิคที่ทำหน้าที่คล้าย SMOTE ของโลกภาพโดยตรงคือ:

- **Mixup**: ผสมภาพสองใบด้วยน้ำหนัก $\lambda$ และผสม Label ตามสัดส่วนเดียวกัน
- **CutMix**: ตัดสี่เหลี่ยมจากภาพหนึ่งไปแปะทับอีกภาพ แล้วปรับ Label ตามสัดส่วนพื้นที่ที่ถูกแทน

ทั้งสองอย่างสอนให้โมเดลเรียนรู้ "ความต่อเนื่องระหว่างคลาส" และใช้ได้ดีมากถ้าเรา **สุ่มเพื่อนบ้านจากคลาสน้อยเป็นหลัก** จะกลายเป็นการ Over-Sampling ที่สร้างข้อมูลใหม่จริงๆ ในรูปแบบที่เป็นไปได้ทางภาพ

```python
# สมมติ: สร้าง Batch ที่สมดุลด้วย WeightedRandomSampler ใน PyTorch
# (สุ่มภาพคลาสน้อยให้ถูกเลือกบ่อยขึ้น แล้ว Augmentation จะแปลงร่างให้ไม่ซ้ำเดิม)
import collections
from torch.utils.data import DataLoader, WeightedRandomSampler

class_counts = collections.Counter(train_dataset.targets)
weights = [1.0 / class_counts[label] for _, label in train_dataset]

sampler = WeightedRandomSampler(weights, num_samples=len(weights), replacement=True)
train_loader = DataLoader(train_dataset, batch_size=32, sampler=sampler)
```

---

## 4. Algorithm-Level: ปรับสมดุลที่ตัว Loss Function

อีกโรงเรียนหนึ่งไม่แตะข้อมูลเลย แต่เปลี่ยนกติกาการเรียนรู้แทน โดยปรับน้ำหนักของ Loss ให้ **คลาสน้อย "เจ็บ" มากกว่าตอนทำผิด**

### 4.1 Class Weight: เพิ่มน้ำหนักโทษของคลาสน้อย

แนวคิดง่ายที่สุด: คลาสไหนตัวอย่างน้อย ให้ความผิดพลาดต่อตัวอย่างมีน้ำหนักมากขึ้น โดยน้ำหนักยอดนิยมคือ **ส่วนกลับของจำนวนตัวอย่างในคลาสนั้น** (Inversely Proportional to Class Frequency)

```python
from sklearn.utils.class_weight import compute_class_weight
import numpy as np

classes = np.unique(y_train)
weights = compute_class_weight("balanced", classes=classes, y=y_train)
class_weights = dict(zip(classes, weights))

# Keras: ใส่ตอน fit ได้เลย
# model.fit(X_train, y_train, class_weight=class_weights, epochs=10)
```

ข้อดีคือใช้ได้กับทุก Classifier (ตั้งแต่ Logistic Regression จนถึง Deep Network) ไม่เพิ่มข้อมูล ไม่เพิ่มเวลาเทรน และไม่มีปัญหา Probability Miscalibration แบบ Resampling เพราะ Distribution เดิมไม่ถูกแตะ จึงเป็น **Baseline ที่ควรลองก่อนเพื่อนทุกตัว**

### 4.2 Focal Loss: ลดเสียงของตัวอย่างง่าย โฟกัสตัวอย่างยาก

**Focal Loss** ถูกเสนอโดย Lin และคณะ (Facebook AI Research) ในงาน RetinaNet ปี 2017 จุดเริ่มต้นคืองาน Object Detection ที่มีตัวอย่างพื้นหลัง (Background) ล้านตำแหน่งรุมตัวอย่างวัตถุไม่กี่พันตำแหน่ง แต่หลักการเดียวกันใช้กับ Image Classification ที่ Imbalance จัดได้เลย สูตรคือ:

$$FL(p_t) = -(1 - p_t)^{\gamma} \log(p_t)$$

เมื่อ $p_t$ คือความน่าจะเป็นที่โมเดลให้กับคลาสที่ถูกต้อง และ $\gamma \geq 0$ คือ Focusing Parameter:

- ถ้าตัวอย่าง **ง่าย** (ทำนายถูกมั่นใจ, $p_t \to 1$) ตัว $(1-p_t)^{\gamma}$ จะเข้าใกล้ 0 ทำให้ Loss ของตัวอย่างนี้ถูก **หั่นน้ำหนักทิ้งเกือบหมด**
- ถ้าตัวอย่าง **ยาก** ($p_t$ ต่ำ) ตัวคูณจะใกล้ 1 จึงได้น้ำหนักเต็มวิ่งเข้า Gradient

เอฟเฟกต์โดยรวมคือโมเดลเลิกเสียเวลา "อวด" ตัวอย่างที่ถูกอยู่แล้ว และหันมาโฟกัสคลาสที่มักพลาดซึ่งก็คือคลาสน้อยนั่นเอง ($\gamma = 2$ คือค่าที่นิยมใช้)

```python
import torch
import torch.nn.functional as F

def focal_loss(logits, targets, gamma=2.0, weight=None):
    ce = F.cross_entropy(logits, targets, reduction="none", weight=weight)
    p_t = torch.exp(-ce)               # ความน่าจะเป็นของคลาสที่ถูกต้อง
    loss = ((1 - p_t) ** gamma) * ce   # ยิ่งทำนายยาก (p_t ต่ำ) ยิ่งได้น้ำหนักเต็ม
    return loss.mean()
```

### 4.3 Class-Balanced Loss: ถ่วงน้ำหนักตาม "จำนวนตัวอย่างที่มีประสิทธิภาพ"

Cui และคณะ (CVPR 2019) ต่อยอดแนวคิด Class Weight ให้ละเอียดขึ้นด้วยข้อสังเกตว่า **ยิ่งเพิ่มข้อมูลคลาสไหนมากเข้าไป ประโยชน์ต่อข้อมูลชิ้นใหม่แต่ละชิ้นจะลดลง** (Diminishing Returns) เช่น ภาพแมวภาพที่ 10 สอนอะไรได้เยอะ แต่ภาพที่ 10,000 แทบไม่เพิ่มความรู้ใหม่แล้ว

พวกเขาจึงนิยาม **Effective Number of Samples** ของคลาสที่มีข้อมูล $n$ ชิ้น:

$$E_n = \frac{1 - \beta^n}{1 - \beta}, \quad \beta \in [0, 1)$$

และให้น้ำหนัก Loss ของแต่ละคลาสเป็นส่วนกลับของ $E_n$ (แทนส่วนกลับของ $n$ ตรงๆ) ผลคือคลาสใหญ่ไม่ถูกลงโทษรุนแรงเกินจริง แต่คลาสเล็กยังได้เสียงดังพอ จึงเหมาะกับ Dataset แบบ Long-Tailed อย่าง iNaturalist ที่งานวิจัยชิ้นนี้ทดสอบและให้ผลดีอย่างชัดเจน

---

## 5. Ensemble: รวมพลังหลายโมเดล

อีกกลุ่มที่น่าจับตาคือการเล่นกับ **หลายโมเดลพร้อมกัน**:

- **Balanced Bagging Classifier**: แต่ละโมเดลใน Ensemble ถูกเทรนบนชุดข้อมูลที่ Resample ให้สมดุลคนละแบบ (Bootstrap + Balanced Sampling) แล้วโหวตรวมกัน
- **Easy Ensemble**: สร้างหลายชุดข้อมูลจากการ Under-Sample คลาสใหญ่คนละแบบ เทรนโมเดลแยกกัน แล้วรวมผล ช่วยให้ข้อมูลคลาสใหญ่ไม่ถูกทิ้งไปทั้งก้อน

แนวทางนี้เหมาะกับ Tabular/Feature-Based Model เป็นพิเศษ แต่หลักการเดียวกัน (เช่น Balance ที่ระดับ Batch) ก็ใช้กับ Deep Learning ได้เช่นกัน

```python
from imblearn.ensemble import BalancedBaggingClassifier
from sklearn.tree import DecisionTreeClassifier

clf = BalancedBaggingClassifier(
    estimator=DecisionTreeClassifier(),
    sampling_strategy="auto",   # Resample ให้ทุกคลาสสมดุลในแต่ละ Bootstrap
    replacement=False,
    random_state=42,
)
```

---

## 6. สรุปเปรียบเทียบทุกวิธี

| วิธี | ระดับ | จุดแข็ง | ข้อควรระวัง | เหมาะกับ |
|---|---|---|---|---|
| **Random Over-Sampling** | Data | ง่าย ใช้ข้อมูลครบ | ไม่สร้างข้อมูลใหม่ เสี่ยง Overfit ถ้าไม่มี Augmentation | จุดเริ่มต้นที่ดี คู่กับ Augmentation |
| **Random Under-Sampling** | Data | เทรนเร็ว ประหยัดทรัพยากร | ทิ้งข้อมูลมีประโยชน์ Variance สูงขึ้น | ข้อมูลมหาศาล คลาสใหญ่ล้นจริงๆ |
| **Tomek Links / Cluster Centroids** | Data | ตัดอย่างมีเหตุผล ลด Overlap | เพิ่มขั้นตอนและต้นทุนคำนวณ | คลาสซ้อนทับกันชัดเจน |
| **SMOTE (+ ตระกูล ADASYN, Borderline)** | Data | สร้างข้อมูลใหม่จริง | ใช้กับพิกเซลดิบไม่ได้ ต้องทำใน Feature Space, Probability เกินจริง | Tabular/Embedding Feature |
| **Data Augmentation (Mixup / CutMix)** | Data | เป็นธรรมชาติกับภาพ สร้างความหลากหลายสูง | ต้องเลือก Transformation ให้เหมาะกับโดเมน (เช่น หมุน 180° ตัวเลข 6 กับ 9 จะกลายเป็นกัน) | งานภาพเกือบทุกประเภท |
| **Class Weight** | Algorithm | ง่าย ไม่แตะข้อมูล เป็น Baseline ที่ดี | น้ำหนักตายตัว ไม่ฉลาดตามความยากของตัวอย่าง | ลองก่อนวิธีอื่นเสมอ |
| **Focal Loss** | Algorithm | โฟกัสตัวอย่างยากอัตโนมัติ | ต้องจูน $\gamma$ และ Implement เอง | Imbalance รุนแรงใน Deep Learning |
| **Class-Balanced Loss** | Algorithm | แก้ Over-Penalize คลาสใหญ่ | มี Hyperparameter $\beta$ เพิ่ม | Dataset แบบ Long-Tailed |
| **Balanced Ensemble** | Ensemble | ใช้ข้อมูลคลาสใหญ่คุ้มค่า ผลนิ่ง | ต้นทุนเทรนหลายเท่า | ต้องการ Performance สูงสุด |

---

## 7. Best Practice Checklist

- **วัดผลด้วย Macro-F1 / Balanced Accuracy / AUC-PR** และดู Per-Class Recall ของคลาสน้อยเสมอ แทนที่จะดู Accuracy เดี่ยวๆ
- **Resample / Augment เฉพาะ Training Set** ส่วน Validation และ Test Set ต้องสะท้อน Distribution จริงของโลก
- **เริ่มจาก Baseline ธรรมดา + Class Weight** ก่อน แล้วค่อยเพิ่มความซับซ้อนของวิธี
- **Over-Sampling ต้องมาคู่กับ Augmentation** ไม่อย่างนั้นคือการท่องจำภาพเดิมซ้ำๆ
- **อย่าใช้ SMOTE กับพิกเซลดิบ** ให้ทำบน Feature/Embedding หรือเปลี่ยนไปใช้ Mixup / CutMix สำหรับภาพ
- **จูน Decision Threshold** ของคลาสน้อยด้วย Validation Set บางครั้งขยับ Threshold นิดเดียว Recall ขึ้นมาก
- **Calibrate Probability** ถ้าระบบใช้ค่าความมั่นใจตัดสินใจ (เช่น หลัง Resampling ค่า Probability มักเอนไปทางคลาสน้อย)
- **ดู Confusion Matrix เป็นประจำ** เพื่อเช็คว่าโมเดลไม่ได้สับสนคลาสน้อยกับคลาสใหญ่ที่หน้าตาคล้ายกัน

---

## บทสรุป

Class Imbalance แก้ด้วยการชั่งน้ำหนัก (Trade-off) ระหว่างความเรียบง่าย ต้นทุนการเทรน และความเสี่ยง Overfit เส้นทางที่พิสูจน์แล้วว่าได้ผลในงานภาพคือเริ่มจาก **วัดผลให้ถูก** → **Class Weight เป็น Baseline** → **Class-Balanced Sampling + Augmentation หนักๆ ให้คลาสน้อย** → แล้วค่อยลอง **Focal Loss / Class-Balanced Loss** ถ้ายังไม่พอ การ Resampling ไม่สามารถสร้างข้อมูลใหม่ขึ้นมาจากความว่างเปล่า วิธีที่ดีที่สุดจึงยังเป็นการกลับไปเก็บข้อมูลคลาสน้อยเพิ่มจริงหากทำได้

---

## แหล่งอ้างอิง

- Chawla, N. V., Bowyer, K. W., Hall, L. O., & Kegelmeyer, W. P. (2002). *SMOTE: Synthetic Minority Over-sampling Technique*. Journal of Artificial Intelligence Research, 16, 321-357. [https://www.jair.org/index.php/jair/article/view/10302](https://www.jair.org/index.php/jair/article/view/10302)
- Lin, T.-Y., Goyal, P., Girshick, R., He, K., & Dollár, P. (2017). *Focal Loss for Dense Object Detection*. arXiv:1708.02002. [https://arxiv.org/abs/1708.02002](https://arxiv.org/abs/1708.02002)
- Cui, Y., Jia, M., Lin, T.-Y., Song, Y., & Belongie, S. (2019). *Class-Balanced Loss Based on Effective Number of Samples*. CVPR 2019 / arXiv:1901.05555. [https://arxiv.org/abs/1901.05555](https://arxiv.org/abs/1901.05555)
- imbalanced-learn documentation. *Over-sampling methods*. [https://imbalanced-learn.org/stable/over_sampling.html](https://imbalanced-learn.org/stable/over_sampling.html)
- ภาพประกอบจาก Wikimedia Commons: [Long_tail.svg](https://commons.wikimedia.org/wiki/File:Long_tail.svg) และ [Precisionrecall.svg](https://commons.wikimedia.org/wiki/File:Precisionrecall.svg)
