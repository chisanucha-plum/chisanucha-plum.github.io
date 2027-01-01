(window.I18N = window.I18N || {}).en = {
  "meta.title": "Chisanucha Plumejai",

  "ui.skipToContent": "Skip to content",
  "ui.langLabel": "Language",
  "ui.sectionAbout": "About",
  "ui.sectionPublication": "Publication",
  "ui.sectionExperience": "Experience",
  "ui.sectionEducation": "Education",
  "ui.sectionActivities": "Activities",
  "ui.sectionSkills": "Technical Skills",
  "ui.navSkillsShort": "Skills",
  "ui.agentSkillsLink": "Agent Skills",
  "ui.sectionCertifications": "Certifications",
  "ui.sectionWriting": "Writing",
  "ui.sectionContact": "Contact",
  "ui.toggleNameHint": "Click to toggle English / Thai name",
  "ui.emailLabel": "Email",
  "ui.phoneLabel": "Phone",
  "ui.datasetLabel": "Dataset",
  "ui.firstAuthorLabel": "First Author",
  "ui.gpaxLabel": "GPAX",
  "ui.portraitAlt": "Portrait of Chisanucha Plumejai",
  "ui.modalClose": "Close preview",
  "ui.zoomHint": "Click to expand",
  "ui.prevSlide": "Previous photo",
  "ui.nextSlide": "Next photo",
  "ui.slideControls": "Slide controls",

  "hero.summary": "1 IEEE paper · 3 roles · 2 certs",
  "about.bio":
    "I am Chisanucha Plumejai ([[arm]]), a Computer Engineering student at [[kmutt]] and Author at [[ieee]]. Most recently, I worked as a freelance AI developer at [[pluop]], building CPU-only voice AI, POS vision prototypes, and SEO/GEO audit tools. Previously, I shipped production B2B and B2C retail AI at [[ofm]], part of [[crc]], covering omnichannel LLM agents, RAG product search, and SQL agents with unit tests and CI/CD across Dev, SIT, UAT, and Prod. Earlier, I built a Raspberry Pi OCR app and worked on SMT/AOI and UAV systems at [[rv]].",
  "about.strandsTitle": "Selected focus areas",
  "about.strand.vision": "Computer Vision",
  "about.strand.retail": "Retail LLM Agents",
  "about.strand.voice": "Voice & Audit AI",
  "about.strand.edge": "Edge OCR & Hardware",

  "exp.pluop.roddi":
    "Building an OBD-II fault code app, with Bluetooth Classic link to ELM327 readers, rating 9,533+ DTC codes by risk.",
  "exp.pluop.pos":
    "Built a prototype matching physical items against POS sales using SAM2 and YOLO-seg at ~90% accuracy, handling varied shapes across different SKUs to cut down manual checkout checks.",
  "exp.pluop.callsiam":
    "Built a local, CPU-only Thai payment-reminder voice agent (no GPU, no API keys, ~2.2 GB RAM) with FastAPI WebSocket, CLI, and Docker modes. Uses Silero v4 VAD, Paxa PoopeyASR 50M INT8 (32–40 ms short clips), and RAM-cached prompts for 0 ms LLM/TTS on scripted confirmations. Off-script replies fall back to Typhoon 2 1B Q4_K_M via llama.cpp (cache_prompt) and MakHam / Paradee 1.1 ONNX TTS with FastThaiG2P (623 ms median LLM-to-first-audio on Paradee 4t), covered by 33 unit tests.",
  "exp.pluop.seoplu":
    "Built a technical audit tool running 80+ SEO, AEO, and GEO checks with Thai/English PDF reports, REST API, MCP server, and IPv4/IPv6 SSRF protection, cutting manual audit time from 3 hrs to <5 min across 15+ client sites.",
  "exp.pluop.pos.video": "65 cm · 720p · 15–25 FPS test case",
  "exp.pluop.pos.video2": "ROI-masked checkout tracking (Count & ID)",
  "exp.pluop.pos.flow": "Camera vs POS scan count compare & verify",
  "exp.pluop.pos.roi": "Checkout ROI polygon & item segmentation masks",
  "exp.pluop.pos.nms": "NMS box filtering combined with segmentation mask",
  "exp.pluop.seoplu.pdf": "Open sample PDF report",
  "exp.pluop.seoplu.flow": "Client, SeoPlu & external services flow",
  "exp.pluop.seoplu.ui": "Audit score & 6-category dashboard UI",
  "exp.pluop.callsiam.repo": "GitHub repository",
  "exp.pluop.callsiam.arch": "CPU-only Thai voice pipeline (~2.2 GB RAM, 0 ms notice) & llama.cpp fallback",

  "exp.ofm.delivery":
    "Shipped production features with unit tests, SonarQube quality gates, and CI/CD pipelines across Dev, SIT, UAT, and Prod environments.",
  "exp.ofm.nexcrm":
    "Co-built an omnichannel customer platform on ofm.co.th, with AI agents handling LINE, Facebook, e-Procurement and LiveChat conversations, so telesales reps focus on closing sales.",
  "exp.ofm.nexchat":
    "Co-built an AI assistant that helps support staff answer product questions, with document ingestion, chunking, response guardrails, an MCP server for semantic and hybrid product search, SQL agents, and ETL/ELT pipelines, launched on a 1,000+ SKU pilot catalog with <3s retrieval.",
  "exp.ofm.nexcrm.queue": "Agent Skill & Queue architecture",
  "exp.ofm.nexcrm.handoff": "Customer / AI / Agent handoff flow",
  "exp.ofm.nexchat.arch": "Dify RAG, FastAPI MCP, n8n & OFM Product API",
  "exp.ofm.nexchat.sql": "WrenAI SQL Agent & FastAPI MCP Server",

  "exp.rv.hw":
    "Monitored SMT lines and ran AOI checks on component lead connections and PCB solder joints. Maintained UAVs, checking motors and wiring.",
  "exp.rv.ocr":
    "Built a Raspberry Pi 4 web app with Python, OpenCV, PyTesseract, BERT, and NER to pull invoice data for accounting, reducing manual data entry time by 60%.",
  "exp.rv.uav": "Sky Scout & Pathum UAS hangar",
  "exp.rv.smt": "Surface Mount Technology PCB assembly",
  "exp.rv.aoi": "Mirtec MV-3L solder-joint inspection",
  "exp.rv.ocr.1": "Mobile & Web OCR (RVCheck)",
  "exp.rv.ocr.2": "Language, DB, IP & camera capture",
  "exp.rv.ocr.3": "Thai OCR & extracted invoice fields",
  "exp.rv.ocr.4": "Upload & document status table",
  "exp.rv.ocr.5": "Side-by-side extracted accounting fields",
  "exp.rv.ocr.6": "Structured spreadsheet output",

  "edu.degree":
    "Bachelor of Industrial Education and Technology in Electrical Engineering, Major in Computer Engineering",

  "act.smo": "Coordinated campus events and daily operations with student organization teams.",
  "act.robotics":
    "Teaching Robotics, AI, Python, and C basics to 11 high school classes (~40 students each, ~440 total) over two terms.",
  "act.gradex":
    "Built a Chrome extension (MV3) that auto-grades Google Classroom work (.ipynb, PDFs, images) via Gemini, Ollama, and MCP, cutting token usage and latency with compact prompts and ID aliasing while protecting data security.",
  "act.classroom.photo": "Teaching Python fundamentals with Google Colab",
  "act.gradex.video": "Auto-grading demo (student names blurred)",

  "pub.dataset":
    "Built a 15,000+ frame CCTV dataset for helmet and rider-overload detection, auto-labeled with Grounding DINO and MobileSAM using session-based splits to prevent data leakage. Achieved 90.85% mAP@50, 94.98% precision, and 167.9 FPS (1.59× INT8 speedup over FP16 via TensorRT and OpenVINO quantization).",
  "pub.group.conference": "Conference (4)",
  "pub.group.benchmarks": "Benchmarks (4)",
  "pub.group.figures": "Paper Figures (5)",
  "pub.conf.stage": "Ha Long Bay, Vietnam",
  "pub.conf.board": "Paper #244 · Sunday 15 Nov 2026",
  "pub.conf.talk": "Methodology · Session-based split",
  "pub.conf.qa": "Ha Long Bay, Vietnam",
  "pub.bench.quant": "TensorRT INT8 167.9 FPS (3.6× vs FP32 · +58.7% vs FP16)",
  "pub.bench.models": "YOLOv8M, YOLOv11M vs YOLO26M on test set",
  "pub.bench.perclass": "Helmet off / on / overall (IoU = 0.50)",
  "pub.bench.coco": "YOLOv8 vs YOLO26 scales & parameter count",
  "pub.fig.pipeline": "RTSP 1080p, TensorRT/OpenVINO, ByteTrack & 5-frame fusion",
  "pub.fig.prep": "2 sessions, Grounding DINO, MobileSAM, HITL & 80/10/10 split",
  "pub.fig.training": "Loss, precision, recall & mAP over 250 epochs",
  "pub.fig.confusion": "YOLO26m test set (conf = 0.25, IoU = 0.50)",
  "pub.fig.detections": "Multi-rider helmet & overload CCTV results",

  "skills.languages": "Thai: Native, English: Professional Working",
};
