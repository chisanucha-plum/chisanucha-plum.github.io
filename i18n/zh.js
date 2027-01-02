(window.I18N = window.I18N || {}).zh = {
  "meta.title": "Chisanucha Plumejai",

  "ui.skipToContent": "跳至正文",
  "ui.langLabel": "语言",
  "ui.sectionAbout": "关于",
  "ui.sectionPublication": "学术发表",
  "ui.sectionOpenSource": "开源项目",
  "ui.sectionExperience": "工作与实习经历",
  "ui.sectionEducation": "教育背景",
  "ui.sectionActivities": "校园与教学活动",
  "ui.sectionSkills": "技术栈",
  "ui.navSkillsShort": "技能",
  "ui.agentSkillsLink": "Agent Skills",
  "ui.sectionCertifications": "专业认证",
  "ui.sectionWriting": "文章",
  "ui.sectionContact": "联系方式",
  "ui.githubRepo": "GitHub 仓库",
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

  "hero.summary": "软件工程师，曼谷：1 篇 IEEE 论文，3 段经历，3 个开源项目",
  "about.bio":
    "我是 Chisanucha Plumejai ([[arm]])，[[kmutt]] 计算机工程专业在读，[[ieee]] 论文作者。最近在 [[pluop]] 担任自由职业开发者，开发自动化 SEO/AEO/GEO 审查工具 SeoPlu 与基于 SAM2 和 YOLO-seg 的零售 POS 收银核验原型。此前曾在 [[crc]] 旗下 [[ofm]] 交付生产级全渠道 AI 智能体（NeXCRM）及企业级 RAG / SQL 商品检索助手（NeXCHAT）。更早之前在 [[rv]] 开发 Raspberry Pi 4 发票 OCR 应用 RVCheck，并参与 SMT/AOI 焊点光学检测。工作之余维护 Siamdocs、CallSiam 与 GradeX 等开源 AI 工具。",
  "about.strandsTitle": "主要实践方向",
  "about.strand.vision": "计算机视觉",
  "about.strand.retail": "零售 LLM 智能体",
  "about.strand.voice": "审查与语音 AI",
  "about.strand.edge": "边缘 OCR 与工具",

  "exp.pluop.seoplu":
    "设计并部署自动化网页采集与 SEO/AEO/GEO 技术审查平台，执行 80+ 项检测并输出泰英双语 PDF 报告，配备 REST API、MCP server 与 IPv4/IPv6 SSRF 防护，在 15+ 客户站点将人工审查时间从 3 小时缩短至 3 分钟以内。",
  "exp.pluop.pos":
    "结合 SAM2 与 YOLO-seg 构建零售 POS 收银核验原型（面对不同外形 SKU 准确率约 ~90%），比对收银台实物与销售记录以减少人工复核。",
  "exp.pluop.seoplu.pdf": "打开示例 PDF 报告",
  "exp.pluop.seoplu.flow": "Client、SeoPlu 与外部服务流程",
  "exp.pluop.seoplu.ui": "6 大维度审计评分仪表盘",
  "exp.pluop.pos.video": "测试条件：65 cm · 720p · 15–25 FPS",
  "exp.pluop.pos.video2": "ROI 区域商品分割与计数追踪",
  "exp.pluop.pos.flow": "摄像头识别与 POS 扫码数量比对校验",
  "exp.pluop.pos.roi": "收银台 ROI 区域与商品分割掩码",
  "exp.pluop.pos.nms": "NMS 边界框过滤与分割掩码融合",

  "exp.ofm.nexcrm":
    "参与开发 ofm.co.th 全渠道对话平台，将 AI 智能体接入 LINE、Facebook、e-Procurement 与 LiveChat，提升电销并发接待能力并自动处理常规咨询。",
  "exp.ofm.nexchat":
    "构建内部 RAG 商品问答助手，涵盖文档接入、分块、回复护栏、用于类目与混合检索的 MCP server、SQL 智能体及 ETL 流水线，上线于 1,000+ SKU 试点商品库，检索延迟 <3 秒。",
  "exp.ofm.delivery":
    "交付生产级功能，配备单元测试并覆盖 Dev、SIT、UAT 与 Prod 的 CI/CD 流水线。",
  "exp.ofm.nexcrm.queue": "Agent Skill 与队列架构",
  "exp.ofm.nexcrm.handoff": "客户 / AI / 人工客服转接流程",
  "exp.ofm.nexchat.arch": "Dify RAG、FastAPI MCP、n8n 与 OFM 商品 API",
  "exp.ofm.nexchat.sql": "WrenAI SQL 智能体与 FastAPI MCP Server",

  "exp.rv.ocr":
    "基于 Raspberry Pi 4 与 Python、OpenCV、PyTesseract、BERT、NER 构建发票 OCR 网页应用 RVCheck，自动提取财务发票字段并导出结构化表格，提升提取准确率并将人工录入时间减少 60%。",
  "exp.rv.hw":
    "监控 SMT 贴片产线并操作自动光学检测（AOI）设备检查 PCB 引脚连接与焊点质量，同时参与 Sky Scout 与 Pathum 无人机电机及线束检修。",
  "exp.rv.uav": "Sky Scout 与 Pathum 无人机机库",
  "exp.rv.smt": "SMT 表面贴装 PCB 装配线",
  "exp.rv.aoi": "Mirtec MV-3L 焊点光学检测",
  "exp.rv.ocr.1": "移动端与网页端 OCR（RVCheck）",
  "exp.rv.ocr.2": "语言、数据库、IP 设置与拍照采集",
  "exp.rv.ocr.3": "泰语 OCR 与发票字段提取结果",
  "exp.rv.ocr.4": "上传队列与文档状态表",
  "exp.rv.ocr.5": "发票原图与财务字段对照审核",
  "exp.rv.ocr.6": "结构化 Excel 导出",

  "os.siamdocs.sub": "由 OvisOCR3 0.85B 压缩至 0.65B 的泰语手写 OCR VLM",
  "os.siamdocs.desc":
    "在 12,194 条泰语手写行（iApp）上微调 OvisOCR3 0.85B，随后在无需重训的情况下将词表从 248K 裁剪至 45K，压缩至 0.65B 参数（-24.4%）。验证集 CER 从基础模型的 96.75% 降至 8.07%，完全匹配率达 44%，零 CJK 泄漏，单张 L4 GPU 单行耗时 795 ms；另提供 16 层 0.48B 轻量化版本（555 ms，1.26 GB VRAM）。",
  "os.siamdocs.arch": "置信度路由 ONNX 辅助识别 + 压缩版 SiamDoc VLM 混合管道",
  "os.siamdocs.tradeoff": "iApp 验证集 CER 与中位延迟对比",

  "os.callsiam.sub": "纯 CPU 运行的轻量级泰语外呼催缴语音智能体",
  "os.callsiam.desc":
    "基于本地 VAD（待机仅占 0.9% CPU）、ASR（2–3 秒短音频 32–40 ms，字符准确率 86.6%）与 24 kHz 神经 TTS（泰语清晰度 97.3%）完成两步外呼流程。对方确认身份后直接播放 RAM 缓存语音播报欠费，耗时 15 ms（较初版快 94 倍）；遇到脚本外问题时由本地 1B 4-bit 语言模型流式作答，首段音频中位延迟 308 ms。全程纯 CPU 运行，无需 GPU 或 API key（运行时约占 1.81 GB RAM，磁盘 897 MB），支持 FastAPI WebSocket、CLI、Docker 及 49 项单元测试。",
  "os.callsiam.eff": "内存与首段音频延迟对比：1.81 GB RAM（-21%），脚本内 15 ms，脚本外 308 ms",
  "os.callsiam.lat": "CPU 各阶段耗时：VAD 0.2 ms，缓存回复 15 ms，ASR 36 ms，TTS 234 ms，脚本外 308 ms",
  "os.callsiam.acc": "语音识别与合成准确率：泰语 TTS 97.3%，英语 TTS 96.9%，混合 TTS 88.1%，泰英 ASR 86.6%",

  "os.gradex.sub": "AI 辅助批改 Chrome 扩展（MV3）",
  "os.gradex.desc":
    "开发 Chrome MV3 扩展，通过 Gemini、Ollama 或 MCP 自动批改 Google Classroom 作业（.ipynb、PDF、图片），结合精简提示词与 ID 别名降低 token 消耗与延迟，并保护学生隐私。",
  "os.gradex.video": "自动批改演示（已模糊处理学生姓名）",

  "edu.degree":
    "工业教育与技术学士（电气工程，计算机工程方向）",

  "act.smo": "与学生会团队协作统筹校园活动与日常运营。",
  "act.robotics":
    "为 11 个高中班级（每班约 40 人，总计约 440 人）教授两个学期的机器人、AI 及 Python 与 C 语言基础课程。",
  "act.classroom.photo": "使用 Google Colab 讲授 Python 基础",

  "pub.dataset":
    "主导计算机视觉论文研究，构建包含 15,000+ 帧的 CCTV 数据集并按时段（session-split）划分以防数据泄漏，结合 Grounding DINO 与 MobileSAM 自动标注；通过 TensorRT 与 OpenVINO 将 YOLO26 和 OpenCV 管道量化至 INT8，达到 90.85% mAP@50、94.98% precision 与 167.9 FPS（较 FP16 提速 1.59×）。",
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
