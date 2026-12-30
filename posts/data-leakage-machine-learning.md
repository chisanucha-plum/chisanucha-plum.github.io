---
title: "Data Leakage in Machine Learning: เมื่อโมเดลแอบดูเฉลยก่อนสอบ"
date: "2026-08-23"
readingTime: "10 min"
excerpt: "โมเดลได้คะแนน 99% บน Test Set แต่พอขึ้น Production กลับใช้จริงไม่ได้ ปัญหานี้มักไม่ใช่เรื่องบังเอิญ แต่เป็น Data Leakage: มาดูว่ามันเกิดได้ยังไง สังเกตได้ยังไง และกันได้ยังไง"
tags: ["Machine Learning", "Data Science", "Python"]
---

มี bug แบบหนึ่งในงาน Machine Learning ที่ไม่เคยทำให้โปรแกรม error ไม่เคยทำให้ build fail กลับทำให้ทุกอย่างดูดีขึ้นอย่างน่าประทับใจ คะแนน cross-validation สูง กราฟ loss ลดสวย ทีมพอใจ จนกระทั่งวัน deploy จริง performance ตกแบบไม่มีคำอธิบาย

สาเหตุที่พบบ่อยของอาการนี้คือ Data Leakage คือการที่โมเดลได้ใช้ข้อมูลระหว่างเทรน ซึ่งตอนใช้งานจริงจะไม่มีให้ใช้ พอข้อมูลที่ "ไม่ควรรู้" หลุดเข้าไปในกระบวนการเทรน โมเดลก็จะเก่งขึ้นก็จริง แต่เก่งในโลกที่ไม่มีอยู่ พอเจอโลกจริงที่ไม่มีข้อมูลนั้นให้ ก็ทำงานแย่ทันที และการตัดสินใจทั้งหมดที่วางบนคะแนนสวยๆ นั้นก็ผิดตามไปด้วย

Kaufman, Rosset, Perlich และ Stitelman เขียนเรื่องนี้ไว้เป็นงานวิจัยฉบับเต็มตั้งแต่ปี 2012 ("Leakage in Data Mining", ACM TKDD) และถือเป็นปัญหาที่เจอบ่อยและแพงที่สุดแบบหนึ่งในงาน data mining จริง เพราะเรามักจับได้ตอนที่ระบบไปอยู่ในมือผู้ใช้แล้ว

เปรียบเทียบง่ายๆ คือการที่โมเดลแอบดูเฉลยก่อนสอบ คะแนนซ้อมสูงมากก็จริง แต่มันสูงเพราะเห็นเฉลย ไม่ใช่เพราะเข้าใจวิชา

---

## 1. มันเกิดได้ในหลายรูปแบบ

Leakage ไม่ได้มีรูปเดียว รู้จักทั้งสี่แบบนี้ไว้จะช่วยให้จับเจอได้เร็วขึ้น

### Feature ที่มาหลังคำตอบ (Target Leakage)

ลองนึกภาพงานทำนายว่าลูกค้าจะยกเลิกสมาชิกไหม เรา join ตารางข้อมูลลูกค้าเข้ากับตาราง billing แล้วได้ column "วันที่ยกเลิกบริการ" และ "ยอดเงินคืนล่าสุด" มาด้วยโดยไม่ได้ตั้งใจ ปัญหาคือสอง field นี้เกิดขึ้น *หลัง* การยกเลิกเท่านั้น โมเดลจะเรียนรู้ทันทีว่า "มีเงินคืน = ยกเลิกแน่" แล้วได้คะแนนเกือบเต็ม

พอนำไปใช้จริง เราต้องทำนาย *ก่อน* ที่ลูกค้าจะยกเลิก ตอนนั้นยังไม่มีวันที่ยกเลิก ไม่มีเงินคืนให้ดู โมเดลที่เก่งที่สุดใน notebook ก็เลยใช้ไม่ได้เลย

คำถามที่ใช้กรองปัญหาพวกนี้มีข้อเดียว: **ข้อมูลตัวนี้จะมีอยู่จริงตอนที่โมเดลต้องทำนายหรือเปล่า?** ถ้าจะรู้ก็ต่อเมื่อรู้ผลแล้ว หรือหลังเกิดเหตุแล้ว นั่นคือ leakage

งานด้าน healthcare เจอบ่อยเป็นพิเศษ เช่น ทำนายว่าคนไข้จะกลับมาเข้าโรงพยาบาลซ้ำไหม แต่ใส่ข้อมูล "ยาที่แพทย์สั่งระหว่าง admission ครั้งท้าย" เข้าไป ซึ่งยาที่ได้รับสะท้อนความรุนแรงของอาการโดยตรง และเป็นข้อมูลที่เกิดหลังจากที่เราควรจะทำนายไปแล้ว

### ลำดับการ Preprocessing ที่ผิด

แบบที่เจอบ่อยที่สุดในหมู่คนเริ่มต้น คือ fit ตัว preprocess กับข้อมูลทั้งก้อนก่อนแล้วค่อยแบ่ง train/test:

```python
# ผิด: StandardScaler เรียนรู้ mean/std จาก train + test รวมกัน
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y)
```

