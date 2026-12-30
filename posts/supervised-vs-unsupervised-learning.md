---
title: "Supervised vs Unsupervised Learning: คืออะไร"
date: "2024-08-19"
readingTime: "10 min"
excerpt: "ไขข้อสงสัย Supervised กับ Unsupervised Learning ต่างกันอย่างไร พร้อมเจาะลึก Classification, Regression, Clustering และเทคนิคอื่นๆ ที่ Data Scientist ทุกคนต้องรู้"
tags: ["Machine Learning", "Data Science", "AI"]
---

ถ้าให้เลือกคำถามพื้นฐานที่สุดข้อหนึ่งใน Machine Learning คงหนีไม่พ้นคำถามนี้: **"ข้อมูลของเรามี label หรือไม่?"** คำตอบของคำถามนี้เพียงข้อเดียว จะเป็นตัวกำหนดเลยว่าเราควรเลือกใช้แนวทางแบบ **Supervised Learning** หรือ **Unsupervised Learning**

บทความนี้จะพาไปทำความเข้าใจความแตกต่างของทั้งสองแนวทาง พร้อมเจาะลึกเทคนิคย่อยที่สำคัญอย่าง Classification, Regression, Clustering และ Association ให้ครบถ้วน

---

## Supervised Learning คืออะไร

Supervised Learning คือการเรียนรู้ของโมเดลที่ใช้ข้อมูลซึ่ง "มีคำตอบ" หรือ label กำกับไว้แล้ว โมเดลจะเรียนรู้ความสัมพันธ์ระหว่างข้อมูลนำเข้า (input) กับผลลัพธ์ (output) จากตัวอย่างที่มีคำตอบถูกต้องกำกับไว้ เปรียบเสมือนการเรียนที่มีครูคอยบอกเฉลยตลอดเวลา เมื่อโมเดลเห็นตัวอย่างมากพอ มันจะสามารถทำนายผลลัพธ์ของข้อมูลใหม่ที่ไม่เคยเห็นมาก่อนได้

![Supervised Machine Learning Process](assets/posts/sup-process.svg)
*ภาพจาก Wikimedia Commons: แผนภาพแสดงกระบวนการเรียนรู้แบบ Supervised Learning จากชุดข้อมูลที่มี Label กำกับ*

Supervised Learning แบ่งออกเป็นสองงานหลัก คือ **Classification** และ **Regression**

### Classification (การจำแนกประเภท)

Classification คือการทำนายว่าข้อมูลนั้นจัดอยู่ใน "หมวดหมู่" หรือ "class" ใด ผลลัพธ์ที่ได้จะเป็นค่าที่ไม่ต่อเนื่อง (discrete/categorical) เช่น

- อีเมลนี้เป็น spam หรือไม่ใช่ spam (binary classification)
- ภาพนี้เป็นรูปแมว สุนัข หรือนก (multiclass classification)
- ลูกค้าคนนี้จะผิดนัดชำระหนี้หรือไม่

อัลกอริทึมยอดนิยมของงาน classification ได้แก่ Logistic Regression, Decision Tree, Random Forest, และ Support Vector Machine (SVM) ซึ่ง SVM มีจุดเด่นตรงที่พยายามหาเส้นแบ่ง (decision boundary) ที่ทำให้ระยะห่างระหว่างข้อมูลแต่ละกลุ่มกับเส้นแบ่งนั้นกว้างที่สุดเท่าที่จะทำได้

![SVM separating hyperplanes](assets/posts/sup-svm.svg)
*ภาพจาก Wikimedia Commons: เส้นแบ่ง (hyperplane) หลายแบบที่ใช้แยกข้อมูลสองกลุ่มออกจากกันในงาน classification*

### Regression (การถดถอย)

ในขณะที่ Classification ทำนายหมวดหมู่ Regression จะทำนาย "ค่าตัวเลขที่ต่อเนื่อง" (continuous value) แทน เช่น

- ทำนายราคาบ้านจากขนาดพื้นที่และทำเล
- ทำนายยอดขายในเดือนถัดไป
- ทำนายอุณหภูมิของวันพรุ่งนี้

