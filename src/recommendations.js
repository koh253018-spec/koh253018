export const grades = Object.fromEntries(
  [['e', '초등', 6], ['m', '중등', 3], ['h', '고등', 3]].flatMap(([key, stage, length]) =>
    Array.from({ length }, (_, i) => [`${key}${i + 1}`, `${stage} ${i + 1}학년`])),
);
export const subjects = { math: '수학', korean: '국어', english: '영어', social: '사회', science: '과학' };
export const goals = { all: '전체', concept: '개념 다지기', practice: '유형 연습', advanced: '심화 도전' };
export const isEnrichment = (grade, subject) => ['e1', 'e2'].includes(grade) && ['english', 'social', 'science'].includes(subject);

const yes = id => `https://www.yes24.com/product/goods/${id}`;
const manjum = 'https://product.kyobobook.co.kr/detail/S000218822311';
const ebs = 'https://www.yes24.com/Product/PartnerShop/9749';
const book = (title, description, url, edition = '2027년용', linkLabel) => ({ title, description, url, edition, linkLabel });
const mirae = (title, description, edition = '저학년 추천') => book(title, description,
  'https://www.m-teachermall.co.kr/category/6127', edition, '출판사 교재 목록 보기');
const primary = (title, description, edition) => book(title, description,
  'https://primary.ebs.co.kr/book/main/index', edition, '출판사 시리즈 안내 보기');
const middle = (title, description, edition = '학교 교육과정과 교재 판본 확인') => book(title, description,
  'https://mid.ebs.co.kr/book/main/seriesView?bnnrMngId=7330', edition, '출판사 교재 목록 보기');
const high = (title, description, id, edition = '2022 개정 교육과정') => book(title, description,
  `https://www.ebsi.co.kr/ebs/pot/potg/retrieveCourseDetailNw.ebs?bookId=LB${id.padStart(11, '0')}`, edition);
