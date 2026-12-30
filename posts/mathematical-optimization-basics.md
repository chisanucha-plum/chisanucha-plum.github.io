---
title: "Optimization: หาคำตอบที่ดีที่สุดเมื่อทุกอย่างมีข้อจำกัด"
date: "2026-12-30"
readingTime: "12 min"
excerpt: "สรุปแกนหลักของวิชา Optimization ตั้งแต่รูปมาตรฐาน Convex vs Non-convex, Gradient Descent, Adam, Linear Programming (HiGHS) จนถึง KKT พร้อมโค้ด Python ที่รันได้จริงและแหล่งอ้างอิง"
tags: ["Optimization", "Machine Learning", "Math", "Python"]
---

งานวิศวกรรมแทบทุกชิ้นลงเอยที่คำถามเดียวกัน จะเลือกค่าตัวแปรยังไงให้ต้นทุนต่ำสุด หรือให้กำไรสูงสุด ภายใต้ทรัพยากรที่มีจำกัด ไม่ว่าจะเป็นการจัดตารางรถส่งของ การปรับค่า weight ในโมเดล AI หรือการแบ่งงบผลิตสินค้าระหว่างสองสายการผลิต

วิชา Optimization คือเครื่องมือสำหรับเขียนปัญหาพวกนี้ออกมาเป็นสมการ แล้วเลือกวิธีหาคำตอบที่เหมาะกับหน้าตาของสมการนั้น ถ้าเลือกอัลกอริทึมตรงกับประเภทปัญหา คำตอบจะหาได้ไวและรับประกันคุณภาพได้ ถ้าเลือกผิด อาจรอคำตอบนานเป็นชั่วโมงหรือติดอยู่ที่จุดที่แย่กว่าคำตอบจริง

## 1. โครงสร้างมาตรฐานของปัญหา Optimization

ตำรา *Convex Optimization* ของ Stephen Boyd และ Lieven Vandenberghe (2004) เขียนรูปมาตรฐานของปัญหา Optimization ไว้สั้นมาก:

$$\min_{x \in \mathbb{R}^n} \; f_0(x)$$

$$\text{s.t.} \; f_i(x) \le 0, \; i = 1, \dots, m$$

$$h_j(x) = 0, \; j = 1, \dots, p$$

อ่านทีละส่วนได้สามอย่าง

- ตัวแปรตัดสินใจ $x$ คือสิ่งที่เราปรับได้ เช่น จำนวนสินค้าที่ผลิต หรือ weight ของโครงข่ายประสาท
- ฟังก์ชันเป้าหมาย (Objective function) $f_0(x)$ คือสิ่งที่อยากทำให้ต่ำสุด ถ้าโจทย์ถามหาค่าสูงสุดก็แค่กลับเครื่องหมายเป็น $\min (-f_0(x))$
- เงื่อนไขบังคับ (Constraints) $f_i(x) \le 0$ และ $h_j(x) = 0$ คือข้อจำกัดจริง เช่น งบไม่เกิน 100,000 บาท หรือกำลังเครื่องจักรเต็มที่ 80 ชั่วโมง

เซตของค่า $x$ ทั้งหมดที่ผ่านทุกเงื่อนไขเรียกว่า **Feasible Region** จุดที่ดีที่สุดที่ยังอยู่ในเขตนี้คือ Optimal Solution $x^*$

## 2. Convex กับ Non-convex ต่างกันยังไง

คำแรกที่อาจารย์มักย้ำในห้องเรียนคือคำว่า Convexity เพราะมันบอกทันทีว่าคำตอบที่โปรแกรมหาเจอจะเชื่อใจได้แค่ไหน

![Convex Function](assets/posts/opt-convex.svg)
*ภาพจาก Wikimedia Commons (CC BY-SA 3.0): ฟังก์ชัน Convex ถ้ายกสองจุดใดๆ บนกราฟมาลากเส้นตรงเชื่อม เส้นนั้นจะไม่จมลงใต้กราฟ*

ถ้าทั้งฟังก์ชันเป้าหมายและ Feasible Region เป็น convex จุดต่ำสุดเฉพาะที่ (local minimum) ทุกจุดจะเป็นจุดต่ำสุดทั้งหมด (global minimum) ด้วย พูดง่ายๆ คือเดินลงเขาไปหยุดตรงไหนที่ลาดเป็นศูนย์ ก็มั่นใจได้ว่าถึงก้นหลุมจริงๆ แล้ว

