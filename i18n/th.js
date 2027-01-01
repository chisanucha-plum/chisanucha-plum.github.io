(window.I18N = window.I18N || {}).th = {
  "meta.title": "ชิษณุชา ปลื้มใจ",

  "ui.skipToContent": "ข้ามไปยังเนื้อหาหลัก",
  "ui.langLabel": "ภาษา",
  "ui.sectionAbout": "เกี่ยวกับ",
  "ui.sectionPublication": "ผลงานวิจัย",
  "ui.sectionExperience": "ประสบการณ์",
  "ui.sectionEducation": "การศึกษา",
  "ui.sectionActivities": "กิจกรรม",
  "ui.sectionSkills": "ทักษะทางเทคนิค",
  "ui.navSkillsShort": "ทักษะ",
  "ui.agentSkillsLink": "Agent Skills",
  "ui.sectionCertifications": "ใบรับรอง",
  "ui.sectionWriting": "บทความ",
  "ui.sectionContact": "ติดต่อ",
  "ui.toggleNameHint": "กดเพื่อสลับชื่ออังกฤษ / ไทย",
  "ui.emailLabel": "อีเมล",
  "ui.phoneLabel": "โทรศัพท์",
  "ui.datasetLabel": "ชุดข้อมูล",
  "ui.firstAuthorLabel": "ผู้แต่งหลัก",
  "ui.gpaxLabel": "GPAX",
  "ui.portraitAlt": "รูปโปรไฟล์ของ ชิษณุชา ปลื้มใจ",
  "ui.modalClose": "ปิดภาพ",
  "ui.zoomHint": "กดเพื่อขยาย",
  "ui.prevSlide": "ภาพก่อนหน้า",
  "ui.nextSlide": "ภาพถัดไป",
  "ui.slideControls": "ตัวควบคุมภาพ",

  "hero.summary": "1 เปเปอร์ IEEE · 3 ประสบการณ์ · 2 ใบรับรอง",
  "about.bio":
    "ผม ชิษณุชา ปลื้มใจ ([[arm]]) นักศึกษาวิศวกรรมคอมพิวเตอร์ที่ [[kmutt]] และผู้แต่งเปเปอร์ [[ieee]] ล่าสุดทำงานฟรีแลนซ์ด้าน AI ที่ [[pluop]] พัฒนา voice AI แบบรันบน CPU ล้วน ต้นแบบ POS vision และเครื่องมือตรวจเว็บ SEO/GEO ก่อนหน้านี้พัฒนาระบบ AI ระดับโปรดักชันในธุรกิจค้าปลีก B2B และ B2C ที่ [[ofm]] ในเครือ [[crc]] ตั้งแต่ omnichannel LLM agents, ระบบค้นหาสินค้าด้วย RAG และ SQL agents พร้อม unit tests และ CI/CD ครบ Dev, SIT, UAT และ Prod และก่อนหน้านั้นสร้างแอป OCR บน Raspberry Pi รวมถึงดูแลงาน SMT/AOI และ UAV ที่ [[rv]]",
  "about.strandsTitle": "ด้านที่ลงมือทำจริง",
  "about.strand.vision": "การมองเห็นคอมพิวเตอร์",
  "about.strand.retail": "LLM Agents ค้าปลีก",
  "about.strand.voice": "Voice และ Audit AI",
  "about.strand.edge": "Edge OCR และฮาร์ดแวร์",

  "exp.pluop.roddi":
    "กำลังพัฒนาแอปอ่านรหัสข้อผิดพลาด OBD-II เชื่อมต่อเครื่องอ่าน ELM327 ผ่าน Bluetooth Classic จัดระดับความเสี่ยงรหัส DTC กว่า 9,533+ รหัส",
  "exp.pluop.pos":
    "สร้างต้นแบบจับคู่สินค้าจริงกับรายการขาย POS ด้วย SAM2 และ YOLO-seg ความแม่นยำ ~90% รองรับความท้าทายจากรูปทรงสินค้าแต่ละ SKU ที่ไม่เหมือนกัน เพื่อลดการตรวจสอบหน้าเคาน์เตอร์ด้วยมือ",
  "exp.pluop.callsiam":
    "สร้าง voice agent ภาษาไทยสำหรับแจ้งเตือนชำระเงินแบบรันบน CPU ล้วน (ไม่ใช้ GPU ไม่ใช้ API key ใช้ RAM ~2.2 GB) รองรับ FastAPI WebSocket, CLI และ Docker ใช้ Silero v4 VAD, Paxa PoopeyASR 50M INT8 (32–40 ms สำหรับคลิปสั้น) และแคชเสียงใน RAM เพื่อให้การยืนยันตามสคริปต์ใช้ 0 ms LLM/TTS ส่วนคำตอบนอกสคริปต์จะเรียก Typhoon 2 1B Q4_K_M ผ่าน llama.cpp (cache_prompt) คู่กับ MakHam / Paradee 1.1 ONNX TTS และ FastThaiG2P (ค่ามัธยฐาน LLM ถึงเสียงแรก 623 ms บน Paradee 4t) พร้อม unit test 33 รายการ",
  "exp.pluop.seoplu":
    "สร้างเครื่องมือตรวจสอบเชิงเทคนิค รันการตรวจ SEO, AEO และ GEO กว่า 80+ รายการ ออกรายงาน PDF ไทย/อังกฤษ พร้อม REST API, MCP server และป้องกัน SSRF แบบ IPv4/IPv6 ลดเวลาตรวจเว็บจาก 3 ชั่วโมงเหลือ <5 นาที บน 15+ เว็บไซต์ลูกค้า",
  "exp.pluop.pos.video": "ทดสอบ 65 cm · 720p · 15–25 FPS",
  "exp.pluop.pos.video2": "ติดตามสินค้านอกพื้นหลังดำในกรอบ ROI (นับชิ้น & ID)",
  "exp.pluop.pos.flow": "เทียบจำนวนสินค้าจากกล้องกับยอดสแกน POS",
  "exp.pluop.pos.roi": "พื้นที่ ROI หน้าเคาน์เตอร์และ mask แยกสินค้า",
  "exp.pluop.pos.nms": "กรอง bounding box ด้วย NMS ร่วมกับ mask",
  "exp.pluop.seoplu.pdf": "เปิดตัวอย่างรายงาน PDF",
  "exp.pluop.seoplu.flow": "โฟลว์ Client, SeoPlu และบริการภายนอก",
  "exp.pluop.seoplu.ui": "หน้าแดชบอร์ดคะแนนตรวจเว็บ 6 หมวด",
  "exp.pluop.callsiam.repo": "โค้ดบน GitHub",
  "exp.pluop.callsiam.arch": "ไปป์ไลน์เสียงไทยบน CPU ล้วน (~2.2 GB RAM, 0 ms notice) และ fallback ด้วย llama.cpp",

  "exp.ofm.delivery":
    "ส่งมอบฟีเจอร์ระดับโปรดักชันพร้อม unit tests, SonarQube quality gates และ CI/CD pipelines ครบ Dev, SIT, UAT และ Prod",
  "exp.ofm.nexcrm":
    "ร่วมสร้างแพลตฟอร์มดูแลลูกค้าหลายช่องทางบน ofm.co.th โดยมี AI agents ดูแลบทสนทนา LINE, Facebook, e-Procurement และ LiveChat ให้ทีม telesales โฟกัสกับการปิดการขาย",
  "exp.ofm.nexchat":
    "ร่วมสร้างผู้ช่วย AI ช่วยพนักงานซัพพอร์ตตอบคำถามสินค้า พร้อม document ingestion, chunking, response guardrails, MCP server สำหรับค้นหาแบบ semantic และ hybrid, SQL agents และ ETL/ELT pipelines ทดลองใช้งานจริงกับแค็ตตาล็อก 1,000+ SKU ด้วยเวลาดึงข้อมูล <3 วินาที",
  "exp.ofm.nexcrm.queue": "สถาปัตยกรรม Agent Skill & Queue",
  "exp.ofm.nexcrm.handoff": "โฟลว์ Customer / AI / Agent",
  "exp.ofm.nexchat.arch": "Dify RAG, FastAPI MCP, n8n และ OFM Product API",
  "exp.ofm.nexchat.sql": "WrenAI SQL Agent และ FastAPI MCP Server",

  "exp.rv.hw":
    "ติดตามสายการผลิต SMT และตรวจสอบ AOI บริเวณขาอุปกรณ์และจุดบัดกรีบน PCB รวมถึงบำรุงรักษา UAV ตรวจเช็กมอเตอร์และระบบสายไฟ",
  "exp.rv.ocr":
    "สร้างเว็บแอปบน Raspberry Pi 4 ด้วย Python, OpenCV, PyTesseract, BERT และ NER เพื่อดึงข้อมูลใบแจ้งหนี้สำหรับงานบัญชี ลดเวลาคีย์ข้อมูลด้วยมือลง 60%",
  "exp.rv.uav": "โรงซ่อมบำรุง UAV (Sky Scout & Pathum)",
  "exp.rv.smt": "สายการผลิต SMT ประกอบแผ่น PCB",
  "exp.rv.aoi": "ตรวจจุดบัดกรีด้วยเครื่อง Mirtec MV-3L",
  "exp.rv.ocr.1": "แอปมือถือและเว็บ OCR (RVCheck)",
  "exp.rv.ocr.2": "เลือกภาษา, ฐานข้อมูล, IP และถ่ายภาพ",
  "exp.rv.ocr.3": "ผล OCR ภาษาไทยและข้อมูลใบแจ้งหนี้",
  "exp.rv.ocr.4": "อัปโหลดและตารางตรวจสอบเอกสาร",
  "exp.rv.ocr.5": "เทียบใบแจ้งหนี้กับฟิลด์บัญชีที่ดึงได้",
  "exp.rv.ocr.6": "ส่งออกเป็นไฟล์ Excel พร้อมใช้",

  "edu.degree":
    "ครุศาสตร์อุตสาหกรรมบัณฑิต สาขาวิศวกรรมไฟฟ้า วิชาเอกวิศวกรรมคอมพิวเตอร์",

  "act.smo": "ประสานงานกิจกรรมมหาวิทยาลัยและการดำเนินงานประจำวันร่วมกับทีมสโมสรนักศึกษา",
  "act.robotics":
    "กำลังสอนวิชา Robotics, AI และพื้นฐาน Python, C ระดับมัธยมปลาย 11 ห้อง (ห้องละประมาณ 40 คน รวมราว 440 คน) รวม 2 ภาคเรียน",
  "act.gradex":
    "สร้าง Chrome extension (MV3) ช่วยตรวจงาน Google Classroom (.ipynb, PDF, รูปภาพ) ด้วย Gemini, Ollama และ MCP ลด token และ latency ด้วย compact prompts และ ID aliasing พร้อมรักษาความปลอดภัยข้อมูล",
  "act.classroom.photo": "สอนพื้นฐาน Python ด้วย Google Colab",
  "act.gradex.video": "ตัวอย่างการตรวจงานอัตโนมัติ (เบลอชื่อนักเรียนแล้ว)",

  "pub.dataset":
    "สร้างชุดข้อมูลภาพ CCTV กว่า 15,000+ เฟรมสำหรับตรวจจับการสวมหมวกและผู้ซ้อนเกิน Auto-label ด้วย Grounding DINO และ MobileSAM แบ่งข้อมูลแบบ session-based เพื่อป้องกัน data leakage ได้ 90.85% mAP@50, precision 94.98% และความเร็ว 167.9 FPS (INT8 เร็วขึ้น 1.59× เทียบ FP16 ผ่าน TensorRT และ OpenVINO)",
  "pub.group.conference": "ภาพงานประชุม (4)",
  "pub.group.benchmarks": "ผลทดสอบและตาราง (4)",
  "pub.group.figures": "ภาพจากเปเปอร์ (5)",
  "pub.conf.stage": "อ่าวฮาลอง ประเทศเวียดนาม",
  "pub.conf.board": "เปเปอร์ #244 · 15 พ.ย. 2026",
  "pub.conf.talk": "นำเสนอวิธีวิจัย · Session-based split",
  "pub.conf.qa": "อ่าวฮาลอง ประเทศเวียดนาม",
  "pub.bench.quant": "TensorRT INT8 167.9 FPS (3.6× เทียบ FP32 · +58.7% เทียบ FP16)",
  "pub.bench.models": "เทียบ YOLOv8M, YOLOv11M กับ YOLO26M บนชุดทดสอบ",
  "pub.bench.perclass": "แยกคลาส Helmet off / on / overall (IoU = 0.50)",
  "pub.bench.coco": "เทียบสเกลและจำนวนพารามิเตอร์ YOLOv8 กับ YOLO26",
  "pub.fig.pipeline": "RTSP 1080p, TensorRT/OpenVINO, ByteTrack และ 5-frame fusion",
  "pub.fig.prep": "2 ช่วงเวลา, Grounding DINO, MobileSAM, HITL และแบ่งชุด 80/10/10",
  "pub.fig.training": "Loss, precision, recall และ mAP ตลอด 250 epochs",
  "pub.fig.confusion": "YOLO26m ชุดทดสอบ (conf = 0.25, IoU = 0.50)",
  "pub.fig.detections": "ผลตรวจจับผู้ซ้อนหลายคนบนภาพ CCTV",

  "skills.languages": "ไทย: ภาษาแม่, อังกฤษ: ใช้ทำงานระดับมืออาชีพ",
};
