// 개미만평 데이터 파일
// 새 만평을 올릴 때는 아래 POSTS 배열 "맨 위"에 항목 하나만 추가하면 사이트가 자동으로 갱신됩니다.

window.SITE_CONFIG = {
  instagram: "gaemi_manpyeong",
  sisterInstagram: "haru_wiro",

  // [수익화 1] 구글 애드센스 (계정 생성 완료, 사이트 심사 전). 자동광고 코드는 index.html <head>에 들어 있음.
  // 승인 후 '디스플레이 광고 단위'를 만들어 adsenseSlot 에 슬롯 번호를 넣으면 본문 광고 영역 2곳이 켜집니다.
  adsenseClient: "ca-pub-2969253842227508",
  adsenseSlot: "",

  // [수익화 2] 쿠팡 파트너스: 승인 후 각 책의 link 를 파트너스 단축링크(https://link.coupang.com/...)로 바꿔주세요.
  coupangDisclosure: "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.",

  // [수익화 3] 후원 링크(투네이션, 토스 익명송금 등). 비워두면 버튼이 숨겨집니다.
  donateUrl: ""
};

window.POSTS = [
  {
    no: 12,
    date: "2026-12-16",
    title: "장중 4,862까지 뚝, 튕겨서 5,000 사수",
    image: "img/012.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/DhAxHX_IWFi/",
    tags: ["코스피", "외국인매도", "국내증시", "기관매수"],
    summary: "16일 코스피는 미국 근원 생산자물가 부담에 2.53% 내린 4,883.31로 출발해 장중 4,862.12까지 밀렸지만, 오전 11시 50분께 상승으로 돌아서 0.59% 오른 5,039.69에 마감했습니다. 외국인은 9,413억 원을 순매도해 9거래일 연속 매도를 이어갔고, 기관이 2,156억 원을 순매수하며 반등을 받쳤습니다. 코스닥은 1.08% 내린 732.52로 장을 마쳤습니다.",
    comment: "번지점프처럼 바닥 찍고 튕겨 올라온 하루. 코스닥 개미는 아직 거꾸로 매달려 있네요."
  },
  {
    no: 11,
    date: "2026-12-15",
    title: "외국인 8일째 팔자, 5,000선 줄다리기",
    image: "img/011.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg9y1mvosMG/",
    tags: ["코스피", "외국인매도", "국내증시", "코스닥"],
    summary: "15일 코스피는 2.36% 내린 5,010.04에 마감했습니다. 장중 한때 4,899.99까지 밀렸다가 5,000선은 지켰습니다. 외국인은 8거래일 연속 순매도하며 유가증권시장에서 2조 8천억 원 넘게 팔았고, 개인(약 1조 6,900억 원)과 기관(약 3,000억 원)이 매물을 받아냈습니다. 코스닥은 0.86% 오른 740.52로 이틀 연속 상승했습니다.",
    comment: "독수리는 8일째 줄을 당기고, 개미는 낭떠러지 끝에서 버티는 중. 여러분 손은 괜찮으신가요?"
  },
  {
    no: 10,
    date: "2026-12-14",
    title: "물가는 2.7%로 둔화, 월세는 13년 최고?",
    image: "img/010_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg7YdMloFjt/",
    tags: ["월세", "주거비", "소비자물가", "전세의월세화"],
    summary: "국가데이터처에 따르면 11월 월세 물가지수는 1년 전보다 1.53% 올라 2013년 10월 이후 13년 1개월 만에 가장 크게 상승했습니다. 서울의 월세 물가는 2.28% 올랐습니다. 같은 달 전체 소비자물가 상승률은 2.7%로 석 달째 둔화했지만, 대출 규제 속에 전세가 월세로 바뀌는 흐름이 이어지며 세입자의 주거비 부담은 커지고 있습니다.",
    comment: "물가는 내렸다는데 월세는 별개라니. 여러분 집주인 개미도 청구서 들고 웃고 있나요?"
  },
  {
    no: 9,
    date: "2026-12-13",
    title: "신선식품 -7.4%인데 외식은 왜 +3.0%?",
    image: "img/009_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4zZnXoidm/",
    tags: ["소비자물가", "외식비", "가공식품", "장바구니물가"],
    summary: "국가데이터처에 따르면 11월 소비자물가는 1년 전보다 2.7% 올라 석 달 연속 오름폭이 줄었습니다. 김장철 채소값이 크게 내리면서 신선식품지수는 7.4% 떨어졌지만, 외식은 3.0%, 가공식품은 3.2% 올랐습니다. 식료품과 에너지를 뺀 근원물가는 2.9%로 오히려 높아져, 통계와 체감 물가 사이에 차이가 생기고 있습니다.",
    comment: "장바구니는 가벼워졌는데 점심값은 그대로 무겁네요. 여러분 체감 물가는 어떤가요?"
  },
  {
    no: 8,
    date: "2026-12-13",
    title: "은행은 5.99%, 나는 왜 14.32%?",
    image: "img/008_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4BSqYImZA/",
    tags: ["대출금리", "중신용자", "저축은행", "온렌딩대출"],
    summary: "신용정보원에 따르면 7월 말 중신용자 신용대출 금리는 은행이 연 5.99%, 저축은행이 연 14.32%로 8.33%포인트 차이가 났습니다. 금융당국은 은행이 저축은행에 낮은 금리로 자금을 대고 저축은행이 중·저신용자에게 평균 연 10% 안팎으로 빌려주는 '포용 온렌딩 대출'을 내년 1분기 출시를 목표로 추진하고 있습니다. 기존 저축은행 대출보다 금리가 3~5%포인트 낮아질 것으로 기대됩니다.",
    comment: "은행은 순한맛, 저축은행은 불맛. 그 사이 '중간맛' 메뉴, 이번엔 진짜 나오나요?"
  },
  {
    no: 7,
    date: "2026-12-12",
    title: "국제유가 -6%, 주유소는 -1.2원?",
    image: "img/007_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4BMZvIq04/",
    tags: ["국제유가", "휘발유값", "석유최고가격", "생활물가"],
    summary: "11일(현지시간) 중동 긴장 완화 기대에 브렌트유가 6% 급락한 배럴당 84.77달러로 마감하며 넉 달 만에 최저를 기록했습니다. 반면 12월 둘째 주 전국 주유소 휘발유 평균 가격은 전주보다 1.2원 내린 리터당 1,852.2원에 그쳤습니다. 정부는 12일부터 휘발유 최고가격(정유사 공급가 상한)을 리터당 60원 내린 1,724원으로 고시했습니다.",
    comment: "국제유가는 미끄럼틀 타고 쌩~, 주유소 가격판은 지팡이 짚고 한 계단씩."
  },
  {
    no: 3,
    date: "2026-12-11",
    title: "외국인 팔 때, 개미만 줍줍?",
    image: "img/003_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4Ap8qImbb/",
    tags: ["코스피", "외국인매도", "미국CPI", "AI자금난"],
    summary: "12월 11일 코스피가 5.36% 급락해 5,064.32로 마감했고, 장 초반 매도 사이드카도 발동됐습니다. 미국 11월 소비자물가 상승률 3.7%로 추가 긴축 우려가 커진 데다, AI 데이터센터 공사 중단 소식에 자금난 걱정까지 겹쳤습니다. 외국인이 2조6918억원어치를 팔았고 개인은 2조3549억원어치를 사들였습니다.",
    comment: "외국인은 우산 쓰고 떠나고, 개미는 바구니 들고 뛰어들었다. 여기가 바닥이길!"
  },
  {
    no: 6,
    date: "2026-12-10",
    title: "3% 급등 출발, 왜 1.7%로 끝?",
    image: "img/006_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4BFwVoB_W/",
    tags: ["코스피", "슈퍼목요일", "미국CPI", "외국인매도"],
    summary: "'슈퍼 목요일'인 12월 10일 코스피는 미국 연준의 금리 인상에도 3.10% 오른 5,424.23으로 급등 출발했습니다. 하지만 외국인이 5거래일 연속 순매도했고 미국 11월 소비자물가지수(CPI) 발표를 앞둔 경계감에 상승 폭을 줄여 1.71% 오른 5,351.09로 마감했습니다.",
    comment: "금리인상·동시만기·AI 실적, 허들 세 개 넘고 나니 더 높은 허들이 기다린다."
  },
  {
    no: 5,
    date: "2026-12-09",
    title: "손님 다 어디 갔죠?",
    image: "img/005_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4A_d5IHGL/",
    tags: ["코스피", "FOMC", "거래대금"],
    summary: "12월 9일 코스피는 FOMC 결과 발표를 하루 앞두고 1.27% 내린 5,260.88로 마감했습니다. 거래대금은 12조670억원으로 올해 들어 가장 적었고, 올해 일평균(30조5469억원)의 절반에도 못 미쳤습니다. 외국인은 9,209억원, 기관은 3,722억원을 순매도했습니다.",
    comment: "가게는 텅 비고, 개미들은 망원경으로 FOMC 시계탑만 바라본다."
  },
  {
    no: 4,
    date: "2026-12-08",
    title: "2% 빠졌다가 2% 튀어 올랐다?",
    image: "img/004_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4A5NvI_Vr/",
    tags: ["코스피", "반등", "변동성"],
    summary: "12월 8일 코스피는 미국 반도체주 급락 여파로 2.11% 내린 5,113.64로 출발해 장중 5,105까지 밀렸습니다. 이후 기관과 기타법인 매수세에 반등해 2.00% 오른 5,328.41로 마감했습니다. 외국인은 1조원 넘게 순매도했습니다.",
    comment: "롤러코스터인 줄 알았는데 번지점프였다. 장중 저점과 고점 차이 222포인트."
  },
  {
    no: 2,
    date: "2026-12-07",
    title: "이제 낮에도 미장? 잠은 언제 자죠",
    image: "img/002_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4AlhgIKQl/",
    tags: ["나스닥", "23시간거래", "서학개미"],
    summary: "12월 7일 오전 11시(한국시간)부터 나스닥 등 미국 5개 정규 거래소가 하루 23시간 거래 체제로 바뀝니다. 거래는 오전 11시부터 다음 날 오전 10시까지 이어지고, 오전 10~11시 한 시간만 쉽니다. 11월 국내 투자자의 미국 주식 순매수는 55억5022만달러로 올해 월간 최대였습니다.",
    comment: "미장이 낮에도 열리니, 이제 개미의 근무시간은 몇 시간일까요?"
  },
  {
    no: 1,
    date: "2026-12-05",
    title: "AI 거품 터지자 코스피 -5.01%",
    image: "img/001_v2.jpg",
    reel: "https://www.instagram.com/gaemi_manpyeong/reel/Dg4AbFpoa_4/",
    tags: ["코스피", "사이드카", "AI거품"],
    summary: "12월 4일, 장 초반 5,600선을 넘봤던 코스피가 오픈AI 매출 둔화 소식에 하루 만에 5.01% 급락해 5,241.55로 마감했습니다. 코스피·코스닥 양 시장에 매도 사이드카까지 발동됐습니다.",
    comment: "어제는 축제, 오늘은 비명. 꼭대기에서 터진 건 풍선껌일까요, AI 거품일까요?"
  }
];

