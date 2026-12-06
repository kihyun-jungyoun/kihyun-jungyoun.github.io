// 청첩장 내용은 이 파일만 수정하면 됩니다.
// 빈 값('')으로 두면 해당 항목은 화면에 표시되지 않습니다.

window.INVITATION = {
  groom: {
    name: '김기현',
    nameEn: 'Kim Kihyun', // 영문 이름
    photo: 'images/groom.jpg',
    phone: '010-3024-5213',
    relation: '장남',
    father: { name: '故 김병환', phone: '' },
    mother: { name: '장인숙', phone: '010-4736-6213' },
  },
  bride: {
    name: '임정연',
    nameEn: 'Im Jungyoun',
    photo: 'images/bride.jpg',
    phone: '010-4992-3600',
    relation: '차녀',
    father: { name: '임덕령', phone: '010-6295-2545' },
    mother: { name: '이연옥', phone: '010-8894-0281' },
  },

  // 테니스 컨셉 문구
  concept: {
    stamp: 'LOVE ALL · OUR FOREVER BEGINS · ', // 커버 사진 옆 도장에 둥글게 들어가는 문구
    closing: 'From love all, to forever',
  },

  // 예식 일시 (YYYY-MM-DDTHH:mm)
  date: '2027-02-13T13:00',

  venue: {
    name: '서울대학교 호암교수회관',
    hall: '컨벤션센터 2층 베리타스홀',
    nameEn: 'Hoam Faculty House',
    hallEn: 'Veritas Hall, 2F',
    address: '서울 관악구 관악로 1 서울대학교 호암교수회관',
    tel: '1688-7745',
    transport: {
      car:
        '내비게이션 주소: 서울시 관악구 관악로 1\n' +
        '남부순환로에서 낙성대(이정표: 서울대 후문) 방면으로 진입,\n' +
        '1.5km 직진 후 좌측\n' +
        '주차 종일 무료',
      subway:
        '2호선 낙성대역 4번 출구\n' +
        '→ GS주유소 지나 장블랑제리 제과점 앞에서\n' +
        '마을버스 관악02 승차 → 호암교수회관 하차 (약 5분)',
      bus:
        '461, 641, 643, 5413, 5424, 5520, 5524, 5528\n' +
        '낙성대 하차 → 장블랑제리 제과점 앞에서\n' +
        '마을버스 관악02 승차 → 호암교수회관 하차 (약 5분)',
      shuttle: '',
    },
  },

  greeting: {
    title: '저희 결혼합니다',
    body:
      '서로가 마주보며 다져온 사랑을\n' +
      '이제 함께 한 곳을 바라보며\n' +
      '걸어갈 수 있는 큰 사랑으로 키우고자 합니다.\n\n' +
      '저희 두 사람이 사랑의 이름으로\n' +
      '지켜나갈 수 있게 앞날을 축복해 주시면\n' +
      '감사하겠습니다.',
  },

  photos: {
    cover: 'images/cover.jpg',
    // images/gallery 폴더에 사진을 넣고 순서대로 적어주세요.
    gallery: [
      'images/gallery/01.jpg',
      'images/gallery/02.jpg',
      'images/gallery/03.jpg',
      'images/gallery/04.jpg',
      'images/gallery/05.jpg',
      'images/gallery/06.jpg',
      'images/gallery/07.jpg',
      'images/gallery/08.jpg',
      'images/gallery/09.jpg',
    ],
  },

  accounts: {
    groom: [
      { role: '신랑', bank: '신한은행', number: '110-227-443335', holder: '김기현', kakaopay: '' },
      { role: '어머니', bank: '국민은행', number: '652301-01-283774', holder: '장인숙', kakaopay: '' },
    ],
    bride: [
      { role: '신부', bank: '기업은행', number: '069-109862-01-016', holder: '임정연', kakaopay: '' },
      { role: '아버지', bank: '국민은행', number: '701-05-0023-104', holder: '임덕령', kakaopay: '' },
    ],
  },

  share: {
    // 카카오 개발자센터(developers.kakao.com)에서 발급한 JavaScript 키.
    // 비워두면 카카오톡 공유 대신 기기 기본 공유/링크 복사로 동작합니다.
    kakaoKey: '',
    title: '김기현 ♥ 임정연 결혼합니다',
    description: '2027년 2월 13일 토요일 오후 1시',
    image: 'https://kihyun-jungyoun.github.io/images/share.jpg', // 카톡 공유 썸네일
  },
};
