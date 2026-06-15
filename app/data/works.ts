import type { LocalizedText } from "./site";

export type GalleryItem = {
  image: string;
  title: LocalizedText;
  description: LocalizedText;
};

export type Work = {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  year: string;
  category: LocalizedText[];
  coverImage?: string;
  coverVideo?: string;
  description: LocalizedText;
  overview: LocalizedText;
  process: LocalizedText;
  outcome: LocalizedText;
  gallery: GalleryItem[];
  video?: string;
  youtubeVideo?: string; // YouTube 视频链接：填 watch/share/embed 链接后，详情页视频区会优先使用 YouTube
  videoHeading?: LocalizedText;
};

export const contactInfo = {
  email: "henry@bylihe.com", // 这里改联系邮箱
  instagram: "@henrychina0101", // 这里改 Instagram 链接或用户名
  Youtube: "@HenryCN0101", // 这里改 YouTube 链接或用户名
  linkedin: "www.linkedin.com/in/he-li-94ab113bb" // 这里改 LinkedIn 链接
};

export const works: Work[] = [
  {
    slug: "qualia",
    title: { en: "QUALIA", zh: "QUALIA" },
    subtitle: { en: "Poetic Memory Terminal", zh: "诗意记忆终端" },
    year: "2026",
    category: [
      { en: "HCI", zh: "HCI" },
      { en: "AI Research", zh: "AI 研究" },
      { en: "Product Design", zh: "产品设计" }
    ],
    coverImage: "/images/qualia/cover.png",
    description: {
      en: "A handheld memory terminal that transforms whispered feelings and environmental traces into poetic records.",
      zh: "一件手持式记忆终端，将轻声说出的情绪与空间痕迹，转化为可被再次遇见的诗性记录。"
    },
    overview: {
      en: "QUALIA explores how personal feelings in public spaces can be anonymously recorded, transformed, and rediscovered by later visitors.",
      zh: "QUALIA 探索公共空间中的个人情绪如何被匿名记录、温和转译，并在后来者的行走中重新浮现。"
    },
    process: {
      en: "The project includes field research, physical prototyping, AI-generated poetry, thermal printing, and an app-based archive.",
      zh: "项目结合场域观察、实体原型、AI 诗句生成、热敏打印与移动端档案，搭建一套从感知到留存的体验流程。"
    },
    outcome: {
      en: "The final system combines a handheld physical probe, poetic trace generation, and a collective resonance map.",
      zh: "最终系统由手持探测装置、诗性痕迹生成与共鸣地图组成，让个体感受以低声、轻量的方式进入集体记忆。"
    },
    gallery: [
      {
        image: "/images/qualia/01.png",
        title: { en: "Handheld Memory Terminal", zh: "手持式记忆终端" },
        description: {
          en: "The physical form brings together sensing, viewing, and printing in one compact object. Its proportions are designed to feel like a field instrument rather than a consumer gadget.",
          zh: "实体形态将感知、观看与打印收束在一件紧凑的手持物中。比例和握持方式更接近一件场域仪器，而不是普通消费电子产品。"
        }
      },
      {
        image: "/images/qualia/02.png",
        title: { en: "Thermal Trace Output", zh: "热敏诗性输出" },
        description: {
          en: "The printed strip becomes a quiet artifact of the moment. It turns invisible emotional input into a physical trace that can be kept, exchanged, or rediscovered.",
          zh: "热敏纸条成为当下情绪的安静证据。它把不可见的感受转化为可保存、可交换、也可被再次发现的实体痕迹。"
        }
      },
      {
        image: "/images/qualia/03.png",
        title: { en: "Collective Resonance Map", zh: "集体共鸣地图" },
        description: {
          en: "The interface gathers anonymous traces into a spatial archive, allowing later visitors to sense how memories accumulate across places and time.",
          zh: "界面把匿名痕迹汇入空间档案，让后来者感知记忆如何在地点与时间中逐渐累积。"
        }
      }
    ],
    video: "/videos/qualia/QUALIA.mp4",
    videoHeading: {
      en: "Motion as atmosphere, evidence, and interface.",
      zh: "让动态影像成为氛围、证据与界面的一部分。"
    }
  },
  {
    slug: "untitled-helmet-project",
    title: { en: "LUMAIR HALO R1", zh: "LUMAIR HALO R1" },
    subtitle: { en: "AI Omnidirectional Sensing Helmet", zh: "AI 全向感知头盔" },
    year: "2026",
    category: [
      { en: "Industrial Design", zh: "工业设计" },
      { en: "AI Safety", zh: "AI 安全" },
      { en: "Cycling Mobility", zh: "骑行出行" }
    ],
    coverImage: "/images/helmet/cover.png",
    video: "/videos/helmet/HALO-R1-P.mp4",
    description: {
      en: "A lightweight urban cycling helmet that brings rear AI sensing, directional feedback, lighting, audio, and emergency response into one restrained safety system.",
      zh: "一款面向城市骑行的 AI 全向感知头盔，将后向感知、方向性反馈、提示光带、开放式音频与紧急响应整合进克制的安全系统。"
    },
    overview: {
      en: "LUMAIR HALO R1 responds to a risk that often arrives from behind: fast-approaching vehicles, unclear passing direction, and the attention cost of looking back. The helmet turns passive protection into a quiet sensing companion for everyday cycling.",
      zh: "LUMAIR HALO R1 回应城市骑行中最难被及时察觉的身后风险：快速接近的车辆、左右侧超车的不确定，以及回头观察带来的前方注意力损失。它将被动防护转化为安静、持续、可信赖的骑行感知伙伴。"
    },
    process: {
      en: "The design builds from research on radar lights, rear-view accessories, cameras, and smart helmets, then integrates a rear sensing chamber, side light bands, top ventilation, vibration and voice units, and edge AI privacy logic into one structural language.",
      zh: "设计从后向雷达灯、后视眼镜、骑行摄像机与智能头盔等竞品研究出发，将后向感知舱、侧向提示光带、顶部风道、振动与轻语音单元，以及端侧 AI 隐私逻辑整合进统一的结构语言。"
    },
    outcome: {
      en: "The final concept is light, restrained, and precise. It analyzes rear direction, distance, and closing speed, filters irrelevant information, and only responds when risk becomes meaningful through light, vibration, voice, app sync, and emergency support.",
      zh: "最终方案以轻量、克制、精密为核心。系统识别后方车辆方向、距离与接近速度，过滤无关信息，只在风险真正靠近时通过光、振动、语音、App 同步与紧急响应给出恰到好处的提醒。"
    },
    gallery: [
      {
        image: "/images/helmet/lumair-01.jpg",
        title: { en: "Lightweight Shell Language", zh: "轻量壳体语言" },
        description: {
          en: "The shell keeps a clean, low-drag silhouette while preserving ventilation. Its visual language is calm enough for daily riding, but precise enough to feel like a safety device.",
          zh: "壳体保留通风与低风阻的视觉秩序，以干净连续的曲面建立轻量感。它足够日常，也足够精密，避免让安全装备显得笨重或过度攻击性。"
        }
      },
      {
        image: "/images/helmet/lumair-02.jpg",
        title: { en: "Rear Sensing Chamber", zh: "后向感知舱" },
        description: {
          en: "A rear chamber brings together wide-angle vision, AI recognition, and a status light band. It looks embedded rather than attached, allowing sensing to become part of the helmet's identity.",
          zh: "隐藏式后向感知舱整合广角摄像头、AI 识别与状态光带。它不是外挂模块，而是头盔自身结构与识别度的一部分。"
        }
      },
      {
        image: "/images/helmet/lumair-03.jpg",
        title: { en: "Integrated Safety Structure", zh: "一体化安全结构" },
        description: {
          en: "Sensing and response modules are arranged around the helmet's protective structure, avoiding the main buffer zones while maintaining fit, field of view, and airflow.",
          zh: "感知与响应模块围绕头盔防护结构布置，避开主要缓冲区域，同时不影响佩戴、视野与通风。"
        }
      },
      {
        image: "/images/helmet/lumair-04.jpg",
        title: { en: "Edge AI and Privacy", zh: "端侧 AI 与隐私" },
        description: {
          en: "Basic cycling-scene recognition runs locally on the device. The system avoids continuous cloud upload and full-trip recording, using remote assistance only for more complex risk judgment.",
          zh: "基础骑行场景识别由端侧模型完成，不持续上传画面，也不记录完整行程；只有复杂风险判断才通过私有云辅助处理。"
        }
      },
      {
        image: "/images/helmet/lumair-05.jpg",
        title: { en: "Customizable Light Band", zh: "可定义提示光带" },
        description: {
          en: "The rear light band communicates presence, direction, and intent. Through LumairGO, riders can adjust color, brightness, and motion behavior to match different riding contexts.",
          zh: "背部灯带承担存在感、方向与意图提示。骑行者可在 LumairGO 中调整颜色、亮度与动态效果，让安全提醒更贴合不同路况。"
        }
      },
      {
        image: "/images/helmet/lumair-06.jpg",
        title: { en: "Quiet Risk Feedback", zh: "安静的风险反馈" },
        description: {
          en: "Directional vibration and soft voice cues appear only when needed. Fall detection and emergency response extend the system from awareness to support after an incident.",
          zh: "方向性振动与轻语音提示只在需要时出现，不要求骑行者持续注视设备。跌倒检测与紧急呼救将系统从风险感知延伸到事故后的支持。"
        }
      }
    ],
    videoHeading: {
      en: "AI sensing behind you, attention kept ahead.",
      zh: "AI 在身后，你只管向前。"
    }
  },
  {
    slug: "kaka-mini-fitness-cabins",
    title: { en: "KAKA mini Fitness Cabins", zh: "KAKA mini 健身舱" },
    subtitle: { en: "Modular Micro Fitness Space", zh: "模块化微型健身空间" },
    year: "2023",
    category: [
      { en: "Product Design", zh: "产品设计" },
      { en: "Spatial Product", zh: "空间产品" },
      { en: "Service System", zh: "服务系统" }
    ],
    coverImage: "/images/kaka/cover.png",
    coverVideo: "/videos/kaka/demo.mp4",
    description: {
      en: "A modular mini fitness cabin concept designed for compact campuses and fast-paced daily routines.",
      zh: "面向校园与快节奏生活的模块化微型健身舱概念，在有限空间中提供更灵活的运动体验。"
    },
    overview: {
      en: "KAKA mini Fitness Cabins explores how exercise equipment, private space, and service touchpoints can be reorganized into a compact fitness unit for everyday use.",
      zh: "KAKA mini 健身舱探索如何将运动设备、私密空间与服务触点整合为紧凑的日常健身单元。"
    },
    process: {
      en: "The project develops from lifestyle and campus fitness scenarios into cabin form, spatial layout, equipment arrangement, interface design, and modular expansion logic.",
      zh: "项目从生活节奏与校园运动场景出发，推演健身舱形态、内部空间布局、器械组织、交互界面与模块化拓展方式。"
    },
    outcome: {
      en: "The final concept presents a bright, recognizable modular cabin system that supports lightweight, accessible, and repeatable fitness experiences.",
      zh: "最终方案形成了一套高识别度的模块化健身舱系统，支持轻量、可达、可复制的日常运动体验。"
    },
    gallery: [
      {
        image: "/images/kaka/01.png",
        title: { en: "Compact Cabin System", zh: "紧凑舱体系统" },
        description: {
          en: "The cabin is designed as a compact fitness unit that can be placed in campuses, offices, or shared residential spaces.",
          zh: "舱体被设计为紧凑的健身单元，可进入校园、办公区或共享居住空间。"
        }
      },
      {
        image: "/images/kaka/02.png",
        title: { en: "Interior Exercise Layout", zh: "内部运动布局" },
        description: {
          en: "The interior layout organizes equipment, posture space, lighting, and interface touchpoints to support short exercise sessions.",
          zh: "内部布局整合器械、姿态空间、照明与界面触点，服务短时日常运动。"
        }
      },
      {
        image: "/images/kaka/03.png",
        title: { en: "Service Touchpoints", zh: "服务触点" },
        description: {
          en: "Reservation, access, guidance, and maintenance are considered as part of the product experience.",
          zh: "预约、进入、引导与维护被纳入产品体验本身。"
        }
      },
      {
        image: "/images/kaka/04.png",
        title: { en: "Modular Deployment", zh: "模块化部署" },
        description: {
          en: "The system can scale through repeated modules while keeping a recognizable service identity.",
          zh: "系统可以通过重复模块进行扩展，同时保持清晰的服务识别度。"
        }
      },
      {
        image: "/images/kaka/05.png",
        title: { en: "Use Scenario", zh: "使用场景" },
        description: {
          en: "The concept supports lightweight exercise moments that fit between study, work, and daily routines.",
          zh: "概念支持嵌入学习、工作与日常节奏之间的轻量运动时刻。"
        }
      },
      {
        image: "/images/kaka/06.png",
        title: { en: "Cabin Experience", zh: "舱内体验" },
        description: {
          en: "The visual and spatial system aims to make compact exercise feel approachable, private, and repeatable.",
          zh: "视觉与空间系统让紧凑健身体验更易接近、更具私密性，也更容易被重复使用。"
        }
      }
    ],
    video: "/videos/kaka/demo.mp4",
    videoHeading: {
      en: "A compact fitness service, shown through space, module, and use.",
      zh: "以空间、模块与使用场景，呈现微型健身服务。"
    }
  },
  {
    slug: "hoi-ankle-brace",
    title: { en: "HOI Ankle Brace", zh: "HOI 霍依踝带" },
    subtitle: { en: "ACL Recovery Guidance Device", zh: "ACL 术后早期康复辅助设备" },
    year: "2024",
    category: [
      { en: "Medical Product", zh: "医疗产品" },
      { en: "Wearable Design", zh: "可穿戴设计" },
      { en: "Rehabilitation", zh: "康复辅助" }
    ],
    coverImage: "/images/hoi/cover.png",
    coverVideo: "/videos/hoi/demo.mp4",
    description: {
      en: "A wearable ankle guidance system designed to support early ACL recovery through clearer posture feedback and daily rehabilitation cues.",
      zh: "一套面向 ACL 术后早期康复的踝部引导系统，通过姿态反馈与日常提示支持更安全的恢复过程。"
    },
    overview: {
      en: "HOI studies how rehabilitation feedback can become more intuitive, wearable, and emotionally approachable for patients recovering at home.",
      zh: "HOI 研究康复反馈如何变得更直观、更可穿戴，也更适合居家恢复中的患者使用。"
    },
    process: {
      en: "The design process covers ankle posture analysis, strap structure, sensing placement, feedback timing, and medical-product expression.",
      zh: "设计过程覆盖踝部姿态分析、绑带结构、传感器位置、反馈节奏与医疗产品语义。"
    },
    outcome: {
      en: "The final concept combines a supportive ankle brace, feedback module, and recovery guidance system for early rehabilitation.",
      zh: "最终概念结合支撑性踝带、反馈模块与康复引导系统，服务术后早期的日常恢复。"
    },
    gallery: [
      {
        image: "/images/hoi/01.png",
        title: { en: "Brace Structure", zh: "踝带结构" },
        description: {
          en: "The brace structure balances support, adjustability, and daily wearability for early recovery conditions.",
          zh: "踝带结构在支撑性、可调节性与日常佩戴之间取得平衡，适配术后早期恢复场景。"
        }
      },
      {
        image: "/images/hoi/02.png",
        title: { en: "Guidance Feedback", zh: "引导反馈" },
        description: {
          en: "Feedback is designed to be direct and understandable, helping users identify safer movement ranges.",
          zh: "反馈方式强调直接、易理解，帮助使用者识别更安全的活动范围。"
        }
      },
      {
        image: "/images/hoi/03.png",
        title: { en: "Recovery Scenario", zh: "康复场景" },
        description: {
          en: "The product is positioned for everyday recovery moments, bridging clinical instruction and home practice.",
          zh: "产品面向日常康复时刻，连接临床指导与居家练习。"
        }
      },
      {
        image: "/images/hoi/04.png",
        title: { en: "Product Detail", zh: "产品细节" },
        description: {
          en: "Material transitions and module placement make the product feel precise while staying soft enough for the body.",
          zh: "材质过渡与模块位置让产品保持精确感，同时保留贴近身体的柔和性。"
        }
      },
      {
        image: "/images/hoi/05.png",
        title: { en: "System Experience", zh: "系统体验" },
        description: {
          en: "The system considers wearing, sensing, feedback, and progress review as one continuous rehabilitation experience.",
          zh: "系统将穿戴、感知、反馈与进度回顾视为一套连续的康复体验。"
        }
      },
      {
        image: "/images/hoi/06.png",
        title: { en: "Visual Identity", zh: "视觉识别" },
        description: {
          en: "The visual direction avoids a cold medical tone and instead creates a clearer, calmer recovery companion.",
          zh: "视觉方向避免冰冷医疗感，转向更清晰、更平和的康复陪伴感。"
        }
      }
    ],
    video: "/videos/hoi/demo.mp4",
    videoHeading: {
      en: "Wearable rehabilitation guidance, from body feedback to daily recovery.",
      zh: "从身体反馈到日常恢复，呈现可穿戴康复引导体验。"
    }
  }
];

export function getWorkBySlug(slug: string) {
  return works.find((work) => work.slug === slug);
}