window.BOOKS = [
  { title: "돈의 속성", cover: "img/books/money.jpg", author: "김승호", why: "돈을 대하는 태도부터 바꾸는 책. 개미의 기본기.", link: "https://www.coupang.com/np/search?q=%EB%8F%88%EC%9D%98+%EC%86%8D%EC%84%B1" },
  { title: "투자에 대한 생각", cover: "img/books/marks.jpg", author: "하워드 막스", why: "롤러코스터 장세에서 흔들리지 않는 법, 시장 사이클 읽기.", link: "https://www.coupang.com/np/search?q=%ED%88%AC%EC%9E%90%EC%97%90+%EB%8C%80%ED%95%9C+%EC%83%9D%EA%B0%81" },
  { title: "전설로 떠나는 월가의 영웅", cover: "img/books/lynch.jpg", author: "피터 린치", why: "개인 투자자가 기관을 이길 수 있는 이유.", link: "https://www.coupang.com/np/search?q=%EC%A0%84%EC%84%A4%EB%A1%9C+%EB%96%A0%EB%82%98%EB%8A%94+%EC%9B%94%EA%B0%80%EC%9D%98+%EC%98%81%EC%9B%85" },
  { title: "현명한 투자자", cover: "img/books/graham.jpg", author: "벤저민 그레이엄", why: "‘미스터 마켓’에 휘둘리지 않는 가치투자의 고전.", link: "https://www.coupang.com/np/search?q=%ED%98%84%EB%AA%85%ED%95%9C+%ED%88%AC%EC%9E%90%EC%9E%90" },
  { title: "부의 인문학", cover: "img/books/brownstone.jpg", author: "브라운스톤", why: "경제 뉴스를 돈의 흐름으로 읽는 시야.", link: "https://www.coupang.com/np/search?q=%EB%B6%80%EC%9D%98+%EC%9D%B8%EB%AC%B8%ED%95%99" },
  { title: "거인의 어깨", cover: "img/books/giant.jpg", author: "홍진채", why: "대가들의 투자 철학을 한 권으로.", link: "https://www.coupang.com/np/search?q=%EA%B1%B0%EC%9D%B8%EC%9D%98+%EC%96%B4%EA%B9%A8" }
];
