(window.I18N = window.I18N || {}).en = {
  "meta.title": "Chisanucha Plumejai",

  "ui.skipToContent": "Skip to content",
  "ui.langLabel": "Language",
  "ui.sectionAbout": "About",
  "ui.sectionPublication": "Publications",
  "ui.sectionOpenSource": "Open Source",
  "ui.sectionExperience": "Experience",
  "ui.sectionEducation": "Education",
  "ui.sectionActivities": "Activities",
  "ui.sectionSkills": "Technical Skills",
  "ui.navSkillsShort": "Skills",
  "ui.agentSkillsLink": "Agent Skills",
  "ui.sectionCertifications": "Certifications",
  "ui.sectionWriting": "Writing",
  "ui.sectionContact": "Contact",
  "ui.githubRepo": "GitHub repository",
  "ui.toggleNameHint": "Click to toggle English / Thai name",
  "ui.emailLabel": "Email",
  "ui.phoneLabel": "Phone",
  "ui.datasetLabel": "Dataset",
  "ui.firstAuthorLabel": "1st Author",
  "ui.gpaxLabel": "GPAX",
  "ui.portraitAlt": "Portrait of Chisanucha Plumejai",
  "ui.modalClose": "Close preview",
  "ui.zoomHint": "Click to expand",
  "ui.prevSlide": "Previous photo",
  "ui.nextSlide": "Next photo",
  "ui.slideControls": "Slide controls",

  "hero.summary": "Software Engineer, Bangkok: 1 IEEE paper, 3 roles, 3 open-source tools",
  "about.bio":
    "I am Chisanucha Plumejai ([[arm]]), a Computer Engineering student at [[kmutt]] and Author at [[ieee]]. Most recently, I worked as a Freelance Developer at [[pluop]], shipping SeoPlu for automated SEO/AEO/GEO auditing and prototyping retail POS checkout verification with SAM2 and YOLO-seg. Previously, I built production omnichannel AI agents (NeXCRM) and enterprise RAG / SQL product search (NeXCHAT) at [[ofm]], part of [[crc]]. Earlier, I built the RVCheck Raspberry Pi 4 invoice OCR app and ran SMT/AOI PCB inspection at [[rv]]. Alongside work, I maintain open-source AI tools including Siamdocs, CallSiam, and GradeX.",
  "about.strandsTitle": "Selected focus areas",
  "about.strand.vision": "Computer Vision",
  "about.strand.retail": "Retail LLM Agents",
  "about.strand.voice": "Audit & Voice AI",
  "about.strand.edge": "Edge OCR & Tooling",

  "exp.pluop.seoplu":
    "Engineered and deployed an automated web data ingestion and SEO/AEO/GEO auditing platform running 80+ technical checks with Thai/English PDF reporting, REST API, MCP server, and IPv4/IPv6 SSRF protection, cutting manual audit time from 3 hours to under 3 minutes across 15+ client sites.",
  "exp.pluop.pos":
    "Prototyped a retail POS checkout verification pipeline combining SAM2 and YOLO-seg (~90% accuracy across varied SKU shapes) to match physical items on the counter against POS sales logs and cut down manual verification.",
  "exp.pluop.seoplu.pdf": "Open sample PDF report",
  "exp.pluop.seoplu.flow": "Client, SeoPlu & external services flow",
  "exp.pluop.seoplu.ui": "Audit score & 6-category dashboard UI",
  "exp.pluop.pos.video": "65 cm · 720p · 15–25 FPS test case",
  "exp.pluop.pos.video2": "ROI-masked checkout tracking (Count & ID)",
  "exp.pluop.pos.flow": "Camera vs POS scan count compare & verify",
  "exp.pluop.pos.roi": "Checkout ROI polygon & item segmentation masks",
  "exp.pluop.pos.nms": "NMS box filtering combined with segmentation mask",

  "exp.ofm.nexcrm":
    "Co-developed an omnichannel chat platform on ofm.co.th integrating AI agents across LINE, Facebook, e-Procurement, and LiveChat to expand concurrent telesales seat capacity and automate routine customer inquiries.",
  "exp.ofm.nexchat":
    "Built an internal RAG product assistant featuring document ingestion, chunking, response guardrails, an MCP server for category and hybrid search, SQL agents, and ETL pipelines, launching on a 1,000+ SKU pilot catalog with <3s retrieval latency.",
  "exp.ofm.delivery":
    "Shipped production features with unit tests and CI/CD pipelines across Dev, SIT, UAT, and Prod environments.",
  "exp.ofm.nexcrm.queue": "Agent Skill & Queue architecture",
  "exp.ofm.nexcrm.handoff": "Customer / AI / Agent handoff flow",
  "exp.ofm.nexchat.arch": "Dify RAG, FastAPI MCP, n8n & OFM Product API",
  "exp.ofm.nexchat.sql": "WrenAI SQL Agent & FastAPI MCP Server",

  "exp.rv.ocr":
    "Built RVCheck, a Raspberry Pi 4 invoice OCR web app using Python, OpenCV, PyTesseract, BERT, and NER to extract accounting invoice fields into structured spreadsheets, improving extraction accuracy and reducing manual data entry time by 60%.",
  "exp.rv.hw":
    "Monitored an SMT production line and operated Automated Optical Inspection (AOI) equipment to inspect PCB component leads and solder joints for quality control, alongside Sky Scout and Pathum UAV motor and wiring checks.",
  "exp.rv.uav": "Sky Scout & Pathum UAS hangar",
  "exp.rv.smt": "Surface Mount Technology PCB assembly",
  "exp.rv.aoi": "Mirtec MV-3L solder-joint inspection",
  "exp.rv.ocr.1": "Mobile & Web OCR (RVCheck)",
  "exp.rv.ocr.2": "Language, DB, IP & camera capture",
  "exp.rv.ocr.3": "Thai OCR & extracted invoice fields",
  "exp.rv.ocr.4": "Upload & document status table",
  "exp.rv.ocr.5": "Side-by-side extracted accounting fields",
  "exp.rv.ocr.6": "Structured spreadsheet output",

  "os.siamdocs.sub": "Thai handwriting OCR VLM compressed from OvisOCR3 0.85B to 0.65B",
  "os.siamdocs.desc":
    "Fine-tuned OvisOCR3 0.85B on 12,194 Thai handwritten lines (iApp), then pruned its vocabulary from 248K to 45K tokens without retraining to reach 0.65B parameters (-24.4%). Reduced validation CER from 96.75% on the base model to 8.07% with 44% exact match, zero CJK leaks, and 795 ms per line on one L4 GPU, plus a 16-layer 0.48B variant at 555 ms and 1.26 GB VRAM.",
  "os.siamdocs.arch": "Confidence-routed ONNX helpers + compressed SiamDoc VLM pipeline",
  "os.siamdocs.tradeoff": "iApp validation CER vs median latency across Thai OCR baselines",

  "os.callsiam.sub": "Lightweight CPU-only Thai outbound payment-reminder voice agent",
  "os.callsiam.desc":
    "Handles two-step outbound calls using local VAD (0.9% idle CPU), ASR (32–40 ms per 2–3 s clip, 86.6% char accuracy), and 24 kHz neural TTS (97.3% Thai intelligibility). Scripted confirmations play the overdue amount straight from RAM-cached audio in 15 ms (94x faster than baseline), while off-script questions stream from a local 1B 4-bit language model with 308 ms median first audio. Runs entirely on CPU with no GPU or API keys (~1.81 GB live RAM, 897 MB on disk) across FastAPI WebSocket, CLI, Docker, and 49 unit tests.",
  "os.callsiam.eff": "RAM vs first-audio latency: 1.81 GB live RAM (-21%), 15 ms scripted, 308 ms off-script",
  "os.callsiam.lat": "CPU latency breakdown: 0.2 ms VAD, 15 ms cached turn, 36 ms ASR, 234 ms TTS, 308 ms off-script",
  "os.callsiam.acc": "Speech accuracy: 97.3% Thai TTS, 96.9% EN TTS, 88.1% mixed TTS, 86.6% Thai-EN ASR",

  "os.gradex.sub": "AI-assisted grading Chrome Extension (MV3)",
  "os.gradex.desc":
    "Built a Chrome MV3 extension to auto-grade Google Classroom submissions (.ipynb, PDFs, images) via Gemini, Ollama, or MCP. Cut token usage and latency with compact prompts and ID aliasing while keeping student identities protected.",
  "os.gradex.video": "Auto-grading demo (student names blurred)",

  "edu.degree":
    "B.S.Ind.Ed. in Electrical Engineering, Major in Computer Engineering",

  "act.smo": "Coordinated campus events and daily operations with student organization teams.",
  "act.robotics":
    "Teaching Robotics, AI, Python, and C basics to 11 high school classes (~40 students each, ~440 total) over two terms.",
  "act.classroom.photo": "Teaching Python fundamentals with Google Colab",

  "pub.dataset":
    "Led a computer vision paper using a 15,000+ frame, session-split CCTV dataset auto-labeled with Grounding DINO and MobileSAM to prevent data leakage. Quantized the YOLO26 and OpenCV pipeline to INT8 via TensorRT and OpenVINO, achieving 90.85% mAP@50, 94.98% precision, and 167.9 FPS (1.59× speedup over FP16).",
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
