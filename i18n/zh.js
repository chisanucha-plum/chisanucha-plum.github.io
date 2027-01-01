(window.I18N = window.I18N || {}).zh = {
  "meta.title": "Chisanucha Plumejai",

  "ui.skipToContent": "跳至正文",
  "ui.langLabel": "语言",
  "ui.sectionAbout": "关于",
  "ui.sectionPublication": "学术发表",
  "ui.sectionExperience": "工作与实习经历",
  "ui.sectionEducation": "教育背景",
  "ui.sectionActivities": "校园与教学活动",
  "ui.sectionSkills": "技术栈",
  "ui.navSkillsShort": "技能",
  "ui.agentSkillsLink": "Agent Skills",
  "ui.sectionCertifications": "专业认证",
  "ui.sectionWriting": "文章",
  "ui.sectionContact": "联系方式",
  "ui.toggleNameHint": "点击切换英文 / 泰文姓名",
  "ui.emailLabel": "邮箱",
  "ui.phoneLabel": "电话",
  "ui.datasetLabel": "数据集",
  "ui.firstAuthorLabel": "第一作者",
  "ui.gpaxLabel": "GPAX",
  "ui.portraitAlt": "Chisanucha Plumejai 个人照片",
  "ui.modalClose": "关闭预览",
  "ui.zoomHint": "点击放大",
  "ui.prevSlide": "上一张",
  "ui.nextSlide": "下一张",
  "ui.slideControls": "图片切换",

  "hero.summary": "1 篇 IEEE 论文 · 3 段经历 · 2 项认证",
  "about.bio":
    "我是 Chisanucha Plumejai ([[arm]])，[[kmutt]] 计算机工程专业在读，[[ieee]] 作者。最近在 [[pluop]] 担任自由职业 AI 开发者，负责纯 CPU 泰语语音智能体、POS 视觉原型与 SEO/GEO 审查工具。此前曾在 [[crc]] 旗下 [[ofm]] 交付面向 B2B 与 B2C 零售场景的生产级 AI，涵盖全渠道 LLM 智能体、RAG 商品检索与 SQL 智能体，并通过单元测试与 Dev/SIT/UAT/Prod CI/CD 流程上线。更早之前在 [[rv]] 开发 Raspberry Pi OCR 应用并参与 SMT/AOI 与 UAV 维护。",
  "about.strandsTitle": "主要实践方向",
  "about.strand.vision": "计算机视觉",
  "about.strand.retail": "零售 LLM 智能体",
  "about.strand.voice": "语音与审查 AI",
  "about.strand.edge": "边缘 OCR 与硬件",

  "exp.pluop.roddi":
    "开发 OBD-II 故障码诊断应用，通过 Bluetooth Classic 连接 ELM327 读取器，并对 9,533+ 条 DTC 代码进行风险分级。",
  "exp.pluop.pos":
    "基于 SAM2 和 YOLO-seg 构建实物与 POS 销售记录比对原型（准确率约 ~90%），应对不同 SKU 外形差异大的挑战，减少收银台人工核对。",
  "exp.pluop.callsiam":
    "构建本地纯 CPU 泰语催缴语音智能体（无 GPU、无 API key、约 2.2 GB RAM），支持 FastAPI WebSocket、CLI 与 Docker 模式。集成 Silero v4 VAD、Paxa PoopeyASR 50M INT8（短音频 32–40 ms）与 RAM 缓存语音，脚本确认回复实现 0 ms LLM/TTS；脱离脚本时回退至 llama.cpp 运行的 Typhoon 2 1B Q4_K_M（cache_prompt）及 MakHam / Paradee 1.1 ONNX TTS + FastThaiG2P（Paradee 4t 下 LLM 到首段音频中位延迟 623 ms），包含 33 项单元测试。",
  "exp.pluop.seoplu":
    "开发技术审查工具，执行 80+ 项 SEO、AEO 与 GEO 检测，生成泰英双语 PDF 报告，提供 REST API、MCP server 及 IPv4/IPv6 SSRF 防护，在 15+ 客户站点将人工审查时间从 3 小时缩短至 <5 分钟。",
  "exp.pluop.pos.video": "测试条件：65 cm · 720p · 15–25 FPS",
  "exp.pluop.pos.video2": "ROI 区域商品分割与计数追踪",
  "exp.pluop.pos.flow": "摄像头识别与 POS 扫码数量比对校验",
  "exp.pluop.pos.roi": "收银台 ROI 区域与商品分割掩码",
  "exp.pluop.pos.nms": "NMS 边界框过滤与分割掩码融合",
  "exp.pluop.seoplu.pdf": "打开示例 PDF 报告",
  "exp.pluop.seoplu.flow": "Client、SeoPlu 与外部服务流程",
  "exp.pluop.seoplu.ui": "6 大维度审计评分仪表盘",
  "exp.pluop.callsiam.repo": "GitHub 仓库",
  "exp.pluop.callsiam.arch": "纯 CPU 泰语语音管道（~2.2 GB RAM，0 ms notice）与 llama.cpp 回退",

  "exp.ofm.delivery":
    "交付生产级功能，配备单元测试、SonarQube 质量门禁，并覆盖 Dev、SIT、UAT 与 Prod 的 CI/CD 流水线。",
  "exp.ofm.nexcrm":
    "参与构建 ofm.co.th 全渠道客户平台，由 AI 智能体处理 LINE、Facebook、e-Procurement 与 LiveChat 对话，让电销团队专注于成交。",
  "exp.ofm.nexchat":
    "参与构建客服产品问答 AI 助手，涵盖文档接入、分块、回复护栏、用于语义与混合商品检索的 MCP server、SQL 智能体以及 ETL/ELT 数据管道，上线于 1,000+ SKU 试点商品库，检索耗时 <3 秒。",
  "exp.ofm.nexcrm.queue": "Agent Skill 与队列架构",
  "exp.ofm.nexcrm.handoff": "客户 / AI / 人工客服转接流程",
  "exp.ofm.nexchat.arch": "Dify RAG、FastAPI MCP、n8n 与 OFM 商品 API",
  "exp.ofm.nexchat.sql": "WrenAI SQL 智能体与 FastAPI MCP Server",

  "exp.rv.hw":
    "监控 SMT 贴片产线并执行 AOI 检测，检查元器件引脚连接与 PCB 焊点；同时维护无人机（UAV），检修电机与线束。",
  "exp.rv.ocr":
    "在 Raspberry Pi 4 上基于 Python、OpenCV、PyTesseract、BERT 与 NER 构建 Web 应用，提取发票信息用于财务记账，人工录入时间减少 60%。",
  "exp.rv.uav": "Sky Scout 与 Pathum 无人机机库",
  "exp.rv.smt": "SMT 表面贴装 PCB 装配线",
  "exp.rv.aoi": "Mirtec MV-3L 焊点光学检测",
  "exp.rv.ocr.1": "移动端与网页端 OCR（RVCheck）",
  "exp.rv.ocr.2": "语言、数据库、IP 设置与拍照采集",
  "exp.rv.ocr.3": "泰语 OCR 与发票字段提取结果",
  "exp.rv.ocr.4": "上传队列与文档状态表",
  "exp.rv.ocr.5": "发票原图与财务字段对照审核",
  "exp.rv.ocr.6": "结构化 Excel 导出",

  "edu.degree":
    "工业教育与技术学士（电气工程，计算机工程方向）",

  "act.smo": "与学生会团队协作统筹校园活动与日常运营。",
  "act.robotics":
    "为 11 个高中班级（每班约 40 人，总计约 440 人）教授两个学期的机器人、AI 及 Python 与 C 语言基础课程。",
  "act.gradex":
    "开发 Chrome 扩展（MV3）自动批改 Google Classroom 作业（.ipynb、PDF、图片），集成 Gemini、Ollama 与 MCP，通过精简提示词与 ID 别名降低 token 与延迟并保障数据安全。",
  "act.classroom.photo": "使用 Google Colab 讲授 Python 基础",
  "act.gradex.video": "自动批改演示（已模糊处理学生姓名）",

  "pub.dataset":
    "构建包含 15,000+ 帧的 CCTV 数据集用于头盔佩戴与超载检测，使用 Grounding DINO 与 MobileSAM 自动标注，并按时段（session-based）划分以防止数据泄漏；达到 90.85% mAP@50、94.98% precision 与 167.9 FPS（通过 TensorRT 与 OpenVINO INT8 量化较 FP16 提速 1.59×）。",
  "pub.group.conference": "会议现场 (4)",
  "pub.group.benchmarks": "基准测试与表格 (4)",
  "pub.group.figures": "论文图表 (5)",
  "pub.conf.stage": "越南下龙湾",
  "pub.conf.board": "论文 #244 · 2026年11月15日",
  "pub.conf.talk": "研究方法 · Session-based 划分",
  "pub.conf.qa": "越南下龙湾",
  "pub.bench.quant": "TensorRT INT8 167.9 FPS（较 FP32 提速 3.6× · 较 FP16 +58.7%）",
  "pub.bench.models": "测试集上对比 YOLOv8M、YOLOv11M 与 YOLO26M",
  "pub.bench.perclass": "Helmet off / on / overall 分类指标（IoU = 0.50）",
  "pub.bench.coco": "YOLOv8 与 YOLO26 模型规模与参数量对比",
  "pub.fig.pipeline": "1080p RTSP、TensorRT/OpenVINO、ByteTrack 与 5 帧融合",
  "pub.fig.prep": "2 个时段、Grounding DINO、MobileSAM、人工复核与 80/10/10 划分",
  "pub.fig.training": "250 个 epoch 的损失、精确率、召回率与 mAP 曲线",
  "pub.fig.confusion": "YOLO26m 测试集混淆矩阵（conf = 0.25, IoU = 0.50）",
  "pub.fig.detections": "多人骑行头盔与超载 CCTV 检测结果",

  "skills.languages": "泰语：母语，英语：工作熟练",
};
