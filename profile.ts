export const profile = {
  name: "이한영",
  photo: "", // e.g. /profile.jpg in public
  phone: "010-2188-3097",
  birthday: "2002. 02. 10",
  location: ["서울시 영등포구", "Yeongdeungpo-gu, Seoul"],
  english: "HANYOUNG LEE",
  username: "hanyoung454",
  email: "5420lhy@naver.com",
  linkedin: "https://www.linkedin.com/in/hanyoung-lee-799b36459/",
  blog: "",
  resume: "",
  intro: [
    "세종대학교 인공지능학과 재학생",
    "AI undergraduate at Sejong University",
  ],
  bio: [
    "안녕하세요 세종대학교에서 인공지능을 공부하고 있는 이한영입니다.\n학교에서의 여러 수업과 각종 대회들을 통해 인공지능에 대해 연구하고 역량을 키워왔습니다.\n가장 최근 OOO에 관하여 연구하고 있습니다.",
    "Hello, I’m Hanyoung Lee, an AI student at Sejong University.\nThrough coursework and competitions, I’ve explored AI and developed my research skills.\nMy current research focuses on OOO.",
  ],
  history: [
    [
      "세종대학교 인공지능학과 · 재학 중",
      "Sejong University · Artificial Intelligence, current student",
    ],
  ],
  skills: {
    Languages: ["Python", "C", "C++"],
    "AI & ML": [
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Scikit-learn",
      "XGBoost",
    ],
    "Computer Vision": ["Ultralytics (YOLO)"],
    Database: ["MySQL", "MongoDB"],
    Frontend: ["React", "Streamlit"],
    Backend: ["Django", "Flask", "Nest.js"],
  },
};
export type Project = {
  slug: string;
  name: string;
  title: string[];
  description: string[];
  category: string;
  repository?: string;
  image: string;
  tags: string[];
  period?: string;
  role?: string[];
  demo?: string;
  markdown?: string[];
  gallery?: string[];
};
export const projects: Project[] = [
  {
    slug: "bike",
    name: "Time-Series-Analysis-of-Seoul-Public-Bike-Ttareungi-Demand",
    title: ["서울시 따릉이 수요 분석", "Seoul Bike Demand Analysis"],
    description: [
      "서울시 공공자전거 따릉이의 시간에 따른 수요 변화를 분석한 팀 프로젝트입니다.",
      "A team project exploring changes in demand for Seoul’s public bikes over time.",
    ],
    category: "Time Series",
    tags: ["Data Analysis"],
    image: "/bike.png",
  },
  {
    slug: "agent",
    name: "llm-web-agent-action-prediction",
    title: ["웹 에이전트 행동 예측", "Web Agent Action Prediction"],
    description: [
      "웹페이지에서 조작할 요소와 행동, 입력값을 예측하는 세 가지 방식을 비교했습니다.",
      "Compared three approaches to predicting the target element, action and value on a webpage.",
    ],
    category: "LLM",
    tags: ["Web Agent", "DeBERTa", "Llama", "WebLlama", "BGE"],
    image: "/agent-code.png",
  },
  {
    slug: "car",
    name: "car-classification-Full-stack",
    title: ["딥러닝 기반 차종 분류", "Vehicle Classification"],
    description: [
      "딥러닝으로 차종을 분류하고 웹 서비스의 프론트엔드와 백엔드를 구현했습니다. 160개 차종에 대한 검증 정확도는 91.83%, Macro F1은 0.75였습니다.",
      "A deep learning vehicle classifier with a full-stack web interface.",
    ],
    category: "Computer Vision",
    tags: ["Deep Learning", "Full Stack"],
    image: "/tucson.png",
  },
  {
    slug: "ess",
    name: "ESS-operations-and-maintenance",
    title: [
      "강화학습 기반 ESS 제어",
      "ESS Control with Reinforcement Learning",
    ],
    description: [
      "강화학습을 활용해 세 공장의 에너지 저장 시스템(ESS)을 제어하는 프로젝트입니다.",
      "Controlling energy storage across three plants using reinforcement learning.",
    ],
    category: "Reinforcement Learning",
    tags: ["ESS"],
    image: "/ess.png",
    repository: "https://github.com/hanyoung454/ESS-operations-and-maintenance.git",
  },
  {
    slug: "portfolio",
    name: "Hanyoung-portfolio",
    title: ["개인 포트폴리오 웹사이트", "Personal Portfolio Website"],
    description: [
      "Next.js로 프로젝트와 GitHub 활동을 한곳에 정리하고 Vercel에 배포한 개인 포트폴리오입니다.",
      "A Next.js portfolio for project reports and GitHub activity, deployed on Vercel.",
    ],
    category: "Web Development",
    tags: ["Next.js", "React", "TypeScript", "CSS", "GitHub API", "Vercel"],
    repository: "https://github.com/hanyoung454/Hanyoung-portfolio",
    demo: "https://hanyoung-portfolio.vercel.app/",
    image: "/portfolio-cover.png",
  },
];
