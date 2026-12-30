---
title: "Underfitting vs Overfitting: เข้าใจปัญหาพื้นฐานของ Machine Learning"
date: "2024-08-13"
readingTime: "14 min"
excerpt: "เจาะลึกปัญหา Bias-Variance Tradeoff, การแบ่งข้อมูล Train/Validation/Test Set พร้อม Loss Curves & K-Fold Cross Validation และ Code ตัวอย่างฉบับสมบูรณ์"
tags: ["Machine Learning", "Data Science", "AI", "Python"]
---

เมื่อเราฝึกฝนโมเดล **Machine Learning (ML)** เป้าหมายสูงสุดไม่ใช่เพียงแค่ให้โมเดลทำนายข้อมูลเดิมที่เคยเห็นได้อย่างถูกต้อง แต่คือการทำให้โมเดลสามารถ **Generalize** (คาดการณ์ข้อมูลใหม่ที่ไม่เคยเห็นมาก่อนได้อย่างแม่นยำ)

อย่างไรก็ตาม ปัจจัยสำคัญที่สุดที่ทำให้โมเดลล้มเหลวบน Production มักเกิดจาก 2 ปัญหาหลัก: **Underfitting (High Bias)** และ **Overfitting (High Variance)**

![Underfitting vs Overfitting Visualization](assets/posts/uf-polynomial.png)
*ภาพจาก scikit-learn documentation: เปรียบเทียบ Degree 1 (Underfitting), Degree 4 (Good Fit) และ Degree 15 (Overfitting)*

---

## 1. เจาะลึก 3 สภาพของโมเดล (Model States)

### 1.1 Underfitting (High Bias)
เกิดจากโมเดลมี **ความซับซ้อนน้อยเกินไป (Too Simple)** จนไม่สามารถเรียนรู้รูปแบบหรือโครงสร้าง (Underlying Pattern) ของข้อมูลได้

- **เปรียบเทียบ:** เหมือนนักเรียนที่ไม่ยอมอ่านหนังสือสอบ เข้าห้องสอบไปกาเดาสุ่ม ผลสอบจึงแย่ทั้งตอนซ้อมสอบและสอบจริง
- **สัญญาณเตือน:** 
  - Training Error สูงมาก
  - Validation / Test Error สูงใกล้เคียงกัน

### 1.2 Overfitting (High Variance)
เกิดจากโมเดลมี **ความซับซ้อนมากเกินไป (Too Complex)** จนเรียนรู้และ "ท่องจำ" ข้อมูล Training Set รวมถึงสัญญาณรบกวน (Noise) และ Outliers เข้าไปด้วย

![Overfitting Classification Boundary](assets/posts/uf-boundary.svg)
*ภาพจาก Wikipedia: เส้นสีน้ำเงินเกิด Overfitting เพราะพยายามโอบล้อมทุกจุดข้อมูลจนเส้นขอบซับซ้อนเกินจริง ต่างจากเส้นสีเขียวที่แบ่งกลุ่มได้อย่างเหมาะสม*

- **เปรียบเทียบ:** เหมือนนักเรียนที่ท่องจำเฉลยข้อสอบเก่าทุกตัวอักษร พอเจอข้อสอบจริงเปลี่ยนตัวเลขเพียงเล็กน้อยกลับตอบไม่ได้เลย
- **สัญญาณเตือน:** 
  - Training Error ต่ำมาก (อาจเกือบเป็น 0%)
  - Validation / Test Error สูงขึ้นอย่างน่าตกใจ (**Generalization Gap** กว้าง)

### 1.3 Good Fit (Appropriate Capacity)
สภาพที่โมเดลจับเฉพาะ **True Pattern** ของข้อมูล โดยไม่ได้รับผลกระทบจาก Noise ทำให้ทำนายข้อมูลชุดใหม่ได้อย่างมีเสถียรภาพ

---

## 2. การแบ่งข้อมูล: Training, Validation และ Test Set

เพื่อป้องกันไม่ให้โมเดล "แอบจำ" ข้อสอบและทำให้วัดผลลัพธ์ผิดพลาด การแบ่งข้อมูลออกเป็น 3 ส่วนจึงเป็นขั้นตอนที่สำคัญที่สุดในการพัฒนา ML pipeline

