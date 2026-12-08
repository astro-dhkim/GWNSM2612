// 행사마다 고유한 eventId를 사용하세요. 같은 행사 중에는 변경하지 마세요.
globalThis.SANTA_EVENT = {
  eventId: "santa-science-demo",
  title: "산타의 비밀 수사 파일",
  intro: "전시실에 흩어진 여섯 개의 생명 신호를 찾아\n크리스마스의 불빛을 되살려 주세요.",
  storyTitle: "사라진 크리스마스의 불빛",
  story: [
    "크리스마스 전날 밤, 산타의 썰매를 움직이는 여섯 개의 생명 신호가 사라졌어요. 신호가 마지막으로 감지된 곳은 과학관의 세 전시실이에요.",
    "확대 사진과 힌트를 보고 실제 전시물을 찾아보세요. 정답을 입력할 때마다 생명 신호 하나가 돌아옵니다.",
    "사라진 여섯 신호를 모두 모아 크리스마스 불빛을 되살려 주세요!"
  ],
  sampleNotice: "",
  cover: "./assets/santa-wide.jpg",
  missions: [
    {
      id: "snow", signal: { name: "빨간", color: "#ff7379" }, zone: "그 약 알고 먹나요",
      zoneLabel: "첫 번째 수사 파일", title: "알록달록한 조각의 비밀",
      image: "./assets/mission-01.jpg", alt: "주황색, 노란색, 회색, 파란색 모형 조각이 맞닿은 부분",
      prompt: "알록달록한 조각들이 보여 주는 약의 이름은 무엇일까요?",
      hint: "음식물을 분해하는 효소처럼, 소화를 돕는 여러 성분을 조각마다 다른 색으로 표시했어요.",
      answers: ["복합소화제", "소화제", "복합소화제 구성요소 모식도"],
      note: "이 전시물은 복합소화제에 들어가는 여러 성분과 각 성분의 역할을 색깔 조각으로 보여 줘요."
    },
    {
      id: "hive", signal: { name: "주황색", color: "#ff9b5d" }, zone: "그 약 알고 먹나요",
      zoneLabel: "두 번째 수사 파일", title: "가운데 홈의 비밀",
      image: "./assets/mission-02.jpg", alt: "가운데에 홈이 있는 밝은 베이지색 모형의 확대 사진",
      prompt: "가운데에 홈이 있는 이 모형은 어떤 형태의 약을 보여 줄까요?",
      hint: "가루나 물약과 달리, 한 알씩 입으로 먹을 수 있게 만든 형태예요.",
      answers: ["알약", "정제"],
      note: "알약은 일정한 양의 약을 한 알씩 먹기 편하게 만든 형태예요."
    },
    {
      id: "amethyst", signal: { name: "노란", color: "#ffd659" }, zone: "바이오코드",
      zoneLabel: "세 번째 수사 파일", title: "몸속 신호의 비밀",
      image: "./assets/mission-03.jpg", alt: "연노란색 모형 조각 사이로 파란 부분이 드러난 확대 사진",
      prompt: "우리 몸에서 신호를 주고받는 이 세포의 이름은 무엇일까요?",
      hint: "뜨거운 물에 손이 닿으면, ‘뜨겁다’는 신호를 척수와 뇌에 전하는 세포가 있어요.",
      answers: ["뉴런", "신경세포", "뉴런의 구조", "neuron"],
      note: "감각 뉴런은 자극을 척수와 뇌에 알리고, 운동 뉴런은 근육으로 신호를 보내요. 중간 뉴런은 그 사이에서 정보를 전달해요."
    },
    {
      id: "fossil", signal: { name: "초록색", color: "#77e2a1" }, zone: "바이오코드",
      zoneLabel: "네 번째 수사 파일", title: "염색체 끝의 비밀",
      image: "./assets/mission-04.jpg", alt: "파란색 구슬과 막대, 꼬인 띠가 보이는 모형의 확대 사진",
      prompt: "염색체의 끝을 보호하는 부분을 무엇이라고 부를까요?",
      hint: "신발 끈 끝의 마개처럼 염색체 끝을 보호해요. 많은 세포에서 분열이 반복되면 이 부분이 짧아져요.",
      answers: ["텔로미어", "telomere", "telomeres"],
      note: "텔로미어는 염색체 끝에 있는 반복 DNA로, 염색체의 끝을 보호하는 역할을 해요."
    },
    {
      id: "iris", signal: { name: "파란", color: "#78caff" }, zone: "메디컬코드",
      zoneLabel: "다섯 번째 수사 파일", title: "일상에 숨은 단서",
      image: "./assets/mission-05.jpg", alt: "불판 위에 알록달록한 꼬치가 놓인 그림의 확대 사진",
      prompt: "암을 일으킬 수 있는 물질을 무엇이라고 부를까요?",
      hint: "‘암이 생긴다’는 뜻의 두 글자와 ‘물질’을 합쳐 만든 말이에요.",
      answers: ["발암물질", "발암성 물질", "carcinogen"],
      note: "이 전시는 담배 연기 속 일부 성분처럼 일상에서 접할 수 있는 발암물질을 소개해요."
    },
    {
      id: "circuit", signal: { name: "보라색", color: "#c39aff" }, zone: "메디컬코드",
      zoneLabel: "여섯 번째 수사 파일", title: "공기 흐름의 비밀",
      image: "./assets/mission-06.jpg", alt: "타일 바닥 위에 놓인 흰색 병원 침대 모형의 확대 사진",
      prompt: "공기를 타고 감염이 퍼지는 것을 줄이기 위해 만든 이 병실의 이름은 무엇일까요?",
      hint: "병실 안의 공기 압력이 복도보다 낮아서 공기가 복도에서 병실 안쪽으로 흘러요.",
      answers: ["음압격리병실", "음압병실", "음압격리실", "negative pressure isolation room"],
      note: "음압격리병실은 공기가 복도에서 병실 쪽으로 흐르게 해 병실 안의 공기가 복도로 퍼지는 것을 줄여요."
    }
  ]
};