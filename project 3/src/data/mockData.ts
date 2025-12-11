import { Academy, Department, Instructor, Program, Testimonial } from "../types";

// Reviews data
export const reviews = [
  {
    id: "1",
    academyId: "1",
    userId: "1",
    userName: "김학부모",
    rating: 5,
    content: "아이가 정말 즐겁게 다니고 있어요. 선생님들이 친절하시고 수업 내용도 알차네요.",
    pros: ["친절한 선생님", "체계적인 커리큘럼", "깨끗한 시설"],
    cons: ["주차 공간이 부족"],
    teachingQuality: 5,
    facilities: 4,
    curriculum: 5,
    communication: 5,
    verified: true,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    academyId: "1",
    userId: "2",
    userName: "박엄마",
    rating: 4,
    content: "전반적으로 만족합니다. 아이의 실력이 많이 늘었어요.",
    pros: ["실력 향상", "개별 피드백"],
    cons: ["수업료가 조금 비쌈"],
    teachingQuality: 4,
    facilities: 4,
    curriculum: 4,
    communication: 4,
    verified: true,
    createdAt: "2024-01-10T14:20:00Z",
    updatedAt: "2024-01-10T14:20:00Z"
  }
];

// Comments data
export const comments = [
  {
    id: "1",
    academyId: "1",
    userId: "1",
    userName: "이학부모",
    content: "상담 받아보고 싶은데 연락처 알 수 있을까요?",
    createdAt: "2024-01-20T09:15:00Z",
    updatedAt: "2024-01-20T09:15:00Z"
  },
  {
    id: "2",
    academyId: "1",
    userId: "2",
    userName: "최학부모",
    content: "수업 시간은 어떻게 되나요?",
    createdAt: "2024-01-18T16:45:00Z",
    updatedAt: "2024-01-18T16:45:00Z"
  }
];