`StandardScaler`, `SimpleImputer`, `PCA` หรือตัว feature selection ทุกตัว ต่างก็เรียนรู้พารามิเตอร์บางอย่างจากข้อมูล fit มันกับข้อมูลทั้งก้อน แปลว่าค่าสถิติของ test set กำลังหลุดเข้าไปในโมเดล

ตัวอย่างจาก scikit-learn documentation ที่เห็นภาพชัด: สร้างข้อมูลสุ่มล้วน 200 แถว × 10,000 features พร้อม label ที่สุ่มขึ้นมาเปล่าๆ (ความแม่นยำที่เป็นไปได้จริงประมาณ 0.5) จากนั้นรัน `SelectKBest` กับข้อมูลทั้งก้อนก่อนแบ่งชุด ผลคือ accuracy 0.76 บนข้อมูลที่ไม่มี pattern ให้เรียนรู้เลย เพราะตัว selector แอบมองเห็น label ของฝั่ง test ตอนเลือก feature พอแก้ให้ถูกลำดับ คะแนนกลับมาที่ 0.5 ตามทฤษฎี

วิธีที่ถูกคือแบ่งก่อน แล้ว fit เฉพาะฝั่ง train:

```python
# ถูก: แบ่งก่อน แล้วค่อย fit เฉพาะ train
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)
select = SelectKBest(k=25)
X_train_sel = select.fit_transform(X_train, y_train)
X_test_sel  = select.transform(X_test)   # test มีสิทธิ์โดน transform อย่างเดียว
```

scikit-learn สรุปเป็นกฎสั้นๆ ว่า never call `fit` on the test data จำบรรทัดเดียวนี้ก็กันได้เกือบทุกกรณี

### ข้อมูลที่ผูกกันเป็นกลุ่ม (Group Leakage)

การสุ่มแบ่งแถวแบบ KFold ปกติ สมมติว่าทุกแถวเป็นอิสระจากกัน แต่ในโลกจริงมักไม่เป็น คนไข้คนเดียวอาจมีหลาย record หรือหลายภาพ X-ray ผู้ใช้คนเดียวก็มีหลาย transaction ถ้าข้อมูลของ entity เดียวกันกระจายอยู่ทั้ง train และ test โมเดลจะได้คะแนนจากการจำ "ตัวตน" ของ entity นั้น ไม่ใช่จากการเรียนรู้ pattern ที่ generalize ได้

![KFold](assets/posts/dl-kfold.png)
*ภาพจาก scikit-learn docs: KFold ปกติแบ่งโดยไม่สนว่าแถวไหนมาจากกลุ่มเดียวกัน*

![GroupKFold](assets/posts/dl-groupkfold.png)
*ภาพจาก scikit-learn docs: GroupKFold บังคับว่ากลุ่มเดียวกันต้องอยู่ฝั่งเดียวกัน*

ทางแก้คือบอก splitter ว่าแถวไหนเป็นของกลุ่มไหน:

```python
from sklearn.model_selection import GroupShuffleSplit

gss = GroupShuffleSplit(n_splits=1, test_size=0.2, random_state=42)
train_idx, test_idx = next(gss.split(X, y, groups=patient_ids))
```

### เอาอนาคตมาสอนอดีต (Temporal Leakage)

ข้อมูล time series อย่างยอดขายรายวันหรือ sensor log ยิ่งไปกว่านั้น การสุ่มแบ่งแบบ KFold คือการให้โมเดลเรียนรู้ข้อมูลวันพรุ่งนี้เพื่อทำนายวันนี้ ซึ่งตอนใช้งานจริงเป็นไปไม่ได้แน่นอน

![TimeSeriesSplit](assets/posts/dl-timeseries.png)
*ภาพจาก scikit-learn docs: TimeSeriesSplit ให้ train set ขยายไปตามเวลา และ test set ต้องอยู่หลัง train เสมอ*

```python
from sklearn.model_selection import TimeSeriesSplit

tss = TimeSeriesSplit(n_splits=5)
for train_idx, test_idx in tss.split(X):
    ...
```

ระวังตรง feature engineering ด้วย ถ้าสร้าง rolling mean หรือ aggregate อะไรก็ตาม ต้องคำนวณจากข้อมูลก่อนหน้าเท่านั้น ไม่รวมแถวปัจจุบันและแถวหลังมัน

---

## 2. ในงาน Image Classification

งานภาพมีรูปแบบเฉพาะตัวที่เจอบ่อย:

- ภาพ duplicate หรือ near-duplicate (ภาพ burst mode ที่ถ่ายติดกัน) หลุดไปอยู่ทั้งสองชุด โมเดลได้คะแนนฟรีจากการจับคู่ภาพเดิม ควร deduplicate ด้วย perceptual hash หรือ embedding similarity ก่อนแบ่งชุด
- Medical imaging ที่คนไข้คนเดียวมีหลายภาพ คือ group leakage ตัวเต็มๆ ต้องแบ่งระดับ "คนไข้" ไม่ใช่ระดับ "ภาพ"
- การทำ oversampling หรือ SMOTE กับ dataset ทั้งก้อนก่อนแบ่งชุด ทำให้ข้อมูลสังเคราะห์ที่ผสมจาก test set รั่วเข้าฝั่ง train ทันที เรื่องนี้ผมเขียนละเอียดไว้ในบทความเรื่อง Class Imbalance แล้ว