ทางคณิตศาสตร์สำหรับฟังก์ชันที่หาอนุพันธ์อันดับสองได้ เงื่อนไขก็คือ Hessian matrix $\nabla^2 f(x) \succeq 0$ (เป็น positive semidefinite ทุกจุด) ตัวอย่างงานที่เข้าเงื่อนไขนี้เช่น Linear Regression (Least Squares), Logistic Regression และ Linear Programming

ในทางกลับกัน งาน Deep Learning เกือบทั้งหมดเป็น Non-convex พื้นผิว loss มีทั้งหลุมตื้น หลุมลึก และจุดอานม้า (saddle point) ซึ่งชันเป็นศูนย์เหมือนกันแต่เป็นจุดสูงสุดในแกนหนึ่งและต่ำสุดในอีกแกนหนึ่ง

![Saddle Point](assets/posts/opt-saddle.svg)
*ภาพจาก Wikimedia Commons (CC BY 3.0): จุดอานม้าของ $z = x^2 - y^2$ ความชันเท่ากับศูนย์แต่ไม่ใช่จุดต่ำสุด*

เมื่อเจอ Non-convex เราจะไม่ได้การันตี global minimum จาก gradient อย่างเดียว สิ่งที่ทำได้ในทางปฏิบัติคือเลือกจุดเริ่มต้นให้ดี ปรับ learning rate และทดสอบผลลัพธ์บนข้อมูลที่ไม่เคยเห็น

## 3. Unconstrained Optimization: เมื่อไม่มีเงื่อนไขบังคับ

กรณีไม่มี constraints เช่น การเทรนโมเดล ML ทั่วไป เราเดินหาจุดต่ำสุดตามความชันของฟังก์ชัน

### Gradient Descent

Gradient $\nabla f(x)$ ชี้ไปทางที่ฟังก์ชันชันขึ้นเร็วที่สุด ดังนั้นการก้าวไปทิศตรงข้ามจะช่วยให้ค่า $f(x)$ ลดลง

$$x_{k+1} = x_k - \alpha \nabla f(x_k)$$

![Gradient Descent Contour](assets/posts/opt-gd.svg)
*ภาพจาก Wikimedia Commons (Public domain): เส้นทางเดินลงตามความชันบน contour plot จากจุดเริ่มต้นไปยังจุดต่ำสุดกลางวง*

ตัวแปรที่คุมพฤติกรรมคือ step size หรือ learning rate $\alpha$ ถ้าตั้งเล็กเกินไปจะคืบคลานช้ามาก ถ้าตั้งใหญ่เกินไปจะกระโดดข้ามหุบเขาไปมาแล้ว diverge ลองดูตัวอย่างง่ายๆ บนฟังก์ชัน $f(x_1, x_2) = x_1^2 + 5x_2^2$ ที่มีความชันสองแกนต่างกัน 5 เท่า

```python
import numpy as np

def grad(x):
    # gradient ของ f(x1, x2) = x1^2 + 5*x2^2
    return np.array([2 * x[0], 10 * x[1]])

x = np.array([4.0, 2.0])
lr = 0.1

for step in range(30):
    x = x - lr * grad(x)

print("GD final:", x.round(4))
# ผลลัพธ์: GD final: [0.005 0.   ]
```

สังเกตว่าแกน $x_2$ ที่ชันกว่าวิ่งเข้าใกล้ 0 เร็วจนนิ่งสนิท ส่วนแกน $x_1$ ที่แบนกว่ายังเหลือ `0.005` อยู่หลังผ่านไป 30 รอบ อาการนี้เกิดบ่อยมากเวลา feature ใน dataset มีสเกลต่างกันหลักพันเท่า เช่น รายได้เทียบกับอายุ การทำ standardization ก่อนเทรนจึงช่วยให้อัลกอริทึมลู่เข้าเร็วขึ้นจริง

### จาก GD สู่ Newton และ Adam

- **Newton's Method** ใช้ข้อมูลความโค้ง (Hessian) ช่วยคำนวณก้าวที่แม่นขึ้น

$$x_{k+1} = x_k - (\nabla^2 f(x_k))^{-1} \nabla f(x_k)$$

  ใกล้จุดต่ำสุดจะลู่เข้าไวแบบ quadratic แต่แลกมากับการหา inverse เมทริกซ์ขนาด $n \times n$ ที่ใช้เวลาราว $O(n^3)$ จึงเหมาะกับปัญหาที่จำนวนตัวแปรไม่ใหญ่เกินไป (Nocedal & Wright, 2006)
