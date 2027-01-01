/**
 * Language-independent portfolio data.
 * Translated copy lives in i18n/en.js, i18n/th.js, and i18n/zh.js.
 */
window.PORTFOLIO_DATA = {
  meta: {
    name: "Chisanucha Plumejai",
    defaultLang: "en",
    languages: [
      { code: "en", short: "EN", name: "English", htmlLang: "en" },
      { code: "th", short: "TH", name: "ไทย", htmlLang: "th" },
      { code: "zh", short: "ZH", name: "中文", htmlLang: "zh-CN" },
    ],
    email: "chisanucha.plum@gmail.com",
    phoneDisplay: "(+66) 80-325-1312",
    phoneHref: "+66803251312",
    github: "https://github.com/chisanucha-plum",
    linkedin: "https://www.linkedin.com/in/chisanuchaplumejai/",
    // assets/profile.jpg is kept on disk for index.html og:image.
    portraitPath: "assets/profile-cutout.png",
  },

  aboutHighlights: [
    {
      labelKey: "about.strand.vision",
      title: "YOLO26 Helmet Detection",
      href: "#publication-section",
      logo: "assets/logos/ieee.svg",
      logoClass: "bio-logo-label bio-logo-label--large",
      org: "ICARCV’26",
    },
    {
      labelKey: "about.strand.retail",
      title: "NeXCRM & NeXCHAT",
      href: "#experience-section",
      logo: "assets/logos/central-retail.svg",
      logoClass: "bio-logo-label bio-logo-label--wordmark",
      org: "OFM · CRC",
    },
    {
      labelKey: "about.strand.voice",
      title: "CallSiam & SeoPlu",
      href: "#experience-section",
      logo: "assets/logos/pluop.png",
      logoClass: "bio-logo-label",
      org: "Pluop",
    },
    {
      labelKey: "about.strand.edge",
      title: "RVCheck & Roddi",
      href: "#experience-section",
      logo: "assets/logos/rvconnex.png",
      logoClass: "bio-logo-label",
      org: "RV Connex · Pluop",
    },
  ],

  experience: [
    {
      org: "Pluop",
      url: "https://www.pluop.com/",
      logos: [{ src: "assets/logos/pluop.png", alt: "Pluop logo", url: "https://www.pluop.com/" }],
      role: "AI Developer Freelance",
      period: "OCT 2025 – NOV 2026",
      items: [
        { label: "Roddi", textKey: "exp.pluop.roddi" },
        { label: "POS PoC", textKey: "exp.pluop.pos", stack: "SAM2" },
        {
          label: "CallSiam",
          textKey: "exp.pluop.callsiam",
          stack: "Python · FastAPI · Silero\u00a0v4 · Paxa\u00a0PoopeyASR\u00a050M\u00a0INT8 · Typhoon\u00a02\u00a01B\u00a0Q4_K_M · MakHam\u00a0/\u00a0Paradee\u00a01.1\u00a0+\u00a0FastThaiG2P · Docker",
          link: {
            href: "https://github.com/chisanucha-plum/callsiam",
            labelKey: "exp.pluop.callsiam.repo",
          },
        },
        {
          label: "SeoPlu",
          textKey: "exp.pluop.seoplu",
          link: {
            href: "assets/media/pluop/seoplu-audit-sample.pdf",
            labelKey: "exp.pluop.seoplu.pdf",
          },
        },
      ],
      media: [
        {
          for: "POS PoC",
          id: "pos-poc",
          slides: [
            {
              title: "POS PoC · Demo Video",
              src: "assets/media/pluop/pos-demo.mp4",
              video: true,
              captionKey: "exp.pluop.pos.video",
            },
            {
              title: "POS PoC · Demo Video 2",
              src: "assets/media/pluop/pos-demo-2.mp4",
              video: true,
              captionKey: "exp.pluop.pos.video2",
            },
            {
              title: "POS PoC · Solutions Flow",
              src: "assets/media/pluop/pos-flow.png",
              captionKey: "exp.pluop.pos.flow",
            },
            {
              title: "POS PoC · ROI Segmentation",
              src: "assets/media/pluop/pos-roi-seg.jpg",
              cover: true,
              pos: "center 48%",
              captionKey: "exp.pluop.pos.roi",
            },
            {
              title: "POS PoC · NMS & Mask",
              src: "assets/media/pluop/pos-nms-mask.png",
              captionKey: "exp.pluop.pos.nms",
            },
          ],
        },
        {
          for: "SeoPlu",
          id: "seoplu",
          slides: [
            {
              title: "SeoPlu · System Flow",
              src: "assets/media/pluop/seoplu-flow.png",
              captionKey: "exp.pluop.seoplu.flow",
            },
            {
              title: "SeoPlu · Dashboard",
              src: "assets/media/pluop/seoplu-ui.png",
              cover: true,
              captionKey: "exp.pluop.seoplu.ui",
            },
          ],
        },
        {
          for: "CallSiam",
          title: "CallSiam · Architecture",
          src: "assets/media/pluop/callsiam-arch.png",
          captionKey: "exp.pluop.callsiam.arch",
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
      items: [
        { label: "Delivery", textKey: "exp.ofm.delivery" },
        { label: "NeXCRM", textKey: "exp.ofm.nexcrm" },
        { label: "NeXCHAT", textKey: "exp.ofm.nexchat" },
      ],
      media: [
        {
          for: "NeXCRM",
          id: "ofm-nexcrm",
          slides: [
            {
              title: "NeXCRM · Skill & Queue",
              src: "assets/media/officemate/nexcrm.jpg",
              captionKey: "exp.ofm.nexcrm.queue",
            },
            {
              title: "NeXCRM · Handoff Flow",
              src: "assets/media/officemate/nexchat.jpg",
              captionKey: "exp.ofm.nexcrm.handoff",
            },
          ],
        },
        {
          for: "NeXCHAT",
          id: "ofm-nexchat",
          slides: [
            {
              title: "NeXCHAT · Architecture",
              src: "assets/media/officemate/ofm-arch.png",
              captionKey: "exp.ofm.nexchat.arch",
            },
            {
              title: "NeXCHAT · SQL Agents (MCP)",
              src: "assets/media/officemate/ofm-sql-mcp.png",
              captionKey: "exp.ofm.nexchat.sql",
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
      items: [
        { label: "SMT/AOI & UAV", textKey: "exp.rv.hw" },
        {
          label: "OCR Web App",
          textKey: "exp.rv.ocr",
          stack: "Raspberry Pi 4 · Python · OpenCV · PyTesseract · BERT · NER",
        },
      ],
      media: [
        {
          for: "SMT/AOI & UAV",
          id: "rv-hw",
          slides: [
            {
              cover: true,
              pos: "center 72%",
              title: "UAV Maintenance",
              src: "assets/media/rvconnex/rv-uav.jpg",
              captionKey: "exp.rv.uav",
            },
            {
              title: "SMT Line",
              src: "assets/media/rvconnex/rv-smt.jpg",
              captionKey: "exp.rv.smt",
            },
            {
              title: "AOI Inspection",
              src: "assets/media/rvconnex/rv-aoi.jpg",
              captionKey: "exp.rv.aoi",
            },
          ],
        },
        {
          for: "OCR Web App",
          id: "ocr-pi",
          slides: [
            { title: "OCR App · Overview", src: "assets/media/rvconnex/ocr-1.jpg", captionKey: "exp.rv.ocr.1" },
            { title: "Mobile App · Controls", src: "assets/media/rvconnex/ocr-2.jpg", captionKey: "exp.rv.ocr.2" },
            { title: "Mobile App · Results", src: "assets/media/rvconnex/ocr-3.jpg", captionKey: "exp.rv.ocr.3" },
            { title: "Web App · Upload Queue", src: "assets/media/rvconnex/ocr-4.jpg", captionKey: "exp.rv.ocr.4" },
            { title: "Web App · Tax Invoice Review", src: "assets/media/rvconnex/ocr-5.jpg", captionKey: "exp.rv.ocr.5" },
            { title: "Web App · Excel Export", src: "assets/media/rvconnex/ocr-6.jpg", captionKey: "exp.rv.ocr.6" },
          ],
        },
      ],
    },
  ],

  education: {
    school: "King Mongkut's University of Technology Thonburi (KMUTT)",
    logo: "assets/logos/kmutt-ci.svg",
    logoAlt: "KMUTT logo",
    degreeKey: "edu.degree",
    period: "AUG 2022 – FEB 2027",
    gpax: "3.48",
  },

  activities: [
    { name: "SMO Student Organization", detailKey: "act.smo" },
    {
      name: "Robotics & AI Classroom 2026",
      detailKey: "act.robotics",
      media: {
        title: "Classroom · Python & Colab",
        src: "assets/media/gradex/classroom-teaching.jpg",
        cover: true,
        pos: "center 44%",
        captionKey: "act.classroom.photo",
      },
      project: {
        label: "GradeX",
        textKey: "act.gradex",
        stack: "TypeScript · React 19 · Vite · Gemini API · Ollama · MCP",
        media: {
          id: "gradex-demo",
          slides: [
            {
              title: "GradeX · Classroom Demo",
              src: "assets/media/gradex/gradex-demo.mp4",
              video: true,
              captionKey: "act.gradex.video",
            },
          ],
        },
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
    authors: [
      "Chisanucha Plumejai",
      "Phutawan Cha-aemrot",
      "Thanakorn Onplarn",
      "Wuttiporn Suamuang",
    ],
    datasetKey: "pub.dataset",
    mediaGroups: [
      {
        id: "conference",
        labelKey: "pub.group.conference",
        items: [
          {
            cover: true,
            pos: "center 68%",
            title: "ICARCV 2026 · Main Hall",
            src: "assets/media/publication/icarcv-stage.jpg",
            captionKey: "pub.conf.stage",
          },
          {
            cover: true,
            title: "ICARCV 2026 · Room C",
            src: "assets/media/publication/icarcv-board.jpg",
            captionKey: "pub.conf.board",
          },
          {
            cover: true,
            title: "Presentation",
            src: "assets/media/publication/icarcv-talk.jpg",
            captionKey: "pub.conf.talk",
          },
          {
            cover: true,
            title: "Q&A Session",
            src: "assets/media/publication/icarcv-qa.jpg",
            captionKey: "pub.conf.qa",
          },
        ],
      },
      {
        id: "benchmarks",
        labelKey: "pub.group.benchmarks",
        items: [
          {
            title: "Table 4 · Quantization Benchmark",
            src: "assets/media/publication/table-quantization.png",
            captionKey: "pub.bench.quant",
          },
          {
            title: "Table 2 · Model Comparison",
            src: "assets/media/publication/table-models.png",
            captionKey: "pub.bench.models",
          },
          {
            title: "Table 3 · Per-Class Metrics",
            src: "assets/media/publication/table-perclass.png",
            captionKey: "pub.bench.perclass",
          },
          {
            title: "Table 1 · COCO Reference [8]",
            src: "assets/media/publication/table-coco.png",
            captionKey: "pub.bench.coco",
          },
        ],
      },
      {
        id: "figures",
        labelKey: "pub.group.figures",
        items: [
          {
            title: "Fig. 1 · System Pipeline",
            src: "assets/media/publication/icarcv-pipeline.jpg",
            captionKey: "pub.fig.pipeline",
          },
          {
            title: "Fig. 2 · Data Preparation",
            src: "assets/media/publication/paper-data-prep.jpg",
            captionKey: "pub.fig.prep",
          },
          {
            title: "Figs. 3–4 · Training Curves",
            src: "assets/media/publication/paper-training.jpg",
            captionKey: "pub.fig.training",
          },
          {
            title: "Fig. 5 · Confusion Matrix",
            src: "assets/media/publication/paper-confusion.jpg",
            captionKey: "pub.fig.confusion",
          },
          {
            title: "Fig. 6 · Test-Set Detections",
            src: "assets/media/publication/paper-detections.jpg",
            captionKey: "pub.fig.detections",
          },
        ],
      },
    ],
  },

  skills: [
    {
      label: "Computer Vision",
      text: "OpenCV, YOLO / Ultralytics (pose, detect, segment), Grounding DINO, MobileSAM / SAM, ONNX, TensorRT, OpenVINO, ByteTrack, PaddleOCR, PyTesseract",
    },
    {
      label: "Machine Learning",
      text: "PyTorch, Scikit-learn, Pandas, NumPy, BERT, NER, Gymnasium, Model Quantization, Data Modelling",
    },
    {
      label: "LLM & AI Apps",
      text: "LangChain, LangGraph, Dify, Gemini API Live / Interactions, Ollama, RAG, MCP, Node.js, Voice Agents, Prompt Engineering",
    },
    {
      label: "Programming",
      text: "Python, C / C++, Go, SQL, JavaScript / TypeScript, Dart, Java, Odoo",
    },
    {
      label: "Backend & DevOps",
      text: "FastAPI, PostgreSQL, Supabase, Docker, Kubernetes, MLflow, AWS S3, Monitoring & Alerting, Cloudflare Tunnel, GitLab / GitHub",
    },
    {
      label: "Frontend & Desktop",
      text: "React 19, Vite, Chrome Extensions MV3, HTML/CSS, Tailwind CSS, Flutter",
    },
    {
      label: "Robotics & Hardware",
      text: "Raspberry Pi 4, Edge AI Deployment, OBD-II / ELM327, Sensors & Embedded",
    },
    {
      label: "Languages",
      textKey: "skills.languages",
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
      slug: "vlm-30b-on-8gb-vram-research",
      title: "อ่านเอกสารด้วย VLM 30B บนการ์ดจอ 8 GB ทำอะไรได้บ้าง",
      date: "2026-12-31",
      readingTime: "16 min",
    },
    {
      slug: "mathematical-optimization-basics",
      title: "Optimization: หาคำตอบที่ดีที่สุดเมื่อทุกอย่างมีข้อจำกัด",
      date: "2026-12-30",
      readingTime: "12 min",
    },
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
      slug: "rag-semantic-hybrid-search",
      title: "RAG, Semantic Search และ Hybrid Search: บทเรียนจากการทำระบบค้นหาสินค้า (พ.ค. 2025)",
      date: "2025-05-15",
      readingTime: "12 min",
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