![Underfitting vs Good Fit vs Overfitting comparison](assets/posts/underfitting-overfitting-comparison.png)
*ภาพประกอบ: เปรียบเทียบโมเดลแบบ Underfitting, Good Fit และ Overfitting*

### 2.1 หน้าที่ของข้อมูลแต่ละส่วน

| ประเภทของ Dataset | สัดส่วนที่นิยม | หน้าที่และจุดประสงค์ |
|---|---|---|
| **Training Set** | 60% – 80% | ใช้สำหรับฝึกฝนและปรับแต่งค่า Weight & Bias ภายในโมเดล |
| **Validation Set** | 10% – 20% | ใช้จูน Hyperparameters (เช่น Learning Rate, Regularization Value) และประเมินผลระหว่างเทรน |
| **Test Set** | 10% – 20% | ข้อมูลชุดสุดท้ายที่ไม่เคยผ่านตาโมเดลมาก่อน ใช้ประเมินประสิทธิภาพจริงบน Production |

> **คำเตือน (Data Leakage):** ห้ามนำข้อมูลจาก Test Set เข้ามามีส่วนร่วมในการทำ Feature Selection, Normalization หรือ Hyperparameter Tuning เด็ดขาด มิฉะนั้นผลการวัดผลจะเกินจริง (Optimistic Bias)

### 2.2 ตัวอย่างการเขียนโค้ดแบ่งข้อมูลด้วย Scikit-Learn

```python
from sklearn.model_selection import train_test_split

# สมมติให้ X คือ Features และ y คือ Target
# ขั้นตอนที่ 1: แบ่งข้อมูลเป็น Train+Val (80%) และ Test Set (20%)
X_train_val, X_test, y_train_val, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

# ขั้นตอนที่ 2: แบ่ง X_train_val ออกเป็น Train Set (75% ของ 80% = 60%) และ Validation Set (25% ของ 80% = 20%)
X_train, X_val, y_train, y_val = train_test_split(
    X_train_val, y_train_val, test_size=0.25, random_state=42, stratify=y_train_val
)

print(f"Train set: {X_train.shape[0]} samples")
print(f"Validation set: {X_val.shape[0]} samples")
print(f"Test set: {X_test.shape[0]} samples")
```

---

## 3. ทฤษฎี Bias–Variance Tradeoff

ในเชิงคณิตศาสตร์ Total Expected Error ของโมเดลสามารถย่อยออกมาได้เป็น 3 ส่วนหลัก:

$$\text{Total Error} = \text{Bias}^2 + \text{Variance} + \text{Irreducible Error}$$

| องค์ประกอบ | คำอธิบายเชิงลึก | ผลกระทบต่อโมเดล |
|---|---|---|
| **Bias** | ค่าความคลาดเคลื่อนที่เกิดจากข้อสมมติฐานที่เรียบง่ายเกินไปของโมเดล | ทำให้เกิด **Underfitting** |
| **Variance** | ความไวของโมเดลต่อการเปลี่ยนแปลงเพียงเล็กน้อยในข้อมูล Training Set | ทำให้เกิด **Overfitting** |
| **Irreducible Error** | Noise ธรรมชาติที่ไม่สามารถกำจัดได้ในตัวข้อมูลเอง | ไม่สามารถลดได้ด้วยการปรับโมเดล |

> **กฎทองของ Machine Learning:** เมื่อเพิ่ม Model Complexity ค่า Bias จะลดลง แต่ค่า Variance จะเพิ่มขึ้นอย่างหลีกเลี่ยงไม่ได้ งานของเราคือการหาจุดสมดุล (Sweet Spot) ที่ทำให้ **Total Error** ต่ำที่สุด

---

## 4. วิธีการตรวจสอบและวัดผล (Diagnostic Methods)

### 4.1 การวิเคราะห์ Learning Curves
การพล็อตกราฟ Loss / Accuracy ระหว่าง Training Set และ Validation Set ตามยุคสมัยการเทรน (Epochs หรือ Sample Size)

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import learning_curve

