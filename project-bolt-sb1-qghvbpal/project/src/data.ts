export type Discipline =
  | '경영·경제'
  | '환경공학'
  | '시각디자인'
  | 'AI공학'
  | '사회학'
  | '교육'
  | '법학'
  | '건축';

export type Project = {
  id: number;
  title: string;
  topic: string;
  disciplines: Discipline[];
  synergy: number;
  description: string;
  members: number;
  lead: string;
  status: '모집 중' | '작성 중' | '승인 대기' | '승인 완료';
  tone: string;
};

export type Member = {
  id: number;
  name: string;
  initial: string;
  discipline: Discipline;
  bio: string;
  color: string;
  textColor: string;
};

export type ChatMessage = {
  id: number;
  sender: string;
  text: string;
  time: string;
  mine?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    title: '탄소의 가격을 디자인하다',
    topic: '기후변화',
    disciplines: ['경영·경제', '환경공학', '시각디자인'],
    synergy: 92,
    description:
      '탄소배출권의 시장 가치를 시각 언어로 번역해, 청소년의 행동 변화를 이끄는 캠페인을 설계합니다. 경영의 가격 모델, 환경공학의 데이터, 디자인의 설득력을 한 줄로 잇습니다.',
    members: 2,
    lead: '이경영',
    status: '모집 중',
    tone: 'bg-[#59d4c7]',
  },
  {
    id: 2,
    title: '알고리즘은 공정한가',
    topic: 'AI 윤리',
    disciplines: ['AI공학', '법학', '사회학'],
    synergy: 85,
    description:
      '추천 알고리즘의 편향을 데이터와 일상 사례로 분석하고, 더 공정한 설계 기준을 제안합니다. 기술·법·사회 세 시선이 한 테이블에서 만납니다.',
    members: 3,
    lead: '박도연',
    status: '모집 중',
    tone: 'bg-[#8aaef9]',
  },
  {
    id: 3,
    title: '빈 교실의 두 번째 쓰임',
    topic: '교육 격차',
    disciplines: ['건축', '교육', '경영·경제'],
    synergy: 78,
    description:
      '유휴 교실을 지역 학습 자원으로 전환하기 위한 공간·운영·수익 모델을 탐구합니다. 공간이 사람을 만나고, 운영이 지속되는 조건을 설계합니다.',
    members: 2,
    lead: '최은호',
    status: '모집 중',
    tone: 'bg-[#f0b986]',
  },
];

export const recommendedMembers: Member[] = [
  {
    id: 1,
    name: '김민서',
    initial: '민',
    discipline: '환경공학',
    bio: '대체 신소재와 탄소중립 탐구 중',
    color: 'bg-[#c9eef4]',
    textColor: 'text-[#165c6d]',
  },
  {
    id: 2,
    name: '윤지후',
    initial: '윤',
    discipline: '시각디자인',
    bio: '기후위기 캠페인 제작 경험 보유',
    color: 'bg-[#ffe0b9]',
    textColor: 'text-[#81551f]',
  },
];

export const allDisciplines: Discipline[] = [
  '경영·경제',
  '환경공학',
  '시각디자인',
  'AI공학',
  '사회학',
  '교육',
  '법학',
  '건축',
];

export const socialTopics = [
  '기후변화',
  'AI 윤리',
  '교육 격차',
  '디지털 소외',
  '청년 일자리',
  '에너지 전환',
];

export const chatSeed: ChatMessage[] = [
  {
    id: 1,
    sender: '박도연',
    text: '경영님! “알고리즘은 공정한가” 팀에 융합 팀원 신청을 수락했어요. 경영 관점에서 ‘추천의 함정’을 가격 모델로 풀어보면 좋을 것 같아요.',
    time: '오후 1:24',
  },
  {
    id: 2,
    sender: '나',
    text: '좋아요! 경영·마케팅 시각에서는 “체류 시간 70% vs 새로운 경험 30%” 균형이 곧 공정성 기준이 될 수 있다고 봐요.',
    time: '오후 1:26',
    mine: true,
  },
  {
    id: 3,
    sender: '김민서',
    text: '환경공학 쪽에서는 탄소배출권 데이터를 예시 케이스로 가져올게요. 디자인팀이 시각화 방향을 잡아주면 연결이 깔끔할 것 같아요.',
    time: '오후 1:31',
  },
];

export const planTemplate = [
  {
    id: 'title',
    label: '탐구 주제',
    placeholder: '예) 탄소의 가격을 디자인하다',
  },
  {
    id: 'social',
    label: '결합할 사회적 메인 주제',
    placeholder: '예) 기후변화',
  },
  {
    id: 'disciplines',
    label: '융합 학문 (3개 시선)',
    placeholder: '예) 경영·경제 / 환경공학 / 시각디자인',
  },
  {
    id: 'question',
    label: '핵심 탐구 질문',
    placeholder: '예) 가격 모델과 시각 언어가 만나 행동 변화를 만들 수 있는가?',
  },
  {
    id: 'method',
    label: '탐구 방법 및 역할 분담',
    placeholder: '예) 경영: 가격 모델 분석 / 환경공학: 데이터 수집 / 디자인: 캠페인 시안',
  },
  {
    id: 'outcome',
    label: '예상 결과물',
    placeholder: '예) 청소년 대상 캠페인 시안 + 탄소 가격 설명 카드',
  },
];

export const coupons = [
  { id: 'c1', label: '매점 2,000원 쿠폰', cost: 200, tone: 'from-amber-50 to-amber-100' },
  { id: 'c2', label: '축제 부스 우선권', cost: 350, tone: 'from-teal-50 to-teal-100' },
  { id: 'c3', label: '학교장 명의 인증서 발급', cost: 500, tone: 'from-sky-50 to-sky-100' },
];