const core = (title, description, id) => high(`EBS 수능 기출 코어 ${title}`, description, id, '2028학년도 수능 대비');
const highEnglish = high('EBS 수능 빌드업 영어독해', '독해 개념을 정리한 뒤 워크북으로 수능형 문항을 반복해요.', '5752', '고1·2 · 수능 입문');
const catalog = {
  ...Object.fromEntries([1, 2, 3, 4, 5, 6].flatMap(n => [
    [`e${n}:math:concept`, primary('EBS 만점왕 수학', '학교 진도에 맞춰 개념을 읽고 확인 문제를 풀어요.', `초등 ${n}학년 판본 선택`)],
    [`e${n}:math:practice`, primary('EBS 만점왕 수학 플러스', '기본 문제가 익숙하다면 교과 응용 문제를 더 풀어 봐요.', `초등 ${n}학년 판본 선택`)],
    [`e${n}:korean:concept`, primary('EBS 만점왕 국어', '교과서 진도에 맞춰 단원별 내용을 정리해요.', `초등 ${n}학년 판본 선택`)],
    [`e${n}:korean:practice`, primary('EBS 4주 완성 독해력', '교과와 연결된 글로 독해를 연습해요.', '학년군에 맞는 단계 선택')],
    [`e${n}:english:practice`, primary('EBS 만점왕 영어', '짧은 영어를 따라 읽고 쓰며 연습해요.', '시리즈에서 맞는 단계 선택')],
    ...(n >= 3 ? [
      [`e${n}:english:concept`, primary('EBS Step by Step 초등 영문법, 독해의 힘!', '기초 문장으로 문법과 독해를 함께 연습해요.', '초등 3~6학년 · 단계 선택')],
      [`e${n}:math:advanced`, primary('EBS Math Booster 초고난도', '기본과 응용 문제 풀이가 익숙할 때 단원별 고난도 문제에 도전해요.', `초등 ${n}학년 판본 선택`)],
      ...['social', 'science'].flatMap(key => [
        [`e${n}:${key}:concept`, primary(`EBS 만점왕 ${subjects[key]}`, '학기별 교과 진도에 맞춰 개념부터 살펴봐요.', `초등 ${n}학년 판본 선택`)],
        [`e${n}:${key}:practice`, primary('EBS 만점왕 단원평가', '학교 단원평가 대비용으로 배운 내용을 점검해요.', `초등 ${n}학년 판본과 수록 과목 확인`)],
      ]),
    ] : []),
  ])),
  'e1:math:concept': book('EBS 만점왕 수학 1-1', '개념책으로 학교 진도를 익히고 실전책의 확인 문제로 복습해요.',
    'https://product.kyobobook.co.kr/detail/S000218228062'),
  'e1:math:practice': mirae('하루 한장 쏙셈 1 (1-1)', '짧게 나눠 풀면서 1학기 계산 연습을 하고 싶을 때 골라요.', '초등 1학년 1학기'),
  'e1:math:advanced': book('디딤돌 최상위 수학 초등 1-1', '교과서의 기본 문제에 익숙하고 사고력 문항에 도전하고 싶을 때 살펴보세요.',
    'https://product.kyobobook.co.kr/detail/S000210414276', '2026년용 · 최신 판본 확인'),
  'e1:korean:concept': book('EBS 만점왕 국어 1-1', '받침이 있는 글자를 읽고 알맞은 낱말을 고르는 1학기 진도를 복습해요.',
    'https://www.jongnobooks.com/products/12990572006', '2026년용 · 최신 판본 확인'),
  ...Object.fromEntries(['e1', 'e2'].flatMap(grade => [
    [`${grade}:korean:practice`, mirae('하루 한장 독해 1단계', '글 하나를 읽고 문제를 푸는 연습을 조금씩 이어 가고 싶을 때 살펴보세요.', '초등 1~2학년')],
    [`${grade}:korean:advanced`, book('뿌리깊은 초등국어 독해력 도약편 1단계', '기본 독해에 익숙하다면 뉴스·민담 등 여러 갈래의 글과 심화 문제를 풀어 봐요.',
      'https://product.kyobobook.co.kr/detail/S000216157812', '초등 1~2학년')],
    [`${grade}:english:concept`, mirae(`하루 한장 잉글리시바이트 파닉스 ${grade === 'e1' ? '1' : '2'}`,
      '알파벳의 소리와 단어 읽기부터 연습하고 싶을 때 살펴보세요.')],
    ...['social', 'science'].flatMap(key => [1, 2].map((step) => [
      `${grade}:${key}:${step === 1 ? 'concept' : 'practice'}`,
      mirae(`하루 한장 비문학 독해 ${subjects[key]}편 ${step}단계`,
        `${subjects[key]} 주제의 글을 읽으며 배경지식을 넓혀요.${step === 2 ? ' 1단계가 익숙해졌다면 살펴보세요.' : ''}`, '초등 1~2학년 · 주제 독해'),
    ])),
  ])),
  'e1:english:practice': mirae('하루 한장 잉글리시바이트 사이트워드 1', '영어 글에서 자주 만나는 단어를 보고 바로 읽는 연습에 활용해요.'),
  'e1:english:advanced': mirae('하루 한장 잉글리시바이트 초등 영문법 스타터 1', '단어 읽기에 익숙하고 간단한 문장으로 넘어갈 준비가 되었을 때 살펴보세요.'),
  'e6:math:concept': book('EBS 만점왕 수학 6-1', '개념책으로 예습하고, 실전책의 단원별 확인 문제로 복습해요.', manjum),
  'e6:math:practice': book('쎈 초등 수학 6-1', '문제를 유형별로 풀고, A·B·C 단계로 조금씩 난도를 높여요.', yes(151885919)),
  'e6:math:advanced': book('EBS 초등 수해력 도형·측정 6단계', '도형과 측정 영역만 골라 더 연습하고 싶을 때 살펴보세요.',
    'https://book.ebs.co.kr/sub/primary/view?txbkId=TB1000010541', '6학년 권장 · 도형과 측정'),
  'e5:korean:concept': book('EBS 초등 만점왕 국어 5-1', '학교 국어 진도에 맞춰 단원별 핵심과 확인 문제를 복습해요.', ebs, '2027년용', '출판사 소개에서 보기'),
  ...Object.fromEntries(['korean', 'social', 'science'].map(subject => [`e6:${subject}:concept`,
    book('EBS 초등 만점왕 통합본 국어·사회·과학 6-1', '세 과목을 한 권으로 복습하고 싶을 때 살펴보세요.',
      'https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=387935279')])),
  ...Object.fromEntries(Object.entries(subjects).map(([key, name]) => [`m1:${key}:concept`,
    book(`EBS 중학 뉴런 ${name} 1`, key === 'social'
      ? '사회 1을 배우는 경우 살펴보세요. 학교 교과서의 단원과 먼저 비교해요.'
      : '개념을 먼저 읽고, 해당 과목의 기본 문항으로 이해했는지 확인해요.', yes(141316806),
      '2027년용 · 세트 내 구성', '세트에서 과목별 구성 보기')])),
  ...Object.fromEntries([2, 3].flatMap(n => ['math', 'korean', 'english', 'science'].map(key => [
    `m${n}:${key}:concept`, middle(`EBS 중학 뉴런 ${subjects[key]} ${n}${key === 'math' ? ' (상)' : ''}`,
      '해당 학년의 핵심 개념을 익히고 기본 문제로 확인해요.'),
  ]))),
  ...Object.fromEntries([1, 2, 3].flatMap(n => [
    [`m${n}:math:practice`, middle(`EBS 중학 뉴런 수학 ${n} (하)`, '하권 범위를 배우는 시기에 개념과 실전 문제를 함께 복습해요.', '하권 범위 · 교육과정 확인')],
    [`m${n}:math:advanced`, primary('EBS Math Booster 초고난도', '교과 문제를 익힌 뒤 단원별 고난도 문항에 도전해요.', `중등 ${n}학년 판본 선택`)],
    [`m${n}:social:practice`, { ...middle('EBS 중학 뉴런 역사 ①', '학교에서 역사 ①을 배우는 학생이라면 단원별로 복습해요.', '역사 ① 수강생 대상'), goal: 'concept' }],
    [`m${n}:social:advanced`, { ...middle('EBS 중학 뉴런 역사 ②', '학교에서 역사 ②를 배우는 경우에 고르는 별도 교재예요.', '역사 ② 수강생 대상'), goal: 'concept' }],
  ])),
  'm2:social:concept': middle('EBS 중학 뉴런 사회 ②', '학교에서 사회 ②를 배우는 경우 교과서의 단원과 맞춰 복습해요.', '사회 ② 수강생 대상 · 교육과정 확인'),
  'm3:social:concept': middle('EBS 중학 뉴런 사회 ②', '학교에서 사회 ②를 배우는 경우 교과서의 단원과 맞춰 복습해요.', '사회 ② 수강생 대상 · 교육과정 확인'),
  'm2:english:concept': book('EBS 중학 뉴런 영어 2', '본책에서 문법과 쓰기 개념을 익히고, 워크북으로 한 번 더 복습해요.', yes(155111419)),
  'h1:math:practice': book('쎈 고등 공통수학1', '공통수학1 문제를 유형별로 반복하고 단계별로 난도를 높여요.', yes(143336245)),
  'h1:korean:concept': book('EBS 고등예비과정 공통국어', '고등 공통국어를 시작하기 전에 공부할 내용을 미리 훑어봐요.', ebs, '2027년용 · 예비 과정', '출판사 교재 목록 보기'),
  'h1:social:concept': book('EBS 고등예비과정 통합사회', '통합사회를 시작하기 전에 주요 내용을 미리 훑어봐요.', ebs, '2027년용 · 예비 과정', '출판사 교재 목록 보기'),
  'h1:science:concept': book('EBS 고등예비과정 통합과학', '통합과학을 시작하기 전에 주요 내용을 미리 훑어봐요.', ebs, '2027년용 · 예비 과정', '출판사 교재 목록 보기'),
  'h1:english:concept': highEnglish,
  'h1:science:practice': high('EBS 수능 빌드업 통합과학', '개념을 익힌 뒤 워크북으로 통합과학 문제를 반복해요.', '6038', '고1·2 · 수능 입문'),
  'h1:korean:practice': book('EBS 올림포스 전국연합학력평가 기출문제집 국어(고1)', '고1 학력평가 기출문제로 시험 형식에 익숙해져요.',
    'https://cloud.ebsi.co.kr/ebs/pot/potg/retrieveSeriesBookList.ebs?categoryOrd=1&seriesId=PRO_0379', '2027년판', '출판사 교재 목록 보기'),
  'h2:social:concept': high('EBS 개념완성 사회와 문화', '사회와 문화 선택과목의 개념을 정리하고 실전 문항으로 확인해요.', '5955'),
  'h2:social:practice': book('완자 기출 PICK 사회와 문화', '사회와 문화 내신을 준비할 때 학교 기출을 주제와 유형별로 연습해요.', yes(168376728), '2022 개정 · 2026년판'),
  'h2:social:advanced': book('자이스토리 사회와 문화', '사회와 문화 선택과목에서 도표 분석과 고난도 기출을 더 연습하고 싶을 때 추천해요.',
    'https://www.book-sk.co.kr/book/detail.asp?BOARD_CD=1435', '고2 · 2022 개정 · 2027년판'),
  'h2:math:practice': book('EBS 올림포스 전국연합학력평가 기출문제집 대수', '대수의 개념을 정리한 뒤 학력평가 대표 유형을 풀어 봐요.',
    'https://www.megastudy.net/bookmall/detail_view.asp?book_cd=30546', '고2 · 2027년판'),
  'h2:korean:practice': high('EBS 올림포스 전국연합학력평가 기출문제집 독서(고2)', '학력평가 독서 기출을 반복해 내신과 모의고사에 대비해요.', '6054', '고2 · 2027년판'),
  'h2:english:concept': highEnglish,
  'h2:science:concept': high('EBS 수능 빌드업 통합과학', '개념을 익힌 뒤 워크북으로 통합과학 문제를 반복해요.', '6038', '고1·2 · 수능 입문'),
  ...Object.fromEntries([2, 3].flatMap(n => [
    [`h${n}:math:advanced`, core('대수', '대수 범위의 수능·모의평가 기출을 단원별로 점검해요.', '6078')],
    [`h${n}:korean:advanced`, core('문학', '문학 핵심 기출을 풀고 어려운 문항의 풀이를 확인해요.', '6075')],
    [`h${n}:english:advanced`, core('영어독해', '수능 영어독해 기출을 반복해 취약한 유형을 점검해요.', '6081')],
    [`h${n}:science:advanced`, core('통합과학', '2028학년도 수능을 준비한다면 통합과학 기출 유형을 확인해요.', '6084')],
  ])),
  'h3:social:advanced': core('통합사회', '2028학년도 수능을 준비한다면 통합사회 핵심 기출을 단원별로 연습해요.', '6083'),
};

export function getRecommendations(grade, subject, goal) {
  const levels = ['concept', 'practice', 'advanced'];
  const recommendations = levels.flatMap(level => {
    const item = catalog[`${grade}:${subject}:${level}`];
    return item ? [{ ...item, goal: item.goal ?? level }] : [];
  });
  return goal === 'all' ? recommendations : recommendations.sort((a, b) => Number(b.goal === goal) - Number(a.goal === goal));
}