def plot_learning_curves(model, X, y):
    train_sizes, train_scores, val_scores = learning_curve(
        model, X, y, cv=5, scoring='neg_mean_squared_error',
        train_sizes=np.linspace(0.1, 1.0, 10)
    )
    
    train_errors = -np.mean(train_scores, axis=1)
    val_errors = -np.mean(val_scores, axis=1)
    
    plt.plot(train_sizes, train_errors, label='Training Error', color='blue')
    plt.plot(train_sizes, val_errors, label='Validation Error', color='red')
    plt.xlabel('Training Set Size')
    plt.ylabel('MSE Error')
    plt.legend()
    plt.title('Learning Curves Diagnostic')
    plt.show()
```

### 4.2 K-Fold Cross Validation
แบ่งข้อมูลออกเป็น $k$ ส่วน (เช่น $k = 5$ หรือ $10$) ใช้ $k-1$ ส่วนในการเทรน และ 1 ส่วนในการทดสอบ สลับกันจนครบทุกก้อน เพื่อป้องกันการวัดผลที่เอนเอียงจากการสุ่มเพียงครั้งเดียว

---

## 5. กลยุทธ์และเทคนิคการแก้ไข (Remediation Techniques)

### เมื่อเกิดปัญหา Overfitting (ลด Variance)
1. **Regularization (L1 / L2 Penalty):** 
   - **L1 (Lasso):** ช่วยทำ Feature Selection โดยปรับ Weight ที่ไม่สำคัญให้กลายเป็น 0
   - **L2 (Ridge):** สเกล Weight ทั้งหมดให้มีขนาดเล็กลง เพื่อลดความไวต่อข้อมูล
2. **Data Augmentation & Collecting More Data:** เพิ่มจำนวนและเพิ่มความหลากหลายของ Training Samples
3. **Feature Selection / Dimensionality Reduction (PCA):** ตัด Feature ที่มี Noise หรือไม่เกี่ยวข้องออก
4. **Early Stopping:** หยุดการเทรนทันทีเมื่อ Validation Error เริ่มปรับตัวสูงขึ้น
5. **Dropout (สำหรับ Neural Networks):** สุ่มสวิตช์ปิด Node ในเครือข่ายประสาทระหว่างการเทรน

```python
# ตัวอย่างการใส่ L2 Regularization (Ridge) ใน Python
from sklearn.linear_model import Ridge

# alpha คือ hyperparameter ควบคุมความเข้มของ Regularization
ridge_model = Ridge(alpha=1.0)
ridge_model.fit(X_train, y_train)
```

### เมื่อเกิดปัญหา Underfitting (ลด Bias)
1. **Increase Model Complexity:** เปลี่ยนประเภทโมเดลให้ซับซ้อนขึ้น (เช่น เปลี่ยนจาก Linear Regression เป็น Polynomial Features หรือ Random Forest)
2. **Feature Engineering:** สร้าง Feature ใหม่จากความสัมพันธ์โดเมนความรู้ (Domain Knowledge)
3. **Decrease Regularization:** ลดค่า $\alpha$ ลงเพื่อเปิดโอกาสให้โมเดลเรียนรู้โครงสร้างได้ลึกขึ้น
4. **Train Longer:** เพิ่มจำนวน Epochs หรือสเต็ปในการฝึกสอนโมเดล

---

## 6. สรุปแนวทางปฏิบัติ (Best Practice Checklist)

- แบ่ง Split Data ให้ชัดเจน: ใช้โครงสร้าง `Train / Validation / Test` หรือ `K-Fold CV` เสมอ
- ระวัง Data Leakage: ไม่นำ Test Set เข้ามาเกี่ยวข้องกับกระบวนการใดๆ ก่อนถึงขั้นตอนทดสอบสุดท้าย
- เริ่มจาก Baseline Simple Model: เทรนโมเดลพื้นฐานเพื่อดูระดับ Bias ก่อนเพิ่มความซับซ้อน
- ติดตาม Learning Curve: พล็อตดู Training Loss vs Validation Loss ตลอดกระบวนการ
- ใช้ Regularization อย่างเหมาะสม: เลือกใช้ Ridge, Lasso หรือ Dropout เพื่อรักษาสมดุล Variance

---

## แหล่งอ้างอิง

- scikit-learn Examples: [Underfitting vs. Overfitting](https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html)
- scikit-learn User Guide: [Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)
- ภาพประกอบจาก Wikimedia Commons: `Overfitting.svg`