// Base academies data
const baseAcademies: Academy[] = [
  {
    id: "1",
    name: "서울 미술 아카데미",
    description: "서울시 중심에 위치한 우수한 미술 교육 기관으로, 다양한 예술 프로그램을 제공합니다.",
    address: "서울시 종로구 인사동길 12",
    phone: "02-123-4567",
    email: "info@seoulartacademy.kr",
    website: "https://seoulartacademy.kr",
    imageUrl: "https://images.pexels.com/photos/256520/pexels-photo-256520.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2005,
    rating: 4.8,
    categories: ["미술", "디자인"],
    features: ["전문 강사진", "소규모 강의", "최신 시설", "포트폴리오 지원"],
    coordinates: {
      lat: 37.574187,
      lng: 126.983421
    }
  },
  {
    id: "2",
    name: "부산 음악 학원",
    description: "부산 최고의 음악 교육 기관으로, 다양한 악기 교육 및 성악 프로그램을 제공합니다.",
    address: "부산시 해운대구 센텀시티로 30",
    phone: "051-987-6543",
    email: "contact@busanmusic.kr",
    website: "https://busanmusic.kr",
    imageUrl: "https://images.pexels.com/photos/8412414/pexels-photo-8412414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 1998,
    rating: 4.6,
    categories: ["음악", "공연예술"],
    features: ["1:1 레슨", "정기 공연", "최신 악기", "오디션 준비"],
    coordinates: {
      lat: 35.169734,
      lng: 129.132491
    }
  },
  {
    id: "3",
    name: "대전 과학 영재원",
    description: "과학 영재를 위한 특화된 교육 프로그램을 제공하는 대전 소재 교육 기관입니다.",
    address: "대전시 유성구 과학로 125",
    phone: "042-345-6789",
    email: "science@daejeon-academy.kr",
    website: "https://daejeon-science.kr",
    imageUrl: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2010,
    rating: 4.9,
    categories: ["과학", "수학", "코딩"],
    features: ["실험 위주의 학습", "국제 대회 참가", "연구 프로젝트", "대학 연계 프로그램"],
    coordinates: {
      lat: 36.374792,
      lng: 127.365931
    }
  },
  {
    id: "4",
    name: "인천 영어 아카데미",
    description: "원어민 강사와 함께하는 체계적인 영어 교육 프로그램을 제공하는 인천 소재 어학원입니다.",
    address: "인천시 연수구 송도과학로 32",
    phone: "032-765-4321",
    email: "hello@incheon-english.kr",
    website: "https://incheon-english.kr",
    imageUrl: "https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2008,
    rating: 4.5,
    categories: ["영어", "언어"],
    features: ["원어민 강사", "소규모 강의", "문화 교류 프로그램", "시험 대비 과정"],
    coordinates: {
      lat: 37.382901,
      lng: 126.656326
    }
  },
  {
    id: "5",
    name: "강남 수학 학원",
    description: "체계적인 수학 교육과 심화 학습을 제공하는 강남 소재 수학 전문 학원입니다.",
    address: "서울시 강남구 테헤란로 150",
    phone: "02-234-5678",
    email: "math@gangnam-math.kr",
    website: "https://gangnam-math.kr",
    imageUrl: "https://images.pexels.com/photos/6256071/pexels-photo-6256071.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2015,
    rating: 4.7,
    categories: ["수학", "교육"],
    features: ["소규모 강의", "개별 맞춤 학습", "최신 교재", "내신 대비"],
    coordinates: {
      lat: 37.505457,
      lng: 127.050753
    }
  },
  {
    id: "6",
    name: "강원 체육 아카데미",
    description: "다양한 스포츠 교육 및 트레이닝 프로그램을 제공하는 강원 소재 스포츠 아카데미입니다.",
    address: "강원도 춘천시 효자동 123",
    phone: "033-876-5432",
    email: "sports@gangwon-sports.kr",
    website: "https://gangwon-sports.kr",
    imageUrl: "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2012,
    rating: 4.4,
    categories: ["체육", "스포츠"],
    features: ["전문 코치진", "최신 운동 설비", "개인별 맞춤 프로그램", "대회 준비 지원"],
    coordinates: {
      lat: 37.868491,
      lng: 127.736273
    }
  },
  {
    id: "7",
    name: "서울 영어 회화 센터",
    description: "실생활 영어 회화에 특화된 프로그램을 제공하는 서울 소재 영어 학원입니다.",
    address: "서울시 송파구 올림픽로 240",
    phone: "02-345-6789",
    email: "info@seoul-english.kr",
    website: "https://seoul-english.kr",
    imageUrl: "https://images.pexels.com/photos/5198239/pexels-photo-5198239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2018,
    rating: 4.6,
    categories: ["영어", "회화"],
    features: ["원어민 수업", "소규모 토론", "비즈니스 영어", "토익/토플 준비"],
    coordinates: {
      lat: 37.515304,
      lng: 127.123395
    }
  },
  {
    id: "8",
    name: "대구 피아노 음악원",
    description: "클래식 피아노부터 재즈까지 다양한 피아노 교육을 제공하는 대구 소재 음악원입니다.",
    address: "대구시 중구 동성로 55",
    phone: "053-456-7890",
    email: "piano@daegu-music.kr",
    website: "https://daegu-piano.kr",
    imageUrl: "https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2010,
    rating: 4.8,
    categories: ["음악", "피아노"],
    features: ["1:1 레슨", "공연 기회", "콩쿠르 준비", "음악 이론"],
    coordinates: {
      lat: 35.869565,
      lng: 128.593145
    }
  },
  {
    id: "9",
    name: "부산 미술 교습소",
    description: "창의적인 미술 교육과 입시 미술을 함께 제공하는 부산 소재 미술 학원입니다.",
    address: "부산시 부산진구 서면로 300",
    phone: "051-567-8901",
    email: "art@busan-art.kr",
    website: "https://busan-art.kr",
    imageUrl: "https://images.pexels.com/photos/3778966/pexels-photo-3778966.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2013,
    rating: 4.5,
    categories: ["미술", "입시"],
    features: ["입시 전문", "기초부터 심화", "포트폴리오 준비", "대학 연계"],
    coordinates: {
      lat: 35.158003,
      lng: 129.060181
    }
  },
  {
    id: "10",
    name: "수원 과학 학원",
    description: "물리, 화학, 생물 등 과학 전반에 대한 심화 교육을 제공하는 수원 소재 학원입니다.",
    address: "경기도 수원시 영통구 광교로 145",
    phone: "031-678-9012",
    email: "science@suwon-science.kr",
    website: "https://suwon-science.kr",
    imageUrl: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2016,
    rating: 4.7,
    categories: ["과학", "실험"],
    features: ["실험 실습", "과학 탐구", "내신 대비", "과학 경시 준비"],
    coordinates: {
      lat: 37.297487,
      lng: 127.053838
    }
  },
  {
    id: "11",
    name: "일산 태권도 체육관",
    description: "전통 태권도와 현대 체육을 결합한 프로그램을 제공하는 일산 소재 체육관입니다.",
    address: "경기도 고양시 일산서구 주엽동 123",
    phone: "031-789-0123",
    email: "tkd@ilsan-sports.kr",
    website: "https://ilsan-taekwondo.kr",
    imageUrl: "https://images.pexels.com/photos/7991158/pexels-photo-7991158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2014,
    rating: 4.6,
    categories: ["체육"],
    features: ["유소년 교육", "품새 전문", "대회 준비", "체력 증진"],
    coordinates: {
      lat: 37.682401,
      lng: 126.769232
    }
  },
  {
    id: "12",
    name: "분당 수학 과학 학원",
    description: "수학과 과학을 통합하여 교육하는 분당 소재 학원으로, 융합 사고력을 키워줍니다.",
    address: "경기도 성남시 분당구 판교역로 166",
    phone: "031-890-1234",
    email: "mathsci@bundang-academy.kr",
    website: "https://bundang-mathsci.kr",
    imageUrl: "https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    founded: 2017,
    rating: 4.9,
    categories: ["수학", "과학"],
    features: ["융합 교육", "소규모 강의", "심화 학습", "경시 대비"],
    coordinates: {
      lat: 37.395264,
      lng: 127.110885
    }
  }
];