ตัวอย่างที่ง่ายและคลาสสิกที่สุดคือ **Linear Regression** ซึ่งพยายามหาเส้นตรงที่ fit เข้ากับข้อมูลให้ดีที่สุด เพื่อใช้ทำนายค่า y จากค่า x ที่ป้อนเข้ามา

![Linear Regression scatter plot](assets/posts/sup-linreg.svg)
*ภาพจาก Wikimedia Commons: จุดข้อมูล (สีน้ำเงิน) ถูกประมาณด้วยเส้นถดถอยเชิงเส้น (สีแดง)*

จุดต่างสำคัญระหว่าง Classification กับ Regression คือ **ชนิดของผลลัพธ์**: ถ้าถามว่า "ใช่/ไม่ใช่" หรือ "เป็นกลุ่มไหน" คือ Classification แต่ถ้าถามว่า "เท่าไร" คือ Regression

---

## Unsupervised Learning คืออะไร

ตรงข้ามกับ Supervised Learning, Unsupervised Learning คือการเรียนรู้จากข้อมูลที่ **ไม่มี label กำกับ** โมเดลไม่มีคำตอบที่ถูกต้องให้ดูเป็นตัวอย่าง ต้องค้นหาโครงสร้างหรือรูปแบบที่ซ่อนอยู่ในข้อมูลด้วยตัวเอง เหมาะสำหรับการสำรวจข้อมูล (exploratory data analysis) โดยเฉพาะในโลกจริงที่ข้อมูลส่วนใหญ่มักไม่มี label ติดมาด้วย เพราะการติด label เองต้องใช้แรงคนและเวลา

งานหลักของ Unsupervised Learning แบ่งเป็น **Clustering** และ **Association**

### Clustering (การจัดกลุ่ม)

Clustering คือการจัดกลุ่มข้อมูลที่มีลักษณะคล้ายกันให้อยู่ด้วยกัน โดยที่โมเดลไม่รู้มาก่อนว่าจะมีกี่กลุ่มหรือแต่ละกลุ่มคืออะไร ตัวอย่างการใช้งาน เช่น

- แบ่งกลุ่มลูกค้าตามพฤติกรรมการซื้อสินค้า (customer segmentation)
- ตรวจจับความผิดปกติ (anomaly detection)
- จัดกลุ่มเอกสารตามหัวข้อที่คล้ายกัน

อัลกอริทึมที่ได้รับความนิยมมากที่สุดคือ **K-Means** ซึ่งจะแบ่งข้อมูลออกเป็น k กลุ่มโดยอิงจากจุดศูนย์กลาง (centroid) ของแต่ละกลุ่ม ส่วนอีกแนวทางหนึ่งคือ **Hierarchical Clustering** ที่จะจัดกลุ่มข้อมูลแบบเป็นลำดับชั้น ทำให้เห็นความสัมพันธ์ระหว่างกลุ่มย่อยกับกลุ่มใหญ่ได้ชัดเจนขึ้น

![K-means clustering บนข้อมูลแบบ Gaussian](assets/posts/sup-kmeans.svg)
*ภาพจาก Wikimedia Commons (CC BY-SA 3.0): ตัวอย่างการจัดกลุ่มด้วย K-Means ซึ่งแบ่งจุดข้อมูลออกเป็นกลุ่มตามระยะห่างจากจุดศูนย์กลางโดยไม่มี label กำกับไว้ก่อน*

### Association (การหากฎความสัมพันธ์)

Association เป็นอีกเทคนิคหนึ่งของ Unsupervised Learning ที่มุ่งค้นหา "กฎ" หรือรูปแบบความสัมพันธ์ที่มักเกิดขึ้นร่วมกันในข้อมูล ตัวอย่างคลาสสิกที่สุดคือ **Market Basket Analysis** ที่ใช้วิเคราะห์ตะกร้าสินค้าของลูกค้าในร้านค้า เพื่อหาว่าสินค้าอะไรมักถูกซื้อคู่กัน เช่น คนที่ซื้อขนมปังมักซื้อเนยตามไปด้วย ซึ่งนำไปใช้ต่อยอดเป็นระบบแนะนำสินค้า (recommendation system) ได้

