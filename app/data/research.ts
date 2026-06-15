import type { LocalizedText } from "./site";

export type ResearchStatus = "published" | "under-review";

export type ResearchItem = {
  slug: string;
  title: LocalizedText;
  venue: string;
  year: string;
  status: ResearchStatus;
  authors: string;
  role: LocalizedText;
  tags: LocalizedText[];
  abstract: LocalizedText;
  contributions: LocalizedText[];
  pdf?: string;
  heroImage?: string;
  poster?: string;
  coverImage?: string;
};

export const researchItems: ResearchItem[] = [
  {
    slug: "sensible-guest",
    title: {
      en: '"Not Just a Tool, But a Sensible Guest": Exploring the Contextual Boundaries of Social Robots in Older Adults\' Communities',
      zh: "“Not Just a Tool, But a Sensible Guest”：探索老年社区中社交机器人的情境边界"
    },
    venue: "CHI 2026",
    year: "2026",
    status: "published",
    authors: "He Li*; Yuzhe Lin*; Tongxin Sun; Xun Gao\n(* equal contribution)",
    role: {
      en: "Research through design, interaction prototyping, visual system",
      zh: "设计研究、交互原型、视觉系统"
    },
    tags: [
      { en: "HCI", zh: "HCI" },
      { en: "Human-AI Interaction", zh: "人机智能交互" },
      { en: "Published", zh: "已发表" }
    ],
    abstract: {
      en: "Social robots are increasingly recognized as promising agents to support aging-in-place. However, existing research primarily focuses on dyadic companionship or functional assistance, often overlooking how robots should navigate the complex contextual boundaries within shared community spaces—specifically, when to enter and when to exit social situations. We conducted a participatory design workshop with 20 community-dwelling older adults to explore their perceptions of social robots in a communal context. Our findings reveal that participants expressed skepticism regarding the functional redundancy of purely utilitarian robots compared to existing tools, yet demonstrated a strong desire for ambient liveliness and the robot’s role as a social catalyst. Participants perceived robots not merely as tools, but as social actors whose presence must be negotiated. We propose design implications based on the “Robot as a Guest” metaphor, enabling robots to recognize contextual boundaries to respect older adults’ autonomy while mitigating social isolation.",
      zh: "Social robots are increasingly recognized as promising agents to support aging-in-place. However, existing research primarily focuses on dyadic companionship or functional assistance, often overlooking how robots should navigate the complex contextual boundaries within shared community spaces—specifically, when to enter and when to exit social situations. We conducted a participatory design workshop with 20 community-dwelling older adults to explore their perceptions of social robots in a communal context. Our findings reveal that participants expressed skepticism regarding the functional redundancy of purely utilitarian robots compared to existing tools, yet demonstrated a strong desire for ambient liveliness and the robot’s role as a social catalyst. Participants perceived robots not merely as tools, but as social actors whose presence must be negotiated. We propose design implications based on the “Robot as a Guest” metaphor, enabling robots to recognize contextual boundaries to respect older adults’ autonomy while mitigating social isolation."
    },
    contributions: [
      {
        en: "Frames interaction as a situated relationship rather than a purely functional exchange.",
        zh: "将交互理解为一种处于具体情境中的关系，而不只是功能交换。"
      },
      {
        en: "Connects field observations, prototyping, and academic argument into a coherent research artifact.",
        zh: "把场域观察、原型验证与学术论证整合为完整的研究产物。"
      },
      {
        en: "Uses restrained visual materials to support a publication-facing research narrative.",
        zh: "以克制的视觉材料支撑面向发表的研究叙事。"
      }
    ],
    pdf: "/research/sensible-guest/paper.pdf",
    heroImage: "/research/sensible-guest/hero.png",
    poster: "/research/sensible-guest/poster.png",
    coverImage: "/research/sensible-guest/cover.png"
  },
  {
    slug: "vr-econch",
    title: {
      en: "Designing a Breath-Driven Tangible VR System Based on Music Therapy with Older Adults and Stakeholders in CCRC",
      zh: "Designing a Breath-Driven Tangible VR System Based on Music Therapy with Older Adults and Stakeholders in CCRC"
    },
    venue: "UbiComp / ISWC",
    year: "2026",
    status: "under-review",
    authors: "Tongxin Sun*; Xingyu Zhou*; He Li; Xiaofan Ma; Mingqi Wang; Jeung Jihong\n(* equal contribution)",
    role: {
      en: "Embodied interaction concept, system scenario, research visualization",
      zh: "具身交互概念、系统场景、研究可视化"
    },
    tags: [
      { en: "Ubiquitous Computing", zh: "泛在计算" },
      { en: "Embodied Interaction", zh: "具身交互" },
      { en: "Under Review", zh: "审核中" }
    ],
    abstract: {
      en: "Music holds therapeutic value for older adults not as content to consume, but as a medium for creative self-expression. Yet existing digital tools rarely afford older adults the role of active musical agent, prioritizing measurable outcomes over the expressive and relational qualities that make music meaningful. We present Sound Island, a breath-driven virtual reality system grounded in ambient biofeedback and somaesthetic design. A tangible electronic conch serves as the primary expressive input, supporting embodied musical expression, with therapist-guided personalization accommodating individual needs and abilities. The experience unfolds through progressively staged phases, from receptive attunement anchored in personalized music memories to expressive breath performance, mediated by a safe room that supports gradual transition between physical and virtual space. Developed through longitudinal participatory design with older residents, music therapists, and care staff at a CCRC, we present the system architecture, interaction design, and inclusive design decisions, and outline directions for future evaluation.",
      zh: "Music holds therapeutic value for older adults not as content to consume, but as a medium for creative self-expression. Yet existing digital tools rarely afford older adults the role of active musical agent, prioritizing measurable outcomes over the expressive and relational qualities that make music meaningful. We present Sound Island, a breath-driven virtual reality system grounded in ambient biofeedback and somaesthetic design. A tangible electronic conch serves as the primary expressive input, supporting embodied musical expression, with therapist-guided personalization accommodating individual needs and abilities. The experience unfolds through progressively staged phases, from receptive attunement anchored in personalized music memories to expressive breath performance, mediated by a safe room that supports gradual transition between physical and virtual space. Developed through longitudinal participatory design with older residents, music therapists, and care staff at a CCRC, we present the system architecture, interaction design, and inclusive design decisions, and outline directions for future evaluation."
    },
    contributions: [
      {
        en: "Explores a tangible metaphor for sensing, listening, and acting in virtual space.",
        zh: "探索一种用于虚拟空间中感知、倾听与行动的实体化隐喻。"
      },
      {
        en: "Builds a visual research system that connects scenario, artifact, and interaction flow.",
        zh: "建立连接场景、物件与交互流程的研究视觉系统。"
      },
      {
        en: "Positions speculative prototyping as a way to discuss future embodied interfaces.",
        zh: "以推测性原型讨论未来具身界面的可能性。"
      }
    ],
    pdf: "/research/vr-econch/paper.pdf",
    heroImage: "/research/vr-econch/hero.png",
    coverImage: "/research/vr-econch/cover.png"
  },
  {
    slug: "connection",
    title: {
      en: "Not Conversation, but Connection: Designing a Portable Social-Catalyst Robot for Migrant Older Adults",
      zh: "Not Conversation, but Connection：为流动老年人设计便携式社交催化机器人"
    },
    venue: "CSCW 2026",
    year: "2026",
    status: "under-review",
    authors: "Yuzhe Lin*; He Li*; Tongxin Sun; Xun Gao\n(* equal contribution)",
    role: {
      en: "Concept development, design research framing",
      zh: "概念发展、设计研究框架"
    },
    tags: [
      { en: "CSCW", zh: "CSCW" },
      { en: "Social Computing", zh: "社会计算" },
      { en: "Under Review", zh: "审核中" }
    ],
    abstract: {
      en: "As intergenerational mobility and urban relocation increase, many migrant older adults remain deeply involved in family caregiving while struggling to build natural, low-pressure social connections in new communities. This early-stage design study explores opportunities for designing social robots to support migrant older adults’ community connectedness through multi-sited community observations, key-informant interviews, and everyday observation notes. We found that migrant older adults’ community participation often occurs in “social gaps” outside formal activities; everyday third-party objects such as dogs, plush toys, and new phones can trigger shared attention, lightweight comments, and brief exchanges through their visibility, commentability, and responsiveness; and such interactions are low-commitment and can naturally fade as situations change. We propose reframing community social robots as “affective third-party objects”: rather than proactive conversational agents, they can act as portable, commentable, and withdrawable social catalysts that create mild social friction through passive attraction and help migrant older adults enter real community relationships more naturally.",
      zh: "As intergenerational mobility and urban relocation increase, many migrant older adults remain deeply involved in family caregiving while struggling to build natural, low-pressure social connections in new communities. This early-stage design study explores opportunities for designing social robots to support migrant older adults’ community connectedness through multi-sited community observations, key-informant interviews, and everyday observation notes. We found that migrant older adults’ community participation often occurs in “social gaps” outside formal activities; everyday third-party objects such as dogs, plush toys, and new phones can trigger shared attention, lightweight comments, and brief exchanges through their visibility, commentability, and responsiveness; and such interactions are low-commitment and can naturally fade as situations change. We propose reframing community social robots as “affective third-party objects”: rather than proactive conversational agents, they can act as portable, commentable, and withdrawable social catalysts that create mild social friction through passive attraction and help migrant older adults enter real community relationships more naturally."
    },
    contributions: [
      {
        en: "Studies connection through a social computing lens.",
        zh: "从社会计算视角研究连接关系。"
      },
      {
        en: "Links interaction concepts with collaborative and relational contexts.",
        zh: "将交互概念与协作、关系性场景连接起来。"
      },
      {
        en: "Keeps the presentation deliberately textual and paper-forward.",
        zh: "以论文文本为核心，保持克制、学术导向的呈现。"
      }
    ],
    pdf: "/research/connection/paper.pdf"
  },
  {
    slug: "qualia-paper",
    title: {
      en: "Echoes in the Atmosphere: Human-AI Co-Production of Poetic Traces for Place-Based Shared Affect",
      zh: "Echoes in the Atmosphere：面向地点共享情感的人机协作诗性痕迹生成"
    },
    venue: "CSCW 2026",
    year: "2026",
    status: "under-review",
    authors: "He Li",
    role: {
      en: "Research through design, prototype system, paper narrative",
      zh: "设计研究、原型系统、论文叙事"
    },
    tags: [
      { en: "HCI", zh: "HCI" },
      { en: "Memory & Place", zh: "记忆与地点" },
      { en: "Under Review", zh: "审核中" }
    ],
    abstract: {
      en: "Public-space experiences are often preserved through photos, videos, and location records, yet these records rarely convey why someone paused, how they felt in that place, or how such feelings might persist. This paper presents QUALIA, a physical-digital research probe that explores how fleeting personal qualia in specific places can be transformed into AI-generated poetic traces that strangers may read, complete, and reinterpret. Users briefly stop at a site and whisper their feelings; the system combines this expression with situated cues to generate an anonymous poetic trace, which is then left on a Collective Resonance Map. Drawing on early research and a preliminary field test, we found that visual records support event recall but often fail to restore atmosphere and meaning; the physical probe shifts recording from rapid capture toward active pausing and expression; and anonymous poetic traces allow later visitors to sense fragments of strangers’ experiences in the same place. We discuss how AI can mediate affective translation, turning private qualia into socially circulating place traces and enabling a lightweight, asynchronous form of place-based shared affect.",
      zh: "Public-space experiences are often preserved through photos, videos, and location records, yet these records rarely convey why someone paused, how they felt in that place, or how such feelings might persist. This paper presents QUALIA, a physical-digital research probe that explores how fleeting personal qualia in specific places can be transformed into AI-generated poetic traces that strangers may read, complete, and reinterpret. Users briefly stop at a site and whisper their feelings; the system combines this expression with situated cues to generate an anonymous poetic trace, which is then left on a Collective Resonance Map. Drawing on early research and a preliminary field test, we found that visual records support event recall but often fail to restore atmosphere and meaning; the physical probe shifts recording from rapid capture toward active pausing and expression; and anonymous poetic traces allow later visitors to sense fragments of strangers’ experiences in the same place. We discuss how AI can mediate affective translation, turning private qualia into socially circulating place traces and enabling a lightweight, asynchronous form of place-based shared affect."
    },
    contributions: [
      {
        en: "Translates a design system into a research question around affective memory.",
        zh: "将设计系统转译为关于情绪记忆的研究问题。"
      },
      {
        en: "Connects artifact, mobile archive, and collective resonance as one HCI system.",
        zh: "把实体物件、移动档案与集体共鸣组织为一套 HCI 系统。"
      },
      {
        en: "Keeps poetic interaction grounded in human value and public experience.",
        zh: "让诗性交互始终落在人类价值与公共体验之中。"
      }
    ],
    pdf: "/research/qualia-paper/paper.pdf",
    coverImage: "/images/qualia/cover.png"
  }
];

export const selectedResearch = researchItems.slice(0, 4);

export function getResearchBySlug(slug: string) {
  return researchItems.find((item) => item.slug === slug);
}