// Function to get academies from localStorage or use base data
export const getAcademies = (): Academy[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('academies');
    if (stored) {
      try {
        const parsedAcademies = JSON.parse(stored);
        console.log('Loaded from localStorage:', parsedAcademies.length, 'academies');
        return parsedAcademies;
      } catch (error) {
        console.error('Error parsing stored academies:', error);
      }
    }
  }
  console.log('Using base academies:', baseAcademies.length, 'academies');
  return [...baseAcademies];
};

// Function to save academies to localStorage
export const saveAcademies = (academies: Academy[]) => {
  if (typeof window !== 'undefined') {
    console.log('Saving to localStorage:', academies.length, 'academies');
    localStorage.setItem('academies', JSON.stringify(academies));
  }
};

// Initialize academies
export let academies = getAcademies();

export const departments: Department[] = [
  {
    id: "1",
    academyId: "1",
    name: "현대 미술과",
    description: "현대 미술 이론과 실기를 배우는 학과로, 다양한 매체와 표현 방식을 탐구합니다.",
    imageUrl: "https://images.pexels.com/photos/354939/pexels-photo-354939.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "2",
    academyId: "1",
    name: "디지털 디자인과",
    description: "최신 디지털 도구와 기술을 활용한 디자인 교육을 제공하는 학과입니다.",
    imageUrl: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "3",
    academyId: "2",
    name: "클래식 음악과",
    description: "클래식 음악 이론과 연주 기법을 배우는 학과로, 다양한 악기 교육을 제공합니다.",
    imageUrl: "https://images.pexels.com/photos/459797/pexels-photo-459797.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "4",
    academyId: "2",
    name: "실용 음악과",
    description: "대중음악, 재즈, K-POP 등 실용 음악 분야의 전문 교육을 제공하는 학과입니다.",
    imageUrl: "https://images.pexels.com/photos/4088012/pexels-photo-4088012.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "5",
    academyId: "3",
    name: "생명과학과",
    description: "생물학, 유전학, 생화학 등 생명과학 분야의 심화 교육을 제공하는 학과입니다.",
    imageUrl: "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "6",
    academyId: "3",
    name: "로봇공학과",
    description: "로봇 설계, 프로그래밍, 인공지능 등 로봇공학 분야의 교육을 제공하는 학과입니다.",
    imageUrl: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

export const programs: Program[] = [
  {
    id: "1",
    departmentId: "1",
    name: "현대 회화 과정",
    description: "다양한 회화 기법과 재료를 탐구하며 개인의 예술적 표현을 발전시키는 과정입니다.",
    duration: "6개월",
    cost: 1800000,
    startDates: ["2024-03-15", "2024-09-15"],
    prerequisites: ["기초 드로잉 능력"],
    imageUrl: "https://images.pexels.com/photos/102127/pexels-photo-102127.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "2",
    departmentId: "1",
    name: "조각 및 설치 예술 과정",
    description: "입체 예술의 다양한 기법과 접근 방식을 배우며 창의적인 작품을 제작하는 과정입니다.",
    duration: "8개월",
    cost: 2400000,
    startDates: ["2024-04-10", "2024-10-10"],
    prerequisites: ["기초 조형 능력"],
    imageUrl: "https://images.pexels.com/photos/1145720/pexels-photo-1145720.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "3",
    departmentId: "2",
    name: "UI/UX 디자인 과정",
    description: "사용자 중심 디자인 원칙과 최신 디지털 인터페이스 설계 방법론을 배우는 과정입니다.",
    duration: "4개월",
    cost: 1600000,
    startDates: ["2024-03-01", "2024-07-01", "2024-11-01"],
    prerequisites: ["기초 그래픽 디자인 지식", "디지털 도구 사용 능력"],
    imageUrl: "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "4",
    departmentId: "3",
    name: "피아노 마스터 과정",
    description: "고급 피아노 연주 기법과 음악 이론을 심화 학습하는 전문 과정입니다.",
    duration: "12개월",
    cost: 3600000,
    startDates: ["2024-03-05", "2024-09-05"],
    prerequisites: ["중급 이상의 피아노 연주 능력", "기초 음악 이론 지식"],
    imageUrl: "https://images.pexels.com/photos/1246437/pexels-photo-1246437.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "5",
    departmentId: "4",
    name: "K-POP 보컬 트레이닝",
    description: "K-POP 스타일의 보컬 테크닉과 퍼포먼스 스킬을 배우는 전문 과정입니다.",
    duration: "6개월",
    cost: 2100000,
    startDates: ["2024-02-15", "2024-08-15"],
    prerequisites: ["기본적인 노래 실력", "음악적 감각"],
    imageUrl: "https://images.pexels.com/photos/7087418/pexels-photo-7087418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "6",
    departmentId: "5",
    name: "분자생물학 실험 과정",
    description: "최신 분자생물학 실험 기법과 장비 사용법을 배우는 실습 위주의 과정입니다.",
    duration: "3개월",
    cost: 1500000,
    startDates: ["2024-04-01", "2024-07-01", "2024-10-01"],
    prerequisites: ["기초 생물학 지식", "실험실 안전 교육 이수"],
    imageUrl: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

export const instructors: Instructor[] = [
  {
    id: "1",
    academyId: "1",
    name: "김민수",
    title: "현대미술 교수",
    bio: "국내외 유명 갤러리에서 전시한 경력이 있는 현대 미술 작가이자 교육자입니다.",
    imageUrl: "https://images.pexels.com/photos/5082976/pexels-photo-5082976.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["추상화", "혼합 매체", "설치 미술"],
    education: ["서울대학교 미술대학 학사", "파리 예술학교 석사"]
  },
  {
    id: "2",
    academyId: "1",
    name: "이지영",
    title: "디지털 디자인 강사",
    bio: "15년 이상의 업계 경력을 가진 UX/UI 디자이너로, 다수의 수상 경력이 있습니다.",
    imageUrl: "https://images.pexels.com/photos/5324857/pexels-photo-5324857.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["UI/UX 디자인", "모바일 앱 디자인", "웹 디자인"],
    education: ["홍익대학교 디자인학부 학사", "디자인 싱킹 마스터 과정 수료"]
  },
  {
    id: "3",
    academyId: "2",
    name: "박준호",
    title: "피아노 교수",
    bio: "국제 콩쿠르 수상 경력이 있는 피아니스트이자 20년 경력의 음악 교육자입니다.",
    imageUrl: "https://images.pexels.com/photos/6153354/pexels-photo-6153354.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["클래식 피아노", "피아노 교수법", "음악 이론"],
    education: ["연세대학교 음악대학 학사", "줄리아드 음악원 석사"]
  },
  {
    id: "4",
    academyId: "2",
    name: "최다은",
    title: "보컬 트레이너",
    bio: "유명 K-POP 아이돌 그룹의 보컬 트레이너로 활동한 경력이 있는 전문 보컬 코치입니다.",
    imageUrl: "https://images.pexels.com/photos/3760514/pexels-photo-3760514.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["팝 보컬", "K-POP 스타일", "발성 테크닉"],
    education: ["한국예술종합학교 성악과 학사", "버클리 음악대학 실용음악과 수료"]
  },
  {
    id: "5",
    academyId: "3",
    name: "정현우",
    title: "생명과학 교수",
    bio: "국내 유수 대학교에서 연구 및 강의 경력이 있는 분자생물학 전문가입니다.",
    imageUrl: "https://images.pexels.com/photos/8090137/pexels-photo-8090137.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["분자생물학", "유전학", "생화학"],
    education: ["서울대학교 생명과학부 학사", "KAIST 생명과학과 박사"]
  },
  {
    id: "6",
    academyId: "3",
    name: "한소희",
    title: "로봇공학 강사",
    bio: "로봇 기술 스타트업 창업 경험이 있는 로봇공학 전문가로, 다수의 기술 특허를 보유하고 있습니다.",
    imageUrl: "https://images.pexels.com/photos/5325105/pexels-photo-5325105.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    specializations: ["로봇 설계", "인공지능", "임베디드 시스템"],
    education: ["KAIST 전기 및 전자공학부 학사", "서울대학교 로봇공학 석사"]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    academyId: "1",
    studentName: "박지훈",
    programName: "현대 회화 과정",
    graduationYear: 2023,
    text: "서울 미술 아카데미에서 배운 현대 회화 기법과 창의적 접근 방식은 제 작품 세계를 크게 넓혀주었습니다. 특히 김민수 교수님의 지도는 제가 작가로서 성장하는 데 큰 도움이 되었습니다.",
    rating: 5,
    imageUrl: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "2",
    academyId: "1",
    studentName: "이서연",
    programName: "디지털 디자인 과정",
    graduationYear: 2022,
    text: "디지털 디자인 과정을 통해 최신 디자인 트렌드와 도구를 배울 수 있었습니다. 실무 중심의 교육 덕분에 졸업 후 바로 취업할 수 있었고, 현재 UX 디자이너로 일하고 있습니다.",
    rating: 4,
    imageUrl: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "3",
    academyId: "2",
    studentName: "김준영",
    programName: "피아노 마스터 과정",
    graduationYear: 2023,
    text: "부산 음악 학원의 피아노 마스터 과정은 제 연주 기술을 한 단계 끌어올려 주었습니다. 박준호 교수님의 전문적인 지도 덕분에 국제 콩쿠르에서 입상할 수 있었습니다.",
    rating: 5,
    imageUrl: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "4",
    academyId: "2",
    studentName: "최유진",
    programName: "K-POP 보컬 트레이닝",
    graduationYear: 2022,
    text: "K-POP 보컬 트레이닝 과정은 제 음악 경력의 터닝포인트였습니다. 전문적인 보컬 테크닉을 배우고 오디션 준비를 철저히 할 수 있어서 현재 엔터테인먼트 회사와 계약할 수 있었습니다.",
    rating: 4,
    imageUrl: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "5",
    academyId: "3",
    studentName: "정민호",
    programName: "분자생물학 실험 과정",
    graduationYear: 2023,
    text: "대전 과학 영재원의 분자생물학 실험 과정은 실무 중심의 교육으로 실제 연구 환경에서 필요한 기술을 배울 수 있었습니다. 덕분에 유수의 연구소에 인턴으로 참여할 기회를 얻었습니다.",
    rating: 5,
    imageUrl: "https://images.pexels.com/photos/769772/pexels-photo-769772.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  },
  {
    id: "6",
    academyId: "3",
    studentName: "김태희",
    programName: "로봇공학 입문 과정",
    graduationYear: 2022,
    text: "로봇공학을 처음 접했지만, 체계적인 커리큘럼과 한소희 강사님의 열정적인 지도 덕분에 쉽게 배울 수 있었습니다. 이 과정이 제 진로 결정에 큰 영향을 주었습니다.",
    rating: 4,
    imageUrl: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
  }
];

// Function to add new academy to the list
export const addNewAcademy = (academyData: Omit<Academy, 'id'>, ownerId?: string) => {
  const currentAcademies = getAcademies();
  const newId = (currentAcademies.length + 1).toString();
  const newAcademy: Academy = {
    ...academyData,
    id: newId,
    ownerId: ownerId,
  };
  
  const updatedAcademies = [...currentAcademies, newAcademy];
  saveAcademies(updatedAcademies);
  academies = updatedAcademies;
  
  return newAcademy;
};

// Function to update an existing academy
export const updateAcademy = (updatedAcademy: Academy) => {
  const currentAcademies = getAcademies();
  const updatedAcademies = currentAcademies.map(academy =>
    academy.id === updatedAcademy.id ? updatedAcademy : academy
  );
  saveAcademies(updatedAcademies);
  academies = updatedAcademies;
  return updatedAcademy;
};

// Function to delete an academy
export const deleteAcademy = (academyId: string) => {
  const currentAcademies = getAcademies();
  const updatedAcademies = currentAcademies.filter(academy => academy.id !== academyId);
  saveAcademies(updatedAcademies);
  academies = updatedAcademies;
  return true;
};

// Function to get reviews from localStorage or use base data
export const getReviews = () => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('reviews');
    if (stored) {
      try {
        const parsedReviews = JSON.parse(stored);
        console.log('Loaded reviews from localStorage:', parsedReviews.length);
        return parsedReviews;
      } catch (error) {
        console.error('Error parsing stored reviews:', error);
      }
    }
  }
  console.log('Using base reviews:', reviews.length);
  return [...reviews];
};

// Function to save reviews to localStorage
export const saveReviews = (reviewsData: any[]) => {
  if (typeof window !== 'undefined') {
    console.log('Saving reviews to localStorage:', reviewsData.length);
    localStorage.setItem('reviews', JSON.stringify(reviewsData));
  }
};

// Function to add new review
export const addNewReview = (reviewData: any) => {
  const currentReviews = getReviews();
  const newReview = {
    ...reviewData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const updatedReviews = [newReview, ...currentReviews];
  saveReviews(updatedReviews);
  
  return newReview;
};