นอกจากนี้ยังมีเทคนิคย่อยอีกอย่างคือ **Dimensionality Reduction** (เช่น PCA, t-SNE) ที่ใช้ลดจำนวนตัวแปร (feature) ของข้อมูลลง เพื่อให้ประมวลผลง่ายขึ้นหรือใช้สำหรับการแสดงผลข้อมูลในมิติที่ต่ำลง

---

## ตารางเปรียบเทียบสรุป

| หัวข้อ | Supervised Learning | Unsupervised Learning |
|---|---|---|
| ข้อมูล | มี label กำกับ | ไม่มี label |
| เป้าหมาย | ทำนายผลลัพธ์ที่รู้จักอยู่แล้ว | ค้นหาโครงสร้าง/รูปแบบที่ซ่อนอยู่ |
| งานหลัก | Classification, Regression | Clustering, Association |
| ความซับซ้อนในการเทรน | ตรงไปตรงมากว่า เพราะรู้คำตอบล่วงหน้า | ซับซ้อนกว่า เพราะไม่รู้คำตอบที่แท้จริง |
| ตัวอย่างการใช้งาน | ตรวจจับ spam, ทำนายราคาบ้าน | แบ่งกลุ่มลูกค้า, ตรวจจับความผิดปกติ |

---

## แล้วถ้ามีทั้งข้อมูลที่มี label และไม่มี label ล่ะ?

![Semi-Supervised Learning Concept](assets/posts/sup-semi.png)
*ภาพจาก Wikimedia Commons (CC BY-SA 4.0): แนวคิดของ Semi-Supervised Learning ที่ผสานข้อมูลมี Label ส่วนน้อยเข้ากับข้อมูลไม่มี Label จำนวนมาก*

ในโลกจริง บางครั้งเรามีข้อมูลที่ label แล้วเพียงส่วนน้อย ในขณะที่ข้อมูลส่วนใหญ่ไม่มี label เพราะการติด label ต้องใช้ทั้งเวลาและแรงคน กรณีแบบนี้จะมีแนวทางที่เรียกว่า **Semi-Supervised Learning** ซึ่งผสมผสานการเรียนรู้ทั้งสองแบบเข้าด้วยกัน โดยใช้ข้อมูลที่มี label ส่วนน้อยช่วยชี้นำการเรียนรู้จากข้อมูลที่ไม่มี label จำนวนมาก เป็นแนวทางที่ได้รับความนิยมมากขึ้นเรื่อยๆ ในงานที่ label หายากหรือมีต้นทุนสูง

---

## สรุป

หัวใจสำคัญของการเลือกใช้ Supervised หรือ Unsupervised Learning อยู่ที่คำถามง่ายๆ ว่า **"เรามีคำตอบที่ถูกต้องของข้อมูลอยู่แล้วหรือไม่"**

- มี label + ต้องการทำนาย "หมวดหมู่" → **Classification**
- มี label + ต้องการทำนาย "ตัวเลขต่อเนื่อง" → **Regression**
- ไม่มี label + ต้องการจัดกลุ่มข้อมูลที่คล้ายกัน → **Clustering**
- ไม่มี label + ต้องการหาความสัมพันธ์ที่เกิดร่วมกัน → **Association**

เมื่อเข้าใจกรอบคิดนี้แล้ว การเลือกอัลกอริทึมและออกแบบ pipeline ของ Machine Learning โปรเจกต์ต่อไปจะง่ายขึ้นมาก เพราะทุกอย่างเริ่มต้นจากคำถามเดียวกันเสมอ: ข้อมูลของเรามี label หรือไม่

---

## แหล่งอ้างอิง

- scikit-learn User Guide: [Clustering](https://scikit-learn.org/stable/modules/clustering.html)
- ภาพประกอบจาก Wikimedia Commons: `Supervised_machine_learning_in_a_nutshell.svg`, `Svm_separating_hyperplanes_(SVG).svg`, `Linear_regression.svg`, `KMeans-Gaussian-data.svg` (CC BY-SA 3.0), `Semi-supervised_learning.png` (CC BY-SA 4.0)