---

## 3. สัญญาณที่ควรสงสัย

Leakage จับได้ยากเพราะไม่มี error แต่มักทิ้งร่องรอยไว้:

- คะแนนดีเกินกว่าที่คนใน domain บอกว่าเป็นไปได้ เช่น expert บอกว่างานนี้มนุษย์ทำได้ยาก แต่โมเดลเราได้ 99% ตั้งแต่ version แรก
- feature importance ถูกกินโดย feature เดียวเกือบทั้งหมด โดยเฉพาะ feature ที่ดูสะอาดเกินไป
- ลองถอด feature ที่น่าสงสัยออกแล้วคะแนนทั้งโมเดลตกฮวบ แปลว่าก่อนหน้านี้โมเดลพึ่ง feature เฉลยอยู่ตัวเดียว
- CV score กับ production performance ต่างกันมากแบบที่ overfitting ธรรมดาอธิบายไม่ค่อยได้
- โมเดลมั่นใจ 0.9999 เกือบทุก prediction

เจอข้อไหนเข้าให้ อย่าเพิ่งดีใจ ให้ไล่ตรวจก่อน

---

## 4. วิธีกัน

กฎพื้นฐานมีสองข้อ แบ่ง train/test ให้เสร็จก่อนทำอย่างอื่นทั้งหมด และถามทุก feature ว่าจะมีอยู่จริงตอนทำนายหรือไม่ ที่เหลือคือเครื่องมือที่ช่วยบังคับให้เราทำสองข้อนั้นได้สม่ำเสมอ

ตัวช่วยที่คุ้มที่สุดคือ Pipeline ซึ่งผูก preprocess เข้ากับ model เป็นชิ้นเดียว พอรันผ่าน cross-validation ทุก fold จะ fit preprocess ใหม่จากข้อมูลของ fold นั้นเองโดยอัตโนมัติ เราลืมไม่ได้แม้จะเผลอ:

```python
from sklearn.pipeline import make_pipeline
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.model_selection import cross_val_score

pipeline = make_pipeline(
    SelectKBest(f_classif, k=25),
    HistGradientBoostingClassifier(random_state=1),
)
scores = cross_val_score(pipeline, X, y, cv=5)
```

ส่วนการเลือก splitter ให้เหมาะกับธรรมชาติข้อมูล:

| ลักษณะข้อมูล | Splitter |
|---|---|
| Tabular ทั่วไป แถวอิสระจากกัน | `StratifiedKFold` / `train_test_split(stratify=y)` |
| แถวผูกกันเป็นกลุ่ม (คนไข้ ผู้ใช้ อุปกรณ์) | `GroupKFold` / `GroupShuffleSplit` |
| Time series | `TimeSeriesSplit` |

และอีกเทคนิคเล็กๆ ที่ได้ผลจริง คือทำ baseline ที่ควรจะแย่ไว้เทียบ เช่น ลองเทรนกับ label สุ่มๆ ถ้าโมเดลยังได้คะแนนสูงผิดปกติ มี leakage แน่นอน

---

## Checklist ก่อนส่งขึ้น Production

- แบ่ง train/validation/test ก่อน preprocess ใดๆ
- ตัว preprocess ทุกตัว fit ที่ train เท่านั้น หรือใช้ Pipeline
- Resampling / augmentation ทำเฉพาะ training set
- Deduplicate ข้อมูลก่อนแบ่งชุด
- ข้อมูลที่ผูกกันเป็นกลุ่ม ใช้ group-based split
- Time series ใช้ temporal split และ feature ต้องคำนวณจากอดีตเท่านั้น
- ผ่านคำถาม "feature นี้จะมีตอนทำนายจริงไหม" ครบทุกตัว

---

Data leakage เป็นเหตุผลอันดับต้นๆ ว่าทำไมโมเดลที่เก่งที่สุดใน notebook มักไม่ใช่โมเดลที่ดีที่สุดในโลกจริง มันไม่ได้ทำให้ code พัง แต่ทำให้ตัวเลขที่เราเชื่อพัง ซึ่งแย่กว่ามาก เพราะการตัดสินใจที่วางบนตัวเลขนั้นพังตามไปด้วย ถ้าคะแนนดีเกินกว่าที่ domain ควรจะเป็น ให้หยุดและไล่หา leakage ก่อน แล้วค่อยฉลอง

---

## แหล่งอ้างอิง

- Kaufman, S., Rosset, S., Perlich, C., & Stitelman, O. (2012). *Leakage in Data Mining: Formulation, Detection, and Avoidance*. ACM Transactions on Knowledge Discovery from Data (TKDD), 6(4), Article 15. ([DOI: 10.1145/2382577.2382579](https://doi.org/10.1145/2382577.2382579))
- scikit-learn User Guide: [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