- **Stochastic Gradient Descent (SGD) & Momentum** ใช้แค่ mini-batch คำนวณความชันต่อรอบเพื่อประหยัดเวลา และสะสมความเร็วก่อนหน้าเพื่อลดการแกว่งในหุบเขาแคบ
- **Adam** (Kingma & Ba, 2015) เก็บค่าเฉลี่ยเคลื่อนที่ทั้งโมเมนต์ที่หนึ่ง (ทิศทางเฉลี่ย) และโมเมนต์ที่สอง (ขนาดความชันกำลังสอง) เพื่อปรับ learning rate แยกให้แต่ละพารามิเตอร์ พร้อม bias correction ในช่วงเริ่มต้น รายละเอียดเปรียบเทียบระหว่าง Momentum, RMSProp และ Adam อ่านต่อได้จากรีวิวของ Sebastian Ruder (2016)

## 4. Constrained Optimization: เมื่อโลกจริงมีข้อจำกัด

งานอุตสาหกรรมและการวางแผนทรัพยากรมักติดเพดานเวลา งบ หรือกำลังการผลิตเสมอ

### Linear Programming (LP)

ถ้าทั้ง objective และ constraints เป็นสมการเชิงเส้นทั้งหมด ปัญหาจะเรียกว่า Linear Programming เขตคำตอบ (Feasible Region) จะเป็นรูปหลายเหลี่ยม (polytope) ที่เกิดจากการตัดกันของเส้นตรงอสมการ

![Linear Programming Feasible Region](assets/posts/opt-lp.svg)
*ภาพจาก Wikimedia Commons (Public domain): เขตคำตอบที่เกิดจากเงื่อนไขเชิงเส้น จุดเหมาะสมที่สุดจะอยู่บนมุมใดมุมหนึ่งของรูปหลายเหลี่ยม*

สมบัติสำคัญของ LP คือถ้ามีคำตอบที่เหมาะสมที่สุด คำตอบนั้นจะอยู่บน **จุดมุม (vertex)** ของ Feasible Region เสมอ สมบัตินี้ทำให้วิธี Simplex เดินกระโดดไปตามมุมที่ให้ค่าดีขึ้นเรื่อยๆ โดยไม่ต้องไล่เช็กทุกจุดด้านใน ส่วน solver ยุคใหม่อย่าง HiGHS (ค่าเริ่มต้นของ SciPy) รวมทั้งแนวทาง simplex และ interior-point ไว้ให้ใช้ทันที

สมมติโรงงานผลิตสินค้า A (กำไรชิ้นละ 40 บาท) และ B (กำไรชิ้นละ 30 บาท) โดยมีเวลาเครื่องจักรรวมไม่เกิน 100 ชั่วโมงและวัตถุดิบไม่เกิน 80 กิโลกรัม

- A ใช้เครื่องจักร 2 ชม., วัตถุดิบ 1 กก.
- B ใช้เครื่องจักร 1 ชม., วัตถุดิบ 2 กก.

เขียนด้วย `scipy.optimize.linprog` ได้ดังนี้ (กลับเครื่องหมายกำไรเป็นลบเพราะ `linprog` หาค่าต่ำสุด)

```python
from scipy.optimize import linprog

c = [-40, -30]                 # maximize 40*A + 30*B
A_ub = [[2, 1], [1, 2]]        # เครื่องจักร, วัตถุดิบ
b_ub = [100, 80]
bounds = [(0, None), (0, None)]

res = linprog(c, A_ub=A_ub, b_ub=b_ub, bounds=bounds, method="highs")
print("ผลิต A, B:", res.x, "กำไรสูงสุด:", -res.fun)
# ผลลัพธ์: ผลิต A, B: [40. 20.] กำไรสูงสุด: 2200.0
```

คำตอบคือผลิต A จำนวน 40 ชิ้น และ B จำนวน 20 ชิ้น ได้กำไร 2,200 บาท โดยใช้เครื่องจักรครบ 100 ชั่วโมงและวัตถุดิบครบ 80 กิโลกรัมพอดี

### Lagrange Multipliers และ KKT Conditions

ถ้า constraint เป็นเส้นโค้งทั่วไปที่ไม่ใช่เส้นตรง เรามักเริ่มจากแนวคิดของ Lagrange คือสร้างฟังก์ชันใหม่ที่รวม objective กับเงื่อนไขเข้าด้วยกัน

$$\mathcal{L}(x, \lambda, \nu) = f_0(x) + \sum_{i=1}^m \lambda_i f_i(x) + \sum_{j=1}^p \nu_j h_j(x)$$

ที่จุดต่ำสุดภายใต้เงื่อนไข KKT (Karush-Kuhn-Tucker) สำหรับปัญหาที่เรียบและผ่าน constraint qualification จะต้องมีค่า $\lambda_i \ge 0$ ที่ทำให้ความชันรวมเป็นศูนย์ ($\nabla_x \mathcal{L} = 0$) และเกิด complementary slackness คือ

