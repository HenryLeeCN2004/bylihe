export type Language = "en" | "zh";

export type LocalizedText = {
  en: string;
  zh: string;
};

export function t(text: LocalizedText, language: Language) {
  return text[language];
}

export const siteCopy = {
  nav: {
    work: { en: "Work", zh: "作品" },
    research: { en: "Research", zh: "研究" },
    about: { en: "About", zh: "关于" },
    contact: { en: "Contact", zh: "联系" }
  },
  hero: {
    kicker: { en: "Henry Lee / 李赫", zh: "Henry Lee / 李赫" },
    title: { en: "Henry\nLee", zh: "Henry\nLee" },
    disciplines: {
      en: "Product Design / HCI / AI Research / Film & Photography",
      zh: "产品设计 / HCI / AI 研究 / 影像与摄影"
    },
    statement: {
      en: "Designing poetic interactions between people, objects, and intelligent systems.",
      zh: "让人与物、智能系统之间的互动，更自然，也更有诗意。"
    },
    viewWork: { en: "View Work", zh: "查看作品" },
    viewResearch: { en: "View Research", zh: "查看研究" }
  },
  home: {
    selectedWorks: { en: "Selected Works", zh: "精选作品" },
    allWorks: { en: "All Works", zh: "全部作品" },
    selectedHeading: {
      en: "Product thinking, quiet systems, visual memory.",
      zh: "以产品思考，连接感知、智能与记忆。"
    },
    selectedResearch: { en: "Selected Research", zh: "精选研究" },
    researchHeading: {
      en: "Questions, prototypes, evidence.",
      zh: "问题、原型与证据。"
    },
    practice: { en: "Practice", zh: "实践" },
    practiceLines: [
      {
        en: "HCI research shaped into tangible product experiences.",
        zh: "把 HCI 研究，转化为可触摸、可使用、可感知的产品体验。"
      },
      {
        en: "AI-mediated interaction with emotional restraint and clear human value.",
        zh: "让 AI 参与交互，却始终服务于清晰的人与情绪。"
      },
      {
        en: "Industrial design, sketching, and cinematic image-making as one continuous practice.",
        zh: "从工业设计草图到影像叙事，延展同一种对形态、节奏与氛围的判断。"
      }
    ],
    about: { en: "About", zh: "关于" },
    aboutBody: {
      en: "Henry Lee / 李赫 is an industrial designer and HCI designer exploring product design, AI-mediated interaction, speculative objects, and cinematic visual storytelling.",
      zh: "Henry Lee / 李赫是一名工业设计与 HCI 设计师，关注产品设计、AI 介入的交互关系、推测性物件，以及具有电影感的视觉叙事。"
    }
  },
  footer: {
    label: { en: "Contact", zh: "联系" },
    heading: {
      en: "Let's build something precise, poetic, and intelligent.",
      zh: "一起创造更精准、更克制，也更有温度的体验。"
    }
  },
  detail: {
    back: { en: "Back", zh: "Back" },
    caseStudy: { en: "Case Study", zh: "项目研究" },
    overview: { en: "Overview", zh: "概览" },
    process: { en: "Process", zh: "过程" },
    outcome: { en: "Outcome", zh: "成果" },
    gallery: { en: "Gallery", zh: "图集" },
    galleryHint: {
      en: "Select an image to unfold the detail behind the work.",
      zh: "点开图像，查看作品背后的细节。"
    },
    videoSection: { en: "Video Section", zh: "影像展示" },
    videoHeading: {
      en: "Motion as atmosphere, evidence, and interface.",
      zh: "让动态影像成为氛围、证据与界面的一部分。"
    },
    videoSoundHint: {
      en: "Sound on for full effect.",
      zh: "开启声音，体验完整氛围。"
    }
  }
};
