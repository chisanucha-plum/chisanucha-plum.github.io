/**
 * Single source of truth for Chisanucha Plumejai's portfolio.
 */
window.PORTFOLIO_DATA = {
  meta: {
    name: "Chisanucha Plumejai",
    nameTh: "ชิษณุชา ปลื้มใจ",
    defaultLang: "en",
    email: "chisanucha.plum@gmail.com",
    phoneDisplay: "(+66) 80-325-1312",
    phoneHref: "+66803251312",
    github: "https://github.com/chisanucha-plum",
    linkedin: "https://www.linkedin.com/in/chisanuchaplumejai/",
    portraitPath: "assets/profile.jpg",
  },

  ui: {
    en: {
      skipToContent: "Skip to content",
      langLabel: "Language",
      sectionPublication: "Publication",
      sectionExperience: "Experience",
      sectionEducation: "Education",
      sectionActivities: "Activities",
      sectionSkills: "Technical Skills",
      sectionCertifications: "Certifications",
      sectionWriting: "Writing",
      sectionContact: "Contact",
      datasetLabel: "Dataset",
      firstAuthorLabel: "First Author",
      gpaxLabel: "GPAX",
      footerNote: "Bangkok, Thailand",
      portraitAlt: "Portrait of Chisanucha Plumejai",
      modalClose: "Close preview",
      zoomHint: "Click to expand",
      prevSlide: "Previous photo",
      nextSlide: "Next photo",
    },
    th: {
      skipToContent: "ข้ามไปยังเนื้อหาหลัก",
      langLabel: "ภาษา",
      sectionPublication: "ผลงานวิจัย",
      sectionExperience: "ประสบการณ์",
      sectionEducation: "การศึกษา",
      sectionActivities: "กิจกรรม",
      sectionSkills: "ทักษะทางเทคนิค",
      sectionCertifications: "ใบรับรอง",
      sectionWriting: "บทความ",
      sectionContact: "ติดต่อ",
      datasetLabel: "ชุดข้อมูล",
      firstAuthorLabel: "ผู้แต่งหลัก",
      gpaxLabel: "GPAX",
      footerNote: "กรุงเทพฯ, ประเทศไทย",
      portraitAlt: "รูปโปรไฟล์ของ ชิษณุชา ปลื้มใจ",
      modalClose: "ปิดภาพ",
      zoomHint: "กดเพื่อขยาย",
      prevSlide: "ภาพก่อนหน้า",
      nextSlide: "ภาพถัดไป",
    },
  },

  hero: {
    en: "I build and deploy AI to production, tuning LLM agents and edge vision models for lower latency and cost. I enjoy learning new tech and putting it straight to work, with experience in SMT/AOI assembly and first author at ICARCV 2026.",
    th: "พัฒนาระบบ AI ใช้งานจริงบน production ทั้ง LLM agents และโมเดล edge vision เน้นลด latency และ cost ชอบเรียนรู้ tech ใหม่ๆ แล้วเอามาลองใช้กับงานจริง มีประสบการณ์สายการผลิต SMT/AOI และเป็น first author งาน ICARCV 2026",
  },

  experience: [
    {
      org: "Pluop",
      url: "https://www.pluop.com/",
      logos: [{ src: "assets/logos/pluop.png", alt: "Pluop logo", url: "https://www.pluop.com/" }],
      role: "AI Developer Freelance",
      period: "OCT 2025 – NOV 2026",
      items: {
        en: [
          {
            label: "Roddi",
            text: "Building an OBD-II fault code app, with Bluetooth Classic link to ELM327 readers, rating 9,533+ DTC codes by risk.",
          },
          {
            label: "POS PoC",
            text: "Built a prototype matching physical items against POS sales using SAM2 and YOLO-seg, handling varied shapes across different SKUs to cut down manual checkout checks.",
            stack: "SAM2",
          },
          {
            label: "Callsiam",
            text: "Built a Thai customer-support voice agent that tracks caller emotion and sentiment in real time, designed to flag urgent calls early.",
            stack: "Python · asyncio · RMS\u00a0VAD · Gemini\u00a03.8\u00a0Live · Gemini\u00a0Decision\u00a01",
          },
          {
            label: "SeoPlu",
            text: "Built a technical audit tool running 80+ SEO, AEO, and GEO checks with Thai/English PDF reports, REST API, MCP server, and IPv4/IPv6 SSRF protection.",
          },
        ],
        th: [
          {
            label: "Roddi",
            text: "กำลังพัฒนาแอปอ่านรหัสข้อผิดพลาด OBD-II เชื่อมต่อเครื่องอ่าน ELM327 ผ่าน Bluetooth Classic จัดระดับความเสี่ยงรหัส DTC กว่า 9,533+ รหัส",
          },
          {
            label: "POS PoC",
            text: "สร้างต้นแบบจับคู่สินค้าจริงกับรายการขาย POS ด้วย SAM2 และ YOLO-seg รองรับความท้าทายจากรูปทรงสินค้าแต่ละ SKU ที่ไม่เหมือนกัน เพื่อลดการตรวจสอบหน้าเคาน์เตอร์ด้วยมือ",
            stack: "SAM2",
          },
          {
            label: "Callsiam",
            text: "สร้าง voice agent ภาษาไทยสำหรับบริการลูกค้า ติดตามอารมณ์และความรู้สึกผู้โทรแบบเรียลไทม์ เพื่อแจ้งเตือนสายด่วนได้เร็วขึ้น",
            stack: "Python · asyncio · RMS\u00a0VAD · Gemini\u00a03.8\u00a0Live · Gemini\u00a0Decision\u00a01",
          },
          {
            label: "SeoPlu",
            text: "สร้างเครื่องมือตรวจสอบเชิงเทคนิค รันการตรวจ SEO, AEO และ GEO กว่า 80+ รายการ ออกรายงาน PDF ไทย/อังกฤษ พร้อม REST API, MCP server และป้องกัน SSRF แบบ IPv4/IPv6",
          },
        ],
      },
      media: [
        {
          for: "POS PoC",
          id: "pos-poc",
          stage: "diagram",
          slides: [
            {
              title: "POS PoC · Demo Video",
              src: "assets/media/pluop/pos-demo.mp4",
              video: true,
              caption: { en: "65 cm · 720p · 15–25 FPS test case", th: "ทดสอบ 65 cm · 720p · 15–25 FPS" },
            },
            {
              title: "POS PoC · Solutions Flow",
              src: "assets/media/pluop/pos-flow.png",
              caption: { en: "Camera vs POS scan count compare & verify", th: "เทียบจำนวนสินค้าจากกล้องกับยอดสแกน POS" },
            },
          ],
        },
        {
          for: "SeoPlu",
          title: "SeoPlu",
          src: "assets/media/pluop/seoplu-ui.png",
          cover: true,
          link: {
            href: "assets/media/pluop/seoplu-audit-sample.pdf",
            label: { en: "Sample PDF ↗", th: "ตัวอย่าง PDF ↗" },
          },
        },
        {
          for: "Callsiam",
          title: "Callsiam · Architecture",
          src: "assets/media/pluop/callsiam-arch.png",
          caption: {
            en: "Gemini 3.8 Live WebSocket stream & async emotion scoring",
            th: "สตรีม Gemini 3.8 Live ผ่าน WebSocket และวิเคราะห์อารมณ์แบบ async",
          },
        },
      ],
    },
    {
      org: "OfficeMate Central Retail",
      url: "https://www.ofm.co.th/",
      logos: [
        { src: "assets/logos/officemate.png", alt: "OfficeMate logo", url: "https://www.ofm.co.th/" },
        { src: "assets/logos/central-retail.svg", alt: "Central Retail logo", url: "https://www.centralretail.com/" },
      ],
      role: "AI Software Developer Trainee",
      period: "APR 2025 – SEP 2025",
      items: {
        en: [
          {
            label: "Delivery",
            text: "Shipped production features with unit tests, SonarQube quality gates, and CI/CD pipelines across Dev, SIT, UAT, and Prod environments.",
          },
          {
            label: "NeXCRM",
            text: "Co-built an omnichannel customer platform on ofm.co.th, with AI agents handling LINE, Facebook, e-Procurement and LiveChat conversations, so telesales reps focus on closing sales.",
          },
          {
            label: "NeXCHAT",
            text: "Co-built an AI assistant that helps support staff answer product questions, with document ingestion, chunking, response guardrails, an MCP server for semantic and hybrid product search, SQL agents, and ETL/ELT pipelines.",
          },
        ],
        th: [
          {
            label: "Delivery",
            text: "ส่งมอบฟีเจอร์ระดับโปรดักชันพร้อม unit tests, SonarQube quality gates และ CI/CD pipelines ครบ Dev, SIT, UAT และ Prod",
          },
          {
            label: "NeXCRM",
            text: "ร่วมสร้างแพลตฟอร์มดูแลลูกค้าหลายช่องทางบน ofm.co.th โดยมี AI agents ดูแลบทสนทนา LINE, Facebook, e-Procurement และ LiveChat ให้ทีม telesales โฟกัสกับการปิดการขาย",
          },
          {
            label: "NeXCHAT",
            text: "ร่วมสร้างผู้ช่วย AI ช่วยพนักงานซัพพอร์ตตอบคำถามสินค้า พร้อม document ingestion, chunking, response guardrails, MCP server สำหรับค้นหาแบบ semantic และ hybrid, SQL agents และ ETL/ELT pipelines",
          },
        ],
      },
      media: [
        {
          for: "NeXCRM",
          id: "ofm-nexcrm",
          stage: "diagram",
          slides: [
            {
              title: "NeXCRM · Skill & Queue",
              src: "assets/media/officemate/nexcrm.jpg",
              caption: { en: "Agent Skill & Queue architecture", th: "สถาปัตยกรรม Agent Skill & Queue" },
            },
            {
              title: "NeXCRM · Handoff Flow",
              src: "assets/media/officemate/nexchat.jpg",
              caption: { en: "Customer / AI / Agent handoff flow", th: "โฟลว์ Customer / AI / Agent" },
            },
          ],
        },
        {
          for: "NeXCHAT",
          id: "ofm-nexchat",
          stage: "diagram",
          slides: [
            {
              title: "NeXCHAT · Architecture",
              src: "assets/media/officemate/ofm-arch.png",
              caption: { en: "Dify RAG, FastAPI MCP, n8n & OFM Product API", th: "Dify RAG, FastAPI MCP, n8n และ OFM Product API" },
            },
            {
              title: "NeXCHAT · SQL Agents (MCP)",
              src: "assets/media/officemate/ofm-sql-mcp.png",
              caption: { en: "WrenAI SQL Agent & FastAPI MCP Server", th: "WrenAI SQL Agent และ FastAPI MCP Server" },
            },
          ],
        },
      ],
    },
    {
      org: "RV Connex Co., Ltd.",
      url: "https://www.rvconnex.com/",
      logos: [{ src: "assets/logos/rvconnex.png", alt: "RV Connex logo", url: "https://www.rvconnex.com/" }],
      role: "Robotics & Intelligent Systems Trainee",
      period: "JUN 2024 – AUG 2024",
      items: {
        en: [
          {
            label: "SMT/AOI & UAV",
            text: "Monitored SMT lines and ran AOI checks on component lead connections and PCB solder joints. Maintained UAVs, checking motors and wiring.",
          },
          {
            label: "OCR Web App",
            text: "Built a Raspberry Pi 4 web app with Python, OpenCV, PyTesseract, BERT, and NER to pull invoice data for accounting.",
            stack: "Raspberry Pi 4 · Python · OpenCV · PyTesseract · BERT · NER",
          },
        ],
        th: [
          {
            label: "SMT/AOI & UAV",
            text: "ติดตามสายการผลิต SMT และตรวจสอบ AOI บริเวณขาอุปกรณ์และจุดบัดกรีบน PCB รวมถึงบำรุงรักษา UAV ตรวจเช็กมอเตอร์และระบบสายไฟ",
          },
          {
            label: "OCR Web App",
            text: "สร้างเว็บแอปบน Raspberry Pi 4 ด้วย Python, OpenCV, PyTesseract, BERT และ NER เพื่อดึงข้อมูลใบแจ้งหนี้สำหรับงานบัญชี",
            stack: "Raspberry Pi 4 · Python · OpenCV · PyTesseract · BERT · NER",
          },
        ],
      },
      media: [
        {
          for: "SMT/AOI & UAV",
          id: "rv-hw",
          stage: "diagram",
          slides: [
            {
              cover: true,
              pos: "center 72%",
              title: "UAV Maintenance",
              src: "assets/media/rvconnex/rv-uav.jpg",
              caption: { en: "Sky Scout & Pathum UAS hangar", th: "โรงซ่อมบำรุง UAV (Sky Scout & Pathum)" },
            },
            {
              title: "SMT Line",
              src: "assets/media/rvconnex/rv-smt.jpg",
              caption: { en: "Surface Mount Technology PCB assembly", th: "สายการผลิต SMT ประกอบแผ่น PCB" },
            },
            {
              title: "AOI Inspection",
              src: "assets/media/rvconnex/rv-aoi.jpg",
              caption: { en: "Mirtec MV-3L solder-joint inspection", th: "ตรวจจุดบัดกรีด้วยเครื่อง Mirtec MV-3L" },
            },
          ],
        },
        {
          for: "OCR Web App",
          id: "ocr-pi",
          stage: "diagram",
          slides: [
            {
              title: "OCR App · Overview",
              src: "assets/media/rvconnex/ocr-1.jpg",
              caption: { en: "Mobile & Web OCR (RVCheck)", th: "แอปมือถือและเว็บ OCR (RVCheck)" },
            },
            {
              title: "Mobile App · Controls",
              src: "assets/media/rvconnex/ocr-2.jpg",
              caption: { en: "Language, DB, IP & camera capture", th: "เลือกภาษา, ฐานข้อมูล, IP และถ่ายภาพ" },
            },
            {
              title: "Mobile App · Results",
              src: "assets/media/rvconnex/ocr-3.jpg",
              caption: { en: "Thai OCR & extracted invoice fields", th: "ผล OCR ภาษาไทยและข้อมูลใบแจ้งหนี้" },
            },
            {
              title: "Web App · Upload Queue",
              src: "assets/media/rvconnex/ocr-4.jpg",
              caption: { en: "Upload & document status table", th: "อัปโหลดและตารางตรวจสอบเอกสาร" },
            },
            {
              title: "Web App · Tax Invoice Review",
              src: "assets/media/rvconnex/ocr-5.jpg",
              caption: { en: "Side-by-side extracted accounting fields", th: "เทียบใบแจ้งหนี้กับฟิลด์บัญชีที่ดึงได้" },
            },
            {
              title: "Web App · Excel Export",
              src: "assets/media/rvconnex/ocr-6.jpg",
              caption: { en: "Structured spreadsheet output", th: "ส่งออกเป็นไฟล์ Excel พร้อมใช้" },
            },
          ],
        },
      ],
    },
  ],

  education: {
    school: "King Mongkut's University of Technology Thonburi (KMUTT)",
    logo: "assets/logos/kmutt-ci.svg",
    logoAlt: "KMUTT logo",
    degree: {
      en: "Bachelor of Industrial Education and Technology in Electrical Engineering, Major in Computer Engineering",
      th: "ครุศาสตร์อุตสาหกรรมบัณฑิต สาขาวิศวกรรมไฟฟ้า วิชาเอกวิศวกรรมคอมพิวเตอร์",
    },
    period: "AUG 2022 – FEB 2027",
    gpax: "3.48",
  },

  activities: [
    {
      name: "SMO Student Organization",
      detail: {
        en: "Coordinated campus events and daily operations with student organization teams.",
        th: "ประสานงานกิจกรรมมหาวิทยาลัยและการดำเนินงานประจำวันร่วมกับทีมสโมสรนักศึกษา",
      },
    },
    {
      name: "Robotics & AI Classroom 2026",
      detail: {
        en: "Teaching Robotics, AI, Python, and C basics to 11 high school classes (~40 students each, ~440 total) over two terms.",
        th: "กำลังสอนวิชา Robotics, AI และพื้นฐาน Python, C ระดับมัธยมปลาย 11 ห้อง (ห้องละประมาณ 40 คน รวมราว 440 คน) รวม 2 ภาคเรียน",
      },
    },
  ],

  publication: {
    logos: [
      { src: "assets/logos/icarcv-2026.png", alt: "ICARCV 2026 logo", dark: true },
      { src: "assets/logos/ieee.svg", alt: "IEEE logo" },
    ],
    venue: "19th International Conference on Control, Automation, Robotics and Vision",
    location: "Ha Long Bay, Vietnam",
    date: "NOV 2026",
    title:
      "Helmet-Wearing Detection in Educational Institutions: A Real-Time Approach Using YOLO26 and OpenCV.",
    dataset: {
      en: "Built a 15K+ frame CCTV dataset for helmet and rider-overload detection, auto-labeled with Grounding DINO and MobileSAM, with session-based splits to prevent data leakage.",
      th: "สร้างชุดข้อมูลภาพ CCTV กว่า 15,000 เฟรมสำหรับตรวจจับการสวมหมวกและผู้ซ้อนเกิน Auto-label ด้วย Grounding DINO และ MobileSAM แบ่งข้อมูลแบบ session-based เพื่อป้องกัน data leakage",
    },
    mediaGroups: [
      {
        id: "conference",
        label: { en: "Conference (4)", th: "ภาพงานประชุม (4)" },
        items: [
          {
            cover: true,
            pos: "center 68%",
            title: "ICARCV 2026 · Main Hall",
            src: "assets/media/publication/icarcv-stage.jpg",
            caption: { en: "Ha Long Bay, Vietnam", th: "อ่าวฮาลอง ประเทศเวียดนาม" },
          },
          {
            cover: true,
            title: "ICARCV 2026 · Room C",
            src: "assets/media/publication/icarcv-board.jpg",
            caption: { en: "Paper #244 · Sunday 15 Nov 2026", th: "เปเปอร์ #244 · 15 พ.ย. 2026" },
          },
          {
            cover: true,
            title: "Presentation",
            src: "assets/media/publication/icarcv-talk.jpg",
            caption: { en: "Methodology · Session-based split", th: "นำเสนอวิธีวิจัย · Session-based split" },
          },
          {
            cover: true,
            title: "Q&A Session",
            src: "assets/media/publication/icarcv-qa.jpg",
            caption: { en: "Ha Long Bay, Vietnam", th: "อ่าวฮาลอง ประเทศเวียดนาม" },
          },
        ],
      },
      {
        id: "benchmarks",
        label: { en: "Benchmarks (4)", th: "ผลทดสอบและตาราง (4)" },
        items: [
          {
            title: "Table 4 · Quantization Benchmark",
            src: "assets/media/publication/table-quantization.png",
            caption: { en: "TensorRT INT8 167.9 FPS (3.6× vs FP32 · +58.7% vs FP16)", th: "TensorRT INT8 167.9 FPS (3.6× เทียบ FP32 · +58.7% เทียบ FP16)" },
          },
          {
            title: "Table 2 · Model Comparison",
            src: "assets/media/publication/table-models.png",
            caption: { en: "YOLOv8M, YOLOv11M vs YOLO26M on test set", th: "เทียบ YOLOv8M, YOLOv11M กับ YOLO26M บนชุดทดสอบ" },
          },
          {
            title: "Table 3 · Per-Class Metrics",
            src: "assets/media/publication/table-perclass.png",
            caption: { en: "Helmet off / on / overall (IoU = 0.50)", th: "แยกคลาส Helmet off / on / overall (IoU = 0.50)" },
          },
          {
            title: "Table 1 · COCO Reference [8]",
            src: "assets/media/publication/table-coco.png",
            caption: { en: "YOLOv8 vs YOLO26 scales & parameter count", th: "เทียบสเกลและจำนวนพารามิเตอร์ YOLOv8 กับ YOLO26" },
          },
        ],
      },
      {
        id: "figures",
        label: { en: "Paper Figures (5)", th: "ภาพจากเปเปอร์ (5)" },
        items: [
          {
            title: "Fig. 1 · System Pipeline",
            src: "assets/media/publication/icarcv-pipeline.jpg",
            caption: { en: "RTSP 1080p, TensorRT/OpenVINO, ByteTrack & 5-frame fusion", th: "RTSP 1080p, TensorRT/OpenVINO, ByteTrack และ 5-frame fusion" },
          },
          {
            title: "Fig. 2 · Data Preparation",
            src: "assets/media/publication/paper-data-prep.jpg",
            caption: { en: "2 sessions, Grounding DINO, MobileSAM, HITL & 80/10/10 split", th: "2 ช่วงเวลา, Grounding DINO, MobileSAM, HITL และแบ่งชุด 80/10/10" },
          },
          {
            title: "Figs. 3–4 · Training Curves",
            src: "assets/media/publication/paper-training.jpg",
            caption: { en: "Loss, precision, recall & mAP over 250 epochs", th: "Loss, precision, recall และ mAP ตลอด 250 epochs" },
          },
          {
            title: "Fig. 5 · Confusion Matrix",
            src: "assets/media/publication/paper-confusion.jpg",
            caption: { en: "YOLO26m test set (conf = 0.25, IoU = 0.50)", th: "YOLO26m ชุดทดสอบ (conf = 0.25, IoU = 0.50)" },
          },
          {
            title: "Fig. 6 · Test-Set Detections",
            src: "assets/media/publication/paper-detections.jpg",
            caption: { en: "Multi-rider helmet & overload CCTV results", th: "ผลตรวจจับผู้ซ้อนหลายคนบนภาพ CCTV" },
          },
        ],
      },
    ],
  },

  skills: [
    {
      label: "Programming",
      text: "Python, C, C++, SQL, JavaScript, Go, Java, Dart",
    },
    {
      label: "AI / ML & Vision",
      text: "PyTorch, OpenCV, SAM, ONNX, TensorRT, OpenVINO, MLflow, LangChain, Dify",
    },
    {
      label: "Hardware",
      text: "Raspberry Pi, SMT/AOI, UAV, AutoCAD, SolidWorks",
    },
    {
      label: "Data & Infrastructure",
      text: "PostgreSQL, Supabase, Kafka, Redis, Kubernetes, Docker, GitLab CI/CD, Cloudflare, AWS S3",
    },
  ],

  certifications: [
    {
      name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      logo: "assets/logos/oracle.svg",
      logoClass: "logo-bare--wordmark",
      url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=A946E4F5B62F4A67969077D0E6C384BE6489B17FB7B2906665CB43CF4295835B",
    },
    {
      name: "HackerRank Software Engineer",
      logo: "assets/logos/hackerrank.png",
      logoClass: "logo-bare--sm",
      url: "https://www.hackerrank.com/certificates/cded5ab7ef98",
    },
  ],

  posts: [
    {
      slug: "data-leakage-machine-learning",
      title: "Data Leakage in Machine Learning: เมื่อโมเดลแอบดูเฉลยก่อนสอบ",
      date: "2026-08-23",
      readingTime: "10 min",
    },
    {
      slug: "class-imbalance-image-classification",
      title: "Handling Class Imbalance in Image Classification: การจัดการข้อมูลภาพที่ไม่สมดุล",
      date: "2026-01-23",
      readingTime: "13 min",
    },
    {
      slug: "supervised-vs-unsupervised-learning",
      title: "Supervised vs Unsupervised Learning: คืออะไร",
      date: "2024-08-19",
      readingTime: "10 min",
    },
    {
      slug: "underfitting-overfitting",
      title: "Underfitting vs Overfitting: เข้าใจปัญหาพื้นฐานของ Machine Learning",
      date: "2024-08-13",
      readingTime: "14 min",
    },
  ],
};