$$\lambda_i f_i(x^*) = 0$$

ความหมายตรงตัวดีมาก ถ้าเงื่อนไขข้อไหนยังไม่ชนขอบ ($f_i(x^*) < 0$) ตัวคูณ $\lambda_i$ ของข้อนั้นต้องเป็น 0 แปลว่าข้อจำกัดนั้นไม่ได้กดคำตอบอยู่ ต่อให้ขยับเพดานข้อนั้นเพิ่มขึ้นก็ไม่ได้ช่วยให้คำตอบดีขึ้น ส่วนเงื่อนไขที่ชนขอบจริง ($f_i(x^*) = 0$) ค่า $\lambda_i$ จะบอกได้ว่าถ้าขยายข้อจำกัดนั้นขึ้น 1 หน่วย ค่า objective จะดีขึ้นประมาณเท่าไร (shadow price)

## 5. เลือกวิธีแก้ปัญหาตามหน้าตาของโจทย์

| ประเภทปัญหา | ลักษณะเด่น | วิธี / Solver ที่นิยมใช้ |
|---|---|---|
| Linear Programming (LP) | เป้าหมายและเงื่อนไขเป็นเชิงเส้นทั้งหมด | Simplex, Interior-Point (`scipy.optimize.linprog` กับ `highs`) |
| Quadratic Programming (QP) | เป้าหมายกำลังสอง convex เงื่อนไขเชิงเส้น | Active-set, Interior-Point (เช่น OSQP, CVXPY) |
| Smooth Convex (ไม่ติดเงื่อนไข) | หาอนุพันธ์ได้และมีหลุมเดียว | Gradient Descent, L-BFGS, Newton's Method |
| Large-scale Non-convex (Deep Learning) | ข้อมูลและพารามิเตอร์เยอะ มี saddle points | Mini-batch SGD + Momentum, Adam / AdamW |
| Integer / Combinatorial (ILP / MIP) | ตัวแปรต้องเป็นจำนวนเต็มหรือ 0/1 | Branch-and-Bound, Branch-and-Cut (เช่น HiGHS, OR-Tools) |

## 6. จุดพลาดที่เจอบ่อยตอนเรียนและตอนใช้งานจริง

- ไม่เช็กสเกลตัวแปรก่อนรัน Gradient Descent ทำให้แกนหนึ่งวิ่งแกว่งและอีกแกนแทบไม่ขยับ
- ตั้ง learning rate ค่าเดียวแล้วใช้ทุกโมเดล พอเปลี่ยน batch size หรือสถาปัตยกรรม loss ก็ระเบิดหรือหยุดลงกลางทาง
- เห็นค่า gradient ใกล้ศูนย์แล้วสรุปทันทีว่าเป็นจุดต่ำสุด ทั้งที่อาจเป็น saddle point หรือ local minimum
- ใช้ตัวแปรต่อเนื่องกับปัญหาจริงที่ต้องเป็นจำนวนเต็ม (เช่น จำนวนรถหรือจำนวนพนักงาน) แล้วเอาไปปัดเศษทีหลัง ซึ่งบางครั้งหลุดออกจาก Feasible Region โดยไม่รู้ตัว
- ลืมตรวจว่าข้อจำกัดในโจทย์ทำให้ปัญหาขัดแย้งกันเอง (infeasible) หรือเปิดกว้างจนไม่มีขอบเขต (unbounded) จึงควรเช็ก `res.success` และ `res.message` จาก solver เสมอ

## แหล่งอ้างอิง

- Boyd, S., & Vandenberghe, L. (2004). *Convex Optimization*. Cambridge University Press. ([PDF ฟรีจาก Stanford](https://stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf))
- Nocedal, J., & Wright, S. J. (2006). *Numerical Optimization* (2nd ed.). Springer.
- Kingma, D. P., & Ba, J. (2015). *Adam: A Method for Stochastic Optimization*. ([arXiv:1412.6980](https://arxiv.org/abs/1412.6980))
- Ruder, S. (2016). *An overview of gradient descent optimization algorithms*. ([arXiv:1609.04747](https://arxiv.org/abs/1609.04747))
- SciPy Documentation: [`scipy.optimize.linprog`](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.linprog.html)
- ภาพประกอบจาก Wikimedia Commons: `Convex_Function.svg` (CC BY-SA 3.0), `Saddle_point.svg` (CC BY 3.0), `Gradient_descent.svg` (Public domain), `Linear_Programming_Feasible_Region.svg` (Public domain)
