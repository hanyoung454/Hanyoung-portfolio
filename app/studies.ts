type Pair = [string, string];
type Study = {
  intro: Pair;
  tools: string[];
  steps: Pair[];
  result: Pair;
  caption: Pair;
  image?: string;
  bars?: [string, string, number][];
};
export const studies: Record<string, Study> = {
  bike: {
    intro: [
      "아침과 저녁에 대여가 몰리는 대여소를 따로 묶으면 예측이 더 정확해질까요? 서울 대여소 1,938곳의 다음 날 시간별 대여 건수를 예측했습니다.",
      "Does grouping stations by morning and evening peaks improve next-day hourly forecasts? We tested this across 1,938 Seoul bike stations.",
    ],
    tools: ["LSTM", "Transformer", "SARIMA", "LightGBM"],
    steps: [
      [
        "팀에서 수집·검증한 대여 기록을 바탕으로 전체 대여소를 한 번에 예측하는 방식과 두 군집으로 나누는 방식을 비교했습니다.",
        "Compared citywide and two-cluster forecasts using the team’s validated rental records.",
      ],
      [
        "요일과 시간대별 대여 비중으로 예측값을 대여소에 배분하고, 2026년 6월에 기록이 있는 910,747개 관측값으로 평균 절대 오차(MAE)를 계산했습니다.",
        "Allocated forecasts by weekday and hour, then measured mean absolute error (MAE) on 910,747 recorded station-hours in June 2026.",
      ],
    ],
    result: [
      "두 군집을 사용한 LSTM의 MAE가 1.6063건으로 가장 낮았습니다. 군집을 쓰지 않은 LSTM의 1.6091건보다 약 0.18% 개선됐습니다. 여섯 모델 중 LSTM과 Transformer에서만 오차가 줄었습니다.",
      "Two-cluster LSTM achieved the lowest MAE at 1.6063 rentals, down 0.18% from 1.6091. Only LSTM and Transformer improved with clustering among six models.",
    ],
    caption: [
      "6월 시간대별 평균 대여 건수와 LSTM 예측값",
      "June hourly means and LSTM predictions",
    ],
    image: "/lstm.png",
  },
  ess: {
    intro: [
      "전력 사용 패턴이 다른 세 공장의 에너지 저장 장치(ESS)를 하나의 모델로 제어해 전기요금을 줄이는 팀 프로젝트입니다.",
      "A shared controller schedules battery charging and discharging to reduce electricity bills across three factories with different loads.",
    ],
    tools: ["MLP-PPO", "Ridge", "GAE", "Behavior Cloning"],
    steps: [
      [
        "시간대별 요금과 최대 전력 수요를 함께 고려한 충·방전 규칙을 만들고, 모델이 이 규칙을 모방하도록 학습했습니다.",
        "Combined time-of-use pricing with peak shaving and trained the initial policy to imitate this rule.",
      ],
      [
        "부하 예측값과 배터리 잔량을 입력해 PPO로 정책을 개선했습니다. 2012~2013년 데이터로 학습한 뒤 2014년 한 해의 요금을 계산했습니다.",
        "Refined the policy with PPO using load forecasts and battery state. Trained on 2012–13 and simulated bills for 2014.",
      ],
    ],
    result: [
      "ESS가 없을 때보다 연간 요금을 1억 9,740만 원(1.110%) 절감했습니다. 시간대별 요금 규칙보다 1,120만 원을 더 절감했지만, B공장에서는 혼합 규칙이 PPO보다 효과적이었습니다.",
      "Simulated annual savings reached ₩197.4 million (1.110%), ₩11.2 million above the time-of-use rule. The blended rule still performed better at factory B.",
    ],
    caption: [
      "2014년 공장별 전기요금 절감률",
      "Electricity bill savings by factory in 2014",
    ],
    image: "/savings.png",
  },
  agent: {
    intro: [
      "사용자의 목표와 이전 행동, 현재 화면의 HTML을 바탕으로 웹 에이전트의 다음 행동을 예측하는 경진대회 프로젝트입니다. 예를 들어 출발지가 이미 입력돼 있다면 도착지 입력란을 찾아 ‘Oslo’를 입력해야 합니다.",
      "This competition project predicts the next web action from a goal, previous actions and page HTML. For example, once the origin is set, the agent must find the destination field and type Oslo.",
    ],
    tools: ["Python", "DeBERTa", "BGE", "Llama", "WebLlama", "SFT", "Node.js"],
    steps: [
      [
        "DeBERTa가 화면 요소 하나를 고르면 Llama가 행동과 입력값을 생성하도록 했습니다. 이 방식에서는 첫 단계에서 잘못 고른 요소를 바꿀 수 없었습니다.",
        "DeBERTa picked one element and Llama generated the action and value. An incorrect initial selection could not be revised.",
      ],
      [
        "첫 선택을 수정할 수 있도록 DeBERTa 또는 BGE로 후보를 3개나 5개로 좁힌 뒤 Llama가 그중에서 대상을 다시 선택하도록 했습니다.",
        "DeBERTa or BGE shortlisted three or five elements so Llama could reconsider the target while predicting the action and value.",
      ],
      [
        "WebLlama에는 요소마다 짧은 번호를 부여해 대상·행동·값을 함수 호출 하나로 생성하도록 했습니다. 미세조정 과정에서 숫자 토큰의 가중치를 높이는 실험도 진행했습니다.",
        "WebLlama generated the target, action and value in one function call using short element IDs. Fine-tuning experiments also tested higher weights for numeric tokens.",
      ],
    ],
    result: [
      "세 방식의 최종 행동 정확도를 같은 조건에서 비교할 기록은 부족했습니다. 아래 그래프는 별도로 구현한 경량 모델의 후보 검색 결과입니다. 학습에 쓰지 않은 16개 사이트의 요청 911건 중 평균 퍼셉트론은 714건에서 정답을 상위 5개 안에 포함했습니다. 단어 일치도 기준보다 283건 더 찾아 적중률이 47.31%에서 78.38%로 높아졌습니다.",
      "Comparable final action scores were unavailable for the three approaches. The chart evaluates a separate lightweight retrieval model on 911 requests from 16 unseen sites. The averaged perceptron found the target in the top five for 714 requests, 283 more than word overlap, raising Recall@5 from 47.31% to 78.38%.",
    ],
    caption: [
      "정답 요소가 상위 5개 후보에 포함된 비율 (Recall@5)",
      "Top-five element retrieval (Recall@5)",
    ],
    bars: [
      ["입력 순서", "Input order", 34.36],
      ["단어 일치도", "Word overlap", 47.31],
      ["평균 퍼셉트론", "Perceptron", 78.38],
    ],
  },
  car: {
    intro: [
      "도로와 주차장 사진에서 차량을 찾고, 외형이 비슷한 자동차의 제조사와 모델명을 구별하는 웹 앱입니다.",
      "A web app locates a car in a street or parking lot photo and identifies its make and model.",
    ],
    tools: ["YOLOv8n", "EfficientNetV2-S", "Streamlit", "Adam"],
    steps: [
      [
        "차량 이미지 283,394장을 160개 차종과 연결하고 차종별 비율을 유지해 학습용 80%, 검증용 20%로 나눴습니다.",
        "Matched 283,394 images to 160 classes and made a stratified 80/20 training and validation split.",
      ],
      [
        "Streamlit에 사진을 올리면 YOLOv8n이 차량 영역을 찾고 EfficientNetV2-S가 잘라낸 이미지에서 차종을 예측하도록 연결했습니다.",
        "Connected Streamlit uploads to YOLOv8n detection and EfficientNetV2-S classification on cropped vehicles.",
      ],
    ],
    result: [
      "분류 모델의 검증 정확도는 91.83%로 목표인 90%를 넘었습니다. 차종별 F1을 같은 비중으로 평균한 Macro F1은 0.75였고, 사진이 부족한 차종에서 오류가 집중됐습니다. 차량 탐지를 포함한 앱 전체 성능은 별도로 측정하지 않았습니다.",
      "Classifier validation accuracy exceeded the 90% target at 91.83%. Macro F1 was 0.75, with errors concentrated in rare classes. End-to-end app accuracy was not measured.",
    ],
    caption: [
      "차종 분류 정확도 목표와 검증 결과",
      "Classification accuracy target and validation result",
    ],
    bars: [
      ["목표", "Target", 90],
      ["검증 정확도", "Validation", 91.83],
    ],
  },
  portfolio: {
    intro: [
      "인공지능 프로젝트의 실험 과정과 결과를 한눈에 볼 수 있도록 만든 개인 웹사이트입니다. 관심 있는 프로젝트를 열어 그래프와 기술을 살펴보고 GitHub에서 원본 코드를 확인할 수 있습니다.",
      "I built this site to share the process and results behind my AI projects. Each project pairs a short report with a link to its source code.",
    ],
    tools: ["Next.js", "React", "TypeScript", "CSS", "GitHub API", "Vercel"],
    steps: [
      [
        "프로젝트 기본 정보와 상세 보고서를 분리하고, 카드와 팝업에서 같은 프로젝트 식별자를 사용해 연결했습니다.",
        "I separated card data from full reports and linked them through a shared project slug.",
      ],
      [
        "화면 너비에 따라 카드가 3열에서 1열까지 바뀌도록 구성하고, 한국어와 영어, 밝은 테마와 어두운 테마를 선택할 수 있게 했습니다.",
        "I built a responsive grid with one to three columns and added Korean, English, light and dark modes.",
      ],
      [
        "GitHub 응답을 기다리는 동안 저장된 공개 데이터를 먼저 표시하고, 최신 활동을 받아오면 화면을 갱신하도록 구현했습니다.",
        "I render a saved GitHub snapshot first and refresh the activity section when the API responds.",
      ],
    ],
    result: [
      "다섯 프로젝트의 소개, 사용 기술, 진행 과정과 결과를 한 페이지에서 확인할 수 있습니다. 보고서를 닫으면 보던 카드로 돌아가고, 각 프로젝트의 README와 배포 사이트로 바로 이동할 수 있습니다.",
      "Visitors can browse five reports without leaving the page, return to the selected card and follow links to GitHub or the live portfolio.",
    ],
    caption: ["포트폴리오 첫 화면과 프로필 영역", "Portfolio home and profile"],
    image: "/portfolio-cover.png",
  },
};
