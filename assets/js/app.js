/* 호서대학교 심리학과 리디자인 시안 — 공통 스크립트 (바닐라 JS) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG = 'assets/img/';
  /* 이미지 원본 치수: 렌더로 만드는 img에 width/height를 넣어 레이아웃 이동을 막는다 */
  const DIM = {"award":[600,337],"club01":[500,500],"club02":[500,500],"club03":[500,500],"club04":[500,500],"club05":[500,500],"club06":[500,500],"club07":[500,380],"club08":[500,380],"club09":[500,500],"club10":[500,500],"club11":[500,500],"curriculum-map":[1020,834],"dept-major":[320,320],"gallery01":[1200,900],"gallery02":[860,1136],"gallery03":[1422,936],"gallery04":[3042,1350],"gallery05":[1409,1600],"gallery06":[1654,2339],"gallery07":[2555,2555],"gallery08":[1507,672],"gallery09":[703,939],"gallery10":[794,1123],"gallery11":[4000,2252],"gallery12":[4032,3024],"hero":[1920,620],"lecturer01":[551,688],"prof-cha-kh":[406,475],"prof-du-kh":[111,153],"prof-han-ys":[1560,1040],"prof-kim-hj":[1088,1425],"prof-lim-jy":[1434,1877],"prof-yoo-h":[413,531]};
  const wh = f => { const d = DIM[String(f).replace(/\.\w+$/, '')]; return d ? ` width="${d[0]}" height="${d[1]}"` : ''; };

  /* ---------- 아이콘 (lucide 스타일 선 아이콘) ---------- */
  const P = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    chevL: '<path d="m15 6-6 6 6 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    yt: '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4C5.9 5 12 5 12 5s6.1 0 8.1.6A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4C18.1 19 12 19 12 19s-6.1 0-8.1-.6A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    zoom: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>'
  };
  const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 사이트 데이터 ---------- */
  const IPSI = 'http://ipsi.hoseo.ac.kr/';
  const MENU = [
    { id: 'about', t: '학과소개', href: 'about.html', items: [
      { h: 'greeting', t: '인사말', img: 'prof-lim-jy.jpg', pos: '50% 12%', s: '학과장 임지영 교수가 전하는 학과의 출발과 앞으로의 방향',
        p: ['1989년 산업심리학과로 출발해 \'심리학과\'로 도약', '감정·인지·동기부터 뇌의 신경학적 메커니즘까지 아우르는 융합학문', '8가지 심리 관련 자격증 취득 지원', '학문 지도, 마음건강관리, 진로개발까지 전인적 성장 지원'],
        i: '긴 글을 읽기 편한 폭과 행간으로 다시 짜고, 학과장 사진을 함께 배치했습니다.' },
      { h: 'intro', t: '학과소개·비전', img: 'hero.jpg', s: '학과가 가르치는 것과 앞으로 되고자 하는 모습',
        p: ['인지·임상·상담·조직·소비자 분야를 균형 있게 교육', '학문적 깊이와 실무 역량을 함께 갖추는 커리큘럼', '비전: 지역사회에 실교육과 참사랑을 실현하는 심리서비스 분야의 국내 최고 학과'],
        i: '인사말과 겹치던 문단을 줄이고 소개와 비전만 남겼습니다.' },
      { h: 'talent', t: '인재상', img: 'gallery09.jpg', s: '학과가 길러 내려는 세 가지 인재',
        p: ['심리학적 인재: 전문성을 갖춘 열정적인 실행가형', '현장형 인재: 지역사회에 기여할 심리서비스 실무 역량', '바른인성 인재: 인간 존중과 책임감을 바탕으로 참사랑 실현'],
        i: '세 인재상을 나란히 비교할 수 있는 카드로 다시 구성했습니다.' },
      { h: 'career', t: '진로·자격증', img: 'gallery11.jpg', s: '졸업 후 진로 분야와 취득할 수 있는 자격증',
        p: ['기업 인사·컨설팅, 사회조사·리서치', '직업상담, 학습상담, 병원 정신과 등 상담·임상', '소비자·마케팅 분야', '자격증을 발급 기관과 함께 목록으로 안내'],
        i: '진로를 분야별로 묶고 자격증은 발급 기관과 함께 정리했습니다.' },
      { h: 'awards', t: '수상·취득후기', img: 'award.jpg', s: '학생들의 수상 실적과 전문상담교사 임용 후기',
        p: ['2019 중견기업 취업전략 발표 콘테스트 고용노동부지청장상 2팀 수상', '전문상담교사 임용 합격 선배 후기 3편'],
        i: '이미지 한 장이던 내용을 텍스트와 후기 카드로 바꿔 읽고 검색할 수 있게 했습니다.' },
      { h: 'council', t: '학생회', img: 'council-2026.jpg', pos: '50% 18%', s: '제37대 학생회 이음의 조직도',
        p: ['학회장·부학회장·총무', '기획·복지·사무·소통 4개 국'],
        i: '졸업생 대표 사진과 개인 이메일 노출을 없애고 조직도 중심으로 정리했습니다.' },
      { h: 'clubs', t: '동아리', img: 'club10.jpg', s: '학술·상담·운동 등 11개 동아리',
        p: ['휴머니스트·페이스오프·애드스토밍 등 학술 동아리', '줄리메(축구), 싸이클론(농구) 등 운동 동아리', '동아리별 사진과 활동 소개'],
        i: '동아리 11곳을 사진 카드로 한 화면에서 비교할 수 있게 했습니다.' }
    ] },
    { id: 'faculty', t: '교수소개', href: 'faculty.html', items: [
      { h: 'full', t: '전임교수', img: 'gallery07.jpg', s: '전임교수 6명의 전공, 관심 주제, 연락처',
        p: ['사진은 작게, 전공·관심 주제·연락처는 카드에 처음부터 표시', '누르지 않아도 이메일·전화 바로 연결'],
        i: '누르면 열리던 상세 패널을 없애고 모든 정보를 카드에 바로 보여 줍니다. 자리표시 전화번호는 실제 번호로 채웠습니다.' },
      { h: 'others', t: '명예·겸임·강사', img: 'gallery06.jpg', s: '명예교수, 겸임교수, 강사진 이력',
        p: ['명예교수 김명소', '겸임교수 오윤채', '강사 주영경·정우희의 학력과 경력'],
        i: '강사 이력을 타임라인으로 정리해 한눈에 읽히게 했습니다.' }
    ] },
    { id: 'curriculum', t: '교과과정', href: 'curriculum.html', items: [
      { h: 'goals', t: '교육목표', img: 'gallery12.jpg', s: '현장형 전문가를 기르는 네 가지 교육목표',
        p: ['바른 인성과 심리학적 전문성을 갖춘 현장형 인재', '산업사회 인간문제 전문가 육성', '1인 1프로젝트(자격증·공모전·인턴 등) 경험', '존중과 책임감으로 조직을 이끄는 인재'],
        i: '보고서 문체의 긴 문장을 목표 4개 카드로 줄였습니다.' },
      { h: 'courses', t: '교육과정', img: 'gallery01.jpg', s: '학년·학기별 전공 과목과 교육과정 특장점',
        p: ['1~4학년, 1·2학기 전공 과목 표', '영역 필터(예시 분류)', '산업조직·산업상담 2트랙, 현장전문가 연계강의'],
        i: '이미지로만 있던 과목표를 텍스트로 풀어 학년별로 탐색할 수 있게 했습니다.' },
      { h: 'map', t: '이수체계도', img: 'curriculum-map.jpg', contain: 1, s: '교과·비교과 위계를 보여 주는 이수체계도 원본',
        p: ['눌러서 크게 보기', '표로 정리한 교육과정과 함께 보조 자료로 제공'],
        i: '작은 이미지 한 장을 확대해 볼 수 있게 했습니다.' },
      { h: 'paths', t: '진출분야', img: 'gallery03.jpg', s: '인사·조직, 상담·임상, 광고·소비자 세 갈래 진출 분야',
        p: ['인사·조직: 컨설팅, 코칭, 기업 인사 및 HR 연구소', '상담·임상: 직업상담사, 임상심리사, 전문상담교사', '광고·소비자: 광고, 온라인 홍보, 소비자 심리'],
        i: '진출 분야를 세 갈래로 나누고 관련 동아리와 이어 줍니다.' }
    ] },
    { id: 'academics', t: '학사정보', href: 'academics.html', items: [
      { h: 'graduation', t: '졸업안내', img: 'gallery12.jpg', s: '졸업시험 규정과 면제 조건',
        p: ['전공 8과목 중 2과목 70점 이상 통과', 'A0 이상 과목, 자격증 합격 시 면제', '영어: 토익 500점 이상 면제 또는 전공영어 70점 이상'],
        i: '규정을 표와 목록으로 풀어 쓰고 아래의 면제 확인기와 연결했습니다.' },
      { h: 'checker', t: '졸업시험 면제 확인기', img: 'gallery01.jpg', s: '과목 성적·자격증·토익을 넣으면 통과 여부를 바로 계산',
        p: ['과목별 성적과 점수 입력', '자격증 필기·실기 합격 선택', '토익·전공영어 점수 입력', '결과를 즉시 표시'],
        i: '새로 만든 기능입니다. 규정을 읽고 직접 계산하던 과정을 대신합니다.' },
      { h: 'scholarship', t: '장학안내', img: 'hero.jpg', pos: '20% 50%', s: '대학 본부의 장학 안내 페이지로 연결',
        p: ['본부 페이지로 연결(새 창)', '학과 사이트에는 안내 카드로 표시'],
        i: '갑자기 사이트가 바뀌지 않도록 이동 전에 안내 카드를 거칩니다.' },
      { h: 'calendar', t: '학사일정', img: 'hero.jpg', pos: '80% 50%', s: '대학 본부의 학사일정 페이지로 연결',
        p: ['본부 페이지로 연결(새 창)', '학과 사이트에는 안내 카드로 표시'],
        i: '갑자기 사이트가 바뀌지 않도록 이동 전에 안내 카드를 거칩니다.' }
    ] },
    { id: 'community', t: '커뮤니티', href: 'community.html', items: [
      { h: 'notice', t: '공지사항', img: 'gallery09.jpg', s: '학과·대학의 최근 공지', p: ['최근 공지 6건', '제목을 누르면 원본 글이 새 창으로 열림', '목록 아래 \'원본 게시판에서 더 보기\''], i: '작성자 표기를 학과명으로 바로잡고 제목에 원본 글 링크를 걸었습니다.' },
      { h: 'activity', t: '학교·학과 활동', img: 'gallery10.jpg', s: '봉사·행사 등 학교와 학과의 활동', p: ['자원봉사, 사회봉사 이수 안내 등', '제목을 누르면 원본 글로 이동'], i: '날짜와 제목 중심 목록으로 정돈하고 원본 글로 연결했습니다.' },
      { h: 'press', t: '언론보도', img: 'gallery03.jpg', s: '언론에 소개된 호서대 소식', p: ['대학 전체 기사 3건', '제목을 누르면 원본 글로 이동'], i: '대학 전체 기사 위주라는 점을 안내문으로 밝혔습니다.' },
      { h: 'jobs', t: '취업정보', img: 'gallery11.jpg', s: '인턴·장학금·직무교육 모집 정보', p: ['청년 인턴 모집', '취·창업활동지원장학금', 'KT AIVLE School 지역추천제', '제목을 누르면 원본 글로 이동'], i: '취업정보를 별도 탭으로 두고 원본 글로 연결했습니다.' },
      { h: 'gallery', t: '갤러리', img: 'gallery05.jpg', s: '학과 활동 사진 12장', p: ['사진을 누르면 크게 보기(이전·다음, 키보드 이동)', '사진 아래 제목을 누르면 원본 글이 새 창으로 열림'], i: '사진 보기와 원본 글 이동을 분리했습니다. 사진은 크게 보기, 제목은 원본 링크입니다.' }
    ] },
    { id: 'admission', t: '입학', href: 'admission.html', items: [
      { h: 'guide', t: '입학 안내', img: 'gallery09.jpg', s: '입학 정보 요약과 입학홈페이지 연결', p: ['입학처 문의 041-540-5077', '입학홈페이지(모집요강·성적계산·입시상담)로 연결'], i: 'Q&A 하나뿐이던 입학 메뉴에 안내 페이지를 새로 만들었습니다.' },
      { h: 'faq', t: '자주 묻는 질문', img: 'gallery12.jpg', s: '입학 준비생이 궁금해할 질문 모음(예시)', p: ['열고 닫는 아코디언', '졸업시험·자격증·동아리 등', '답변은 예시이며 실제 문구가 아님'], i: '게시판 대신 한 화면에서 바로 답을 확인합니다.' },
      { h: 'contact', t: '문의하기', img: 'hero.jpg', pos: '60% 50%', s: '학과 사무실과 입학처 연락처', p: ['학과 사무실 041-560-8370', '이메일 iopsy@hoseo.edu', '천안캠퍼스 2호관 302호'], i: '전화·메일·위치를 한 곳에 모았습니다.' }
    ] }
  ];
  MENU.find(m => m.id === 'admission').items.splice(2, 0, { h: 'ipsi', t: '입학홈페이지', ext: IPSI, img: 'hero.jpg', pos: '40% 50%', s: '모집요강과 입시 정보를 볼 수 있는 입학처 사이트(새 창)', p: ['모집요강', '성적계산', '카카오톡 입시상담'], i: '본부 사이트로 이동하기 전 무엇이 있는지 미리 알려 줍니다.' });
  const hrefOf = (m, it) => it.ext || `${m.href}#${it.h}`;

  const PROFS = [
    { id: 'kim', ko: '김효정', en: 'Kim Hyo Jung', role: '교수', email: 'khj@hoseo.edu', tel: '041-560-8384', img: 'prof-kim-hj.jpg', pos: '50% 12%', major: '소비자정보', topics: ['광고심리학', '소비자심리학', 'AI·무인서비스·모바일결제 소비자행동'], deg: '서울대 소비자학 박사' },
    { id: 'du', ko: '두경희', en: 'KyungHee Du', role: '교수', email: 'kiku19@hoseo.edu', tel: '041-560-8389', img: 'prof-du-kh.jpg', pos: '50% 15%', major: '교육상담', topics: ['진로상담', '기업상담', '상담이론과 실제'], deg: '서울대 교육상담 박사' },
    { id: 'yoo', ko: '유훈', en: 'Hoon Yoo', role: '교수', email: 'daeilf@hoseo.edu', tel: '041-560-8373', img: 'prof-yoo-h.jpg', pos: '50% 15%', major: '교육학/교육상담', topics: ['학생상담', '장애인 고용·진로', '질적연구'], deg: '서울대 교육학 박사 · 한국상담학회 전문상담사 1급·상담심리사 1급' },
    { id: 'lim', ko: '임지영', en: 'Jeeyoung Lim', role: '학과장', email: 'littleicemachine@hoseo.edu', tel: '041-560-8376', img: 'prof-lim-jy.jpg', pos: '50% 12%', major: '임상심리', topics: ['성격심리', '이상심리', 'MMPI-2/MMPI-A', '중독·정신건강'], deg: 'Univ. of Minnesota 임상심리 Ph.D.' },
    { id: 'cha', ko: '차경호', en: 'KyeongHo Cha', role: '교수', email: 'chakh@hoseo.edu', tel: '041-560-8374', img: 'prof-cha-kh.jpg', pos: '50% 15%', major: '인지심리', topics: ['인지심리', '의사결정심리', '주관적 안녕감·삶의 질'], deg: 'Univ. of Alabama 심리학 Ph.D.' },
    { id: 'han', ko: '한영석', en: 'Youngseok Han', role: '교수', email: 'nicehan@hoseo.edu', tel: '041-560-8377', img: 'prof-han-ys.jpg', pos: '54% 28%', major: '산업심리', topics: ['조직심리', '인적자원개발', '리더십', '퍼실리테이션', '평가센터'], deg: '성균관대 산업심리학 박사' }
  ];

  const CLUBS = [
    ['휴머니스트', '학술', 'club01.jpg', '인사(HR) 전문가 특강으로 다양한 분야를 탐색하고, 산업(인사)심리학 이론에 기반한 역량평가 검사(심리검사, AC)를 개발하는 학술 동아리'],
    ['페이스오프', '상담·임상', 'club02.jpg', '상담·임상 분야에 관심 있는 학생들의 동아리. 상담기법 배우기, 모의 상담, 전문가 특강, 캠페인 참여, 투사적 검사 및 심리검사, 학술제 참여'],
    ['애드스토밍', '학술', 'club03.jpg', '광고심리와 소비자심리를 익혀 학과 홍보를 지원하는 학술 동아리'],
    ['줄리메', '운동', 'club04.jpg', '축구 동아리. 기본기 연습과 친선경기'],
    ['싸이클론', '운동', 'club05.jpg', '농구 동아리. 체력 향상, 선후배 경기'],
    ['신우회', '기타', 'club06.jpg', ''],
    ['피티콕', '학술', 'club07.jpg', '프레젠테이션 기술과 PPT 작성법을 배우는 학술 동아리'],
    ['퍼실하실', '학술', 'club08.jpg', '회의 퍼실리테이션 이론과 기법을 학습하고 회의 장면에 활용하는 학술 동아리'],
    ['심스틸러', '마케팅·리서치', 'club09.jpg', '소비자심리로 잠재 니즈를 파악하는 마케팅/리서치 동아리'],
    ['스프링(spring)', '학술', 'club10.jpg', '상담이론과 집단상담을 바탕으로 한 상담 실습 학술 동아리. 일대일 상담 실습, 집단상담 프로그램 제작, 내담자 되어보기, 역할연기'],
    ['HY;COLON', '학술', 'club11.jpg', '프로그래밍 언어로 데이터 분석 능력을 기르는 학술 동아리']
  ];

  const GAL = [
    ['gallery01.jpg', "심리학과 전예민 학생 참여, 고립·은둔 청년 인식개선 전시 '틈새상점' 성황리에 마무리"],
    ['gallery02.jpg', "전예민 학생, 고립·은둔 청년의 목소리를 전하는 인식개선 전시 '틈새상점' 참여"],
    ['gallery03.jpg', "국회 '청년이 묻고 국회가 듣는다' 경청 콘서트 참여"],
    ['gallery04.jpg', "정신건강 인식개선 캠페인 '마주해요 위크' 포스터", 1],
    ['gallery05.jpg', "정신건강 인식개선 캠페인 '마주해요 위크' 참여, 초록 리본으로 마음 숲 조성"],
    ['gallery06.jpg', '제80차 한국심리학회 연차학술대회 참여'],
    ['gallery07.jpg', '제80차 한국심리학회 연차학술대회 단체사진'],
    ['gallery08.jpg', '상담동아리 \'페이스오프\', 정신건강 인식개선 캠페인 개최'],
    ['gallery09.jpg', '「2026 글로벌융합대학 진로역량 프로그램」 운영, 고교생 500여 명 참여'],
    ['gallery10.jpg', '「창문밖모임」, 고립·은둔 청(소)년 회복 활동'],
    ['gallery11.jpg', '25년도 청소년 상담 아카데미 - 상담사의 하루'],
    ['gallery12.jpg', '[25-1 전공체험] 한올고등학교']
  ];
  const BOARD = {
    notice: [
      ['[앵커사업단] 2026학년도 로컬 창업동아리 모집 공고(~8/31)', '2026-08-17'],
      ['[창업중심대학사업단] 2026년 창업중심대학 모두의창업 대학리그', '2026-08-17'],
      ['[현장실습창업지원센터] 2026-2학기 창업대체학점 학생 모집', '2026-08-17'],
      ['2026학년도 2학기 취향저격 토익과정 모집', '2026-08-17'],
      ['[공학교육혁신센터] 2026 SC연계 반도체 디스플레이 직무교육 참가학생 모집', '2026-06-30'],
      ['[취업팀] 청년취업·멘토링 콘서트 개최 안내', '2026-05-31']
    ],
    activity: [
      ['2026년 제29회 경기도 청소년자원봉사대회', '2026-08-17'],
      ['2026 디지털 탄소저감 자원봉사 그린 웨일 교육 운영', '2026-08-17'],
      ['2027 충청 유니버시아드대회 자원봉사자 모집', '2026-08-17'],
      ['2026학년도 2학기 사회봉사 이수 절차 안내', '2026-08-17']
    ],
    press: [
      ["'영웅을 위한 식탁' 호서대 국가유공자에 식사 대접", '2026-08-17'],
      ["호서대, '2026 레드닷 디자인 어워드' 3년 연속 수상", '2026-08-17'],
      ['청년의 고립과 현실 무대에 올린 호서대 젊은연극제 4관왕', '2026-07-15']
    ],
    jobs: [
      ['[충남산학융합원] 2026 미래내일 일경험 지원사업 청년 인턴 모집', '2026-08-17'],
      ['[취업팀] 2026학년도 재학생 취·창업활동지원장학금 신청 안내', '2026-08-17'],
      ['[학교 추천] KT AIVLE School 9기 지역추천제 모집', '2025-12-29']
    ]
  };
  /* 원본 게시판(iopsy.hoseo.ac.kr) 연결: 글 번호는 research/community-links.json에서 가져옴. 시안의 제목은 원문을 줄여 쓴 것이라 글 번호로 짝을 맞췄다 */
  const SRC = 'https://iopsy.hoseo.ac.kr/Home/';
  const SRCB = {
    notice: ['MAPP_2108192271', [98884, 98883, 98882, 98881, 98885, 98886]],
    activity: ['MAPP_2108192272', [98904, 98902, 98900, 98896]],
    press: ['MAPP_2210142167', [98877, 98865, 98872]],
    jobs: ['MAPP_2112151925', [98893, 98880, 94773]],
    gallery: ['MAPP_2108132251', [100695, 100242, 100084, 100085, 98981, 98444, 98441, 98381, 94012, 91889]]
  };
  const GAL_POST = [0, 1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9]; /* GAL 순서 → SRCB.gallery 글 */
  const listUrl = k => `${SRC}BBSList.mbz?action=${SRCB[k][0]}`;
  const postUrl = (k, n) => SRCB[k][1][n] ? `${SRC}BBSView.mbz?action=${SRCB[k][0]}&schIdx=${SRCB[k][1][n]}` : listUrl(k);
  const BOARD_NAME = { notice: '공지사항', activity: '학교·학과 활동', press: '언론보도', jobs: '취업정보', gallery: '갤러리' };
  const ext = (u, t, cls = '') => `<a${cls ? ' class="' + cls + '"' : ''} href="${u}" target="_blank" rel="noopener">${t}${ic('ext')}<span class="sr"> (새 창)</span></a>`;
  const GRADES = {
    1: [['심리학입문', '심리학과AI'], ['심리학 원서강독']],
    2: [['학습심리학', '인사심리학', '성격심리학', '진로상담'], ['심리통계법', '조직심리학', '심리검사', '상담이론과실제', '동기와정서']],
    3: [['심리학 연구방법', '소비자 심리와AI', '임상심리학', '범죄심리', '인적자원 개발', '사회심리학', '발달심리학'], ['인지심리학', '지역사회 공동체심리학', '아동청소년 상담', '집단상담', '코칭심리', '산업심리 실무응용', '퍼실리테이션의 이해와활용', '상담심리 실습', '심리적사고와 의사결정']],
    4: [['건강심리학', '산업심리 세미나', '이상심리', '가족상담', '인사노무 실무', '직무분석과 역량모델링', '예술심리치료', '진로탐색과 설계'], ['진로설계와 취업전략', '광고심리학', '심리검사 제작/실습', '특수아상담', '기업상담', '창의적 의사결정심리', '심리 서비스와법', '심리평가 실습', '의사소통 심리학', '조직개발']]
  };
  /* 영역 배정은 시안용 예시 분류 (학과 공식 분류 아님) */
  const AREA = {
    org: ['인사심리학', '조직심리학', '인적자원 개발', '산업심리 실무응용', '퍼실리테이션의 이해와활용', '코칭심리', '산업심리 세미나', '인사노무 실무', '직무분석과 역량모델링', '조직개발'],
    clin: ['진로상담', '심리검사', '상담이론과실제', '임상심리학', '아동청소년 상담', '집단상담', '상담심리 실습', '이상심리', '가족상담', '예술심리치료', '진로탐색과 설계', '진로설계와 취업전략', '심리검사 제작/실습', '특수아상담', '기업상담', '심리평가 실습', '지역사회 공동체심리학']
  };
  const areaOf = n => AREA.org.includes(n) ? 'org' : AREA.clin.includes(n) ? 'clin' : 'gen';

  /* ---------- 현재 페이지 ---------- */
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const curMenu = MENU.find(m => m.href === file);

  /* ---------- 헤더 / 푸터 ---------- */
  function buildChrome() {
    const skip = document.createElement('a');
    skip.className = 'skip'; skip.href = '#main'; skip.textContent = '본문 바로가기';
    document.body.prepend(skip);

    const hd = $('#site-header');
    if (hd) {
      hd.className = 'site-header';
      hd.innerHTML = `<div class="hd-in">
        <a class="brand" href="index.html" aria-label="호서대학교 심리학과 홈"><span class="logos"><img class="l-white" src="${IMG}hoseo-info04tab_sym_2026_05_white.png" alt=""><img class="l-dark" src="${IMG}hoseo-info04tab_sym_2026_05.png" alt="호서대학교"></span><b>심리학과</b></a>
        <nav class="gnav" aria-label="주 메뉴"><ul>${MENU.map(m => `<li><a class="top" href="${m.href}"${m === curMenu ? ' aria-current="page"' : ''}>${m.t}</a></li>`).join('')}</ul>
          <div class="mega" id="mega"><div class="mega-grid">${MENU.map(m => `<div><h3><a href="${m.href}">${m.t}</a></h3><ul>${m.items.map(it => `<li><a href="${hrefOf(m, it)}"${it.ext ? ' target="_blank" rel="noopener"' : ''}>${it.t}${it.ext ? ic('ext') : ''}</a></li>`).join('')}</ul></div>`).join('')}</div></div>
        </nav>
        <a class="btn-explore" href="explore.html">${ic('compass')}둘러보기</a>
        <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="전체 메뉴 열기">${ic('menu', 'm')}${ic('x', 'x')}</button>
      </div>
      <div class="drawer" id="drawer">${MENU.map(m => `<details><summary>${m.t}${ic('down')}</summary>${m.items.map(it => `<a href="${hrefOf(m, it)}"${it.ext ? ' target="_blank" rel="noopener"' : ''}>${it.t}</a>`).join('')}</details>`).join('')}<a class="btn" href="explore.html">${ic('compass')}세부 페이지 둘러보기</a></div>`;

      const setSolid = () => hd.classList.toggle('solid', scrollY > 24);
      setSolid(); addEventListener('scroll', setSolid, { passive: true });

      let t;
      const open = () => { clearTimeout(t); hd.classList.add('mega-open'); };
      const close = () => { clearTimeout(t); t = setTimeout(() => hd.classList.remove('mega-open'), 120); };
      const nav = $('.gnav', hd);
      nav.addEventListener('mouseenter', open);
      hd.addEventListener('mouseleave', close);
      nav.addEventListener('focusin', open);
      hd.addEventListener('focusout', e => { if (!hd.contains(e.relatedTarget)) close(); });
      addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          hd.classList.remove('mega-open');
          if (document.body.classList.contains('menu-open')) toggleDrawer(false);
        }
      });
      const burger = $('.burger', hd);
      function toggleDrawer(v) {
        const wasOn = document.body.classList.contains('menu-open');
        const on = typeof v === 'boolean' ? v : !wasOn;
        document.body.classList.toggle('menu-open', on);
        burger.setAttribute('aria-expanded', on);
        burger.setAttribute('aria-label', on ? '전체 메뉴 닫기' : '전체 메뉴 열기');
        $('#drawer').toggleAttribute('inert', !on);
        if (on && !wasOn) { const f = drawerFocusables()[1]; if (f) f.focus(); }
        else if (!on && wasOn && $('#drawer').contains(document.activeElement)) burger.focus();
      }
      const drawerFocusables = () => $$('.burger, #drawer summary, #drawer a[href]').filter(x => x.offsetParent !== null && !(x.tagName === 'A' && x.parentElement.tagName === 'DETAILS' && !x.parentElement.open));
      hd.addEventListener('keydown', e => {
        if (e.key !== 'Tab' || !document.body.classList.contains('menu-open')) return;
        const f = drawerFocusables(); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      $('#drawer').setAttribute('inert', '');
      burger.addEventListener('click', () => toggleDrawer());
      $$('#drawer a').forEach(a => a.addEventListener('click', () => { if (a.getAttribute('href').split('#')[0] === file || a.getAttribute('href').startsWith('#')) toggleDrawer(false); }));
      /* 바깥(헤더 빈 곳·본문) 탭하면 닫기 */
      document.addEventListener('click', e => { if (document.body.classList.contains('menu-open') && !e.target.closest('#drawer, .burger, .brand')) toggleDrawer(false); });
      /* 햄버거를 쓰는 조건은 CSS와 같다(좁은 화면, 또는 호버 없는 터치 태블릿) */
      const burgerMQ = matchMedia('(max-width:899px), (hover:none) and (pointer:coarse) and (max-width:1199px)');
      const onMQ = e => { if (!e.matches) toggleDrawer(false); };
      burgerMQ.addEventListener ? burgerMQ.addEventListener('change', onMQ) : burgerMQ.addListener(onMQ);
    }

    const ft = $('#site-footer');
    if (ft) {
      ft.className = 'site-footer';
      ft.innerHTML = `<div class="wrap"><div class="ft-grid">
        <div><img src="${IMG}hoseo-info04tab_sym_2026_05_white.png" alt="호서대학교" width="133" height="30"><address>호서대학교 심리학과 <span class="en">Department of Psychology</span><br>천안캠퍼스 2호관 302호 · 041-560-8370<br><a href="mailto:iopsy@hoseo.edu">iopsy@hoseo.edu</a></address>
          <div class="sns" style="margin-top:8px"><a style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)" href="https://www.instagram.com/ind_psychology" target="_blank" rel="noopener">${ic('insta')}인스타그램<span class="sr"> (새 창)</span></a><a style="background:transparent;color:#fff;border-color:rgba(255,255,255,.4)" href="https://www.youtube.com/@TV-nr8pg" target="_blank" rel="noopener">${ic('yt')}유튜브<span class="sr"> (새 창)</span></a></div></div>
        <div><h2>바로가기</h2><ul>${MENU.map(m => `<li><a href="${m.href}">${m.t}</a></li>`).join('')}<li><a href="explore.html">세부 페이지 둘러보기</a></li></ul></div>
        <div><h2>관련 사이트</h2><ul><li><a href="${IPSI}" target="_blank" rel="noopener">입학홈페이지${ic('ext')}</a></li><li><a href="http://www.hoseo.ac.kr/Home/Contents.mbz?action=MAPP_1708300193" target="_blank" rel="noopener">장학안내(본부)${ic('ext')}</a></li><li><a href="http://www.hoseo.ac.kr/Home/Contents.mbz?action=MAPP_2405312496" target="_blank" rel="noopener">학사일정(본부)${ic('ext')}</a></li></ul></div>
      </div><div class="ft-bottom"><strong>본 페이지는 리디자인 시안입니다</strong><span>실제 학과 공식 사이트가 아니며 일부 문구는 예시입니다.</span></div></div>`;
    }
  }

  /* ---------- 다이얼로그 ---------- */
  /* 열림 200~240ms, 닫힘 140ms(퇴장이 더 빠름). Esc·배경·닫기 버튼이 같은 경로를 탄다 */
  /* 닫힌 뒤 정리: DOM에서 빼고 연 버튼으로 포커스 복귀(close 이벤트와 직접 호출 어느 쪽이든 한 번만) */
  function finish(d) {
    if (d._done) return; d._done = true;
    d.remove(); const o = d._opener;
    if (o && o.isConnected && o.focus) o.focus();
  }
  function closeDialog(d) {
    if (!d.open || d.classList.contains('closing')) return;
    const done = () => { if (d.open) d.close(); finish(d); };
    if (reduce) { done(); return; }
    d.classList.add('closing');
    setTimeout(done, 140);
  }
  function openDialog(html, cls = '', from) {
    const d = document.createElement('dialog');
    d.innerHTML = `<div class="${cls}">${html}</div>`;
    document.body.appendChild(d);
    d._opener = from || document.activeElement;
    d.addEventListener('close', () => finish(d));
    d.addEventListener('cancel', e => { e.preventDefault(); closeDialog(d); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) closeDialog(d); });
    d.showModal();
    const cb = d.querySelector('.dlg-close'); if (cb) cb.focus();
    if (from && !reduce) { /* 누른 썸네일·카드 위치에서 커지는 것처럼 보이도록 transform-origin 지정 */
      const a = from.getBoundingClientRect(), b = d.getBoundingClientRect();
      d.style.transformOrigin = `${Math.round(a.left + a.width / 2 - b.left)}px ${Math.round(a.top + a.height / 2 - b.top)}px`;
    }
    return d;
  }
  const closeBtn = `<button class="dlg-close" type="button" data-close aria-label="닫기">${ic('x')}</button>`;

  function lightbox(list, i, cls = '', from) {
    const render = anim => { /* 사진 넘김 페이드는 클릭일 때만(키보드 조작에는 모션 없음) */
      const it = list[i], sw = anim ? ' class="lb-swap"' : '';
      d.querySelector('.lb-body').innerHTML = `<img src="${IMG}${it.src}"${wh(it.src)}${sw} alt="${esc(it.alt)}"><p${sw}>${esc(it.alt)}</p>` + (list.length > 1 ? `<div class="lb-nav"><button type="button" data-step="-1" aria-label="이전 사진">${ic('chevL')}</button><button type="button" data-step="1" aria-label="다음 사진">${ic('chevR')}</button></div>` : '');
    };
    const d = openDialog(`${closeBtn}<div class="lb-body lb ${cls}"></div>`, '', from);
    d.setAttribute('aria-label', '사진 크게 보기');
    render();
    d.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) { i = (i + +b.dataset.step + list.length) % list.length; render(true); } });
    /* 터치: 좌우로 쓸면 이전/다음, 아래로 길게 쓸면 닫기(이수체계도처럼 스크롤되는 큰 이미지는 제외) */
    if (!cls) {
      let sx = 0, sy = 0, t0 = 0;
      d.addEventListener('touchstart', e => { if (e.touches.length !== 1) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
      d.addEventListener('touchend', e => {
        const t = e.changedTouches[0]; if (!t || !t0) return;
        const dx = t.clientX - sx, dy = t.clientY - sy; t0 = 0;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) { i = (i + (dx < 0 ? 1 : -1) + list.length) % list.length; render(true); }
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) closeDialog(d);
      }, { passive: true });
    }
    d.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { i = (i + 1) % list.length; render(); }
      if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; render(); }
    });
  }

  /* ---------- 렌더러 ---------- */
  function profCard(p, tag) {
    if (tag === 'a') return `<a class="prof-mini-item" href="faculty.html#full"><img src="${IMG}${p.img}"${wh(p.img)} alt="" style="object-position:${p.pos}" loading="lazy"><span><b>${p.ko}</b> <small>${p.role}</small><em>전공 ${p.major}</em></span></a>`;
    return `<article class="prof-card"><div class="ph"><img src="${IMG}${p.img}"${wh(p.img)} alt="${p.ko} 교수 사진" style="object-position:${p.pos}" loading="lazy"></div><div class="tx"><div class="role">${p.role}</div><h3>${p.ko} <span class="en">${p.en}</span></h3>
      <p class="major"><b>전공</b> ${p.major}</p><p class="deg">${p.deg}</p>
      <ul class="topics" aria-label="관심 주제">${p.topics.map(t => `<li>${t}</li>`).join('')}</ul>
      <div class="contact"><a href="mailto:${p.email}">${ic('mail')}<span class="sr">이메일 </span>${p.email}</a><a href="tel:${p.tel.replace(/-/g, '')}">${ic('phone')}<span class="sr">전화 </span>${p.tel}</a></div></div></article>`;
  }
  function board(key, n) {
    const rows = BOARD[key].slice(0, n || 99).map(([t, d], i) => `<li><span class="t">${ext(postUrl(key, i), esc(t))}</span><span class="d">${d}</span><span class="w">작성자 심리학과</span></li>`).join('');
    return `<ul class="board">${rows}</ul>` + (n ? '' : `<p class="board-more">${ext(listUrl(key), '원본 게시판에서 더 보기', 'link-arrow')}</p>`);
  }
  function gal(list, idxs) {
    return idxs.map(i => { const g = list[i]; return `<figure><button type="button" data-gal="${i}" aria-label="${esc(g[1])} 사진 크게 보기"><img src="${IMG}${g[0]}"${wh(g[0])} alt="${esc(g[1])}" loading="lazy"${g[2] ? 'class="poster"' : ''}></button><figcaption>${ext(postUrl('gallery', GAL_POST[i]), esc(g[1]))}</figcaption></figure>`; }).join('');
  }

  function renderAll() {
    $$('[data-render]').forEach(el => {
      const k = el.dataset.render;
      if (k === 'profs-home') el.innerHTML = PROFS.map(p => profCard(p, 'a')).join('');
      else if (k === 'profs') el.innerHTML = PROFS.map(p => profCard(p)).join('');
      else if (k.startsWith('board:')) { const [, key, n] = k.split(':'); el.innerHTML = board(key, +n); }
      else if (k.startsWith('board-more:')) el.innerHTML = ext(listUrl(k.split(':')[1]), '원본 게시판에서 더 보기', 'link-arrow');
      else if (k === 'gallery') el.innerHTML = gal(GAL, GAL.map((_, i) => i));
      else if (k === 'news') {
        const pick = [0, 4, 2, 5, 8];
        el.innerHTML = pick.map((i, n) => `<a class="news-item${n === 0 ? ' big' : ''}" href="${postUrl('gallery', GAL_POST[i])}" target="_blank" rel="noopener"><img src="${IMG}${GAL[i][0]}"${wh(GAL[i][0])} alt="" loading="lazy"><span class="tx"><h3>${esc(GAL[i][1])}${ic('ext')}<span class="sr"> (새 창)</span></h3></span></a>`).join('');
      } else if (k === 'clubs') {
        el.innerHTML = CLUBS.map(c => `<article class="card club lift"><div class="ph"><img src="${IMG}${c[2]}"${wh(c[2])} alt="${c[0]} 동아리 활동 사진" loading="lazy"></div><div class="tx"><span class="chip kind">${c[1]}</span><h3>${c[0]}</h3><p>${c[3] || '소개 준비 중입니다.'}</p></div></article>`).join('');
      } else if (k === 'curriculum') curriculum(el);
      else if (k === 'checker') checker(el);
      else if (k === 'faq') faq(el);
    });
    document.addEventListener('click', e => {
      const g = e.target.closest('[data-gal]');
      if (g) lightbox(GAL.map(x => ({ src: x[0], alt: x[1] })), +g.dataset.gal, '', g);
      const m = e.target.closest('[data-map]');
      if (m) lightbox([{ src: 'curriculum-map.jpg', alt: '이수체계도: 학년별 교과·비교과 위계' }], 0, 'map', m);
    });
    $$('i[data-i]').forEach(i => { i.outerHTML = ic(i.dataset.i); });
  }

  /* ---------- 교육과정 ---------- */
  function curriculum(el) {
    const AREAS = [['all', '전체'], ['gen', '일반 심리'], ['org', '인사/조직'], ['clin', '상담/임상']];
    let gr = 1, ar = 'all';
    el.innerHTML = `<div class="local-tabs"><div class="tablist" role="tablist" aria-label="학년 선택">${[1, 2, 3, 4].map(g => `<button class="tab" role="tab" type="button" data-g="${g}" aria-selected="${g === 1}" tabindex="${g === 1 ? 0 : -1}">${g}학년</button>`).join('')}</div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 22px" role="group" aria-label="과목 영역 필터"><span class="note" style="margin-right:6px">영역 필터 <span class="badge">예시 분류</span></span>${AREAS.map(a => `<button type="button" class="tab" data-a="${a[0]}" aria-pressed="${a[0] === 'all'}" style="border:1.5px solid var(--line)">${a[1]}</button>`).join('')}</div>
      <div class="grid g2" id="cur-out" aria-live="polite"></div>
      <p class="note" style="margin-top:20px">과목 목록은 이수체계도 이미지를 읽어 옮긴 것입니다. 영역 분류는 시안을 위한 예시이며 학과 공식 분류가 아닙니다.</p>`;
    const out = $('#cur-out', el);
    const draw = () => {
      out.innerHTML = [0, 1].map(s => {
        const list = GRADES[gr][s].filter(n => ar === 'all' || areaOf(n) === ar);
        return `<section class="card pad" style="animation:fade .35s var(--ease)"><h3 class="h-sub">${s + 1}학기 <span class="note" style="font-weight:500">${list.length}과목</span></h3>${list.length ? `<ul class="dots">${list.map(n => `<li>${n}${ar === 'all' ? '' : ''}</li>`).join('')}</ul>` : '<p class="note">이 영역의 과목이 없습니다. 다른 영역을 선택해 보세요.</p>'}</section>`;
      }).join('');
    };
    el.addEventListener('click', e => {
      const g = e.target.closest('[data-g]'), a = e.target.closest('[data-a]');
      if (g) { gr = +g.dataset.g; $$('[data-g]', el).forEach(b => { const on = b === g; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); draw(); }
      if (a) { ar = a.dataset.a; $$('[data-a]', el).forEach(b => { const on = b === a; b.setAttribute('aria-pressed', on); b.style.background = on ? 'var(--brand)' : ''; b.style.color = on ? '#fff' : ''; }); draw(); }
    });
    el.addEventListener('keydown', e => {
      const t = e.target.closest('[data-g]'); if (!t) return;
      const all = $$('[data-g]', el); let i = all.indexOf(t);
      if (e.key === 'ArrowRight') i = (i + 1) % 4; else if (e.key === 'ArrowLeft') i = (i + 3) % 4; else return;
      e.preventDefault(); all[i].focus(); all[i].click();
    });
    const first = $('[data-a="all"]', el); first.style.background = 'var(--brand)'; first.style.color = '#fff';
    draw();
  }

  /* ---------- FAQ (예시) ---------- */
  function faq(el) {
    const Q = [
      ['심리학과에서는 무엇을 배우나요?', '인지, 임상, 상담, 조직, 소비자 등 다양한 심리 분야를 균형 있게 배우고, 학문적 깊이와 실무 역량을 함께 키웁니다.'],
      ['졸업 후 어떤 자격증을 취득할 수 있나요?', '전문상담교사, 임상심리사, 직업상담사, 청소년상담사, 소비자심리전문가, 인사조직심리사, 검색광고마케터, 사회조사분석사 등의 취득을 학과가 지원합니다.'],
      ['졸업시험은 어떻게 치르나요?', '전공 8과목 중 2과목에서 70점 이상을 받아야 하고, 영어는 토익 500점 이상 또는 전공영어시험 70점 이상이 필요합니다. 학사정보의 면제 확인기에서 직접 계산해 볼 수 있습니다.'],
      ['상담이나 임상에 관심이 있으면 어떤 활동을 할 수 있나요?', '상담 동아리 페이스오프, 스프링에서 모의 상담과 상담 실습을 할 수 있습니다.'],
      ['입학 관련 문의는 어디로 하나요?', '입학 전형은 입학처(041-540-5077)로, 학과 생활과 교육과정은 학과 사무실(041-560-8370)로 문의해 주세요.']
    ];
    el.innerHTML = `<div class="acc">${Q.map((q, i) => `<div class="acc-item"><h3 style="margin:0;font-size:inherit"><button class="acc-q" type="button" aria-expanded="false" aria-controls="fa${i}" id="fq${i}"><span>${q[0]}<span class="badge">예시</span></span>${ic('plus')}</button></h3><div class="acc-a" id="fa${i}" role="region" aria-labelledby="fq${i}"><div><p>${q[1]}</p></div></div></div>`).join('')}</div>`;
    el.addEventListener('click', e => { const b = e.target.closest('.acc-q'); if (b) b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); });
  }

  /* ---------- 졸업시험 면제 확인기 ---------- */
  function checker(el) {
    const inRange = (x, max) => x !== null && x >= 0 && x <= max;
    const GR = ['', 'A+', 'A0', 'B+', 'B0', 'C+', 'C0', 'D+', 'D0', 'F'];
    /* 자격증 필기 합격 → 면제 과목은 과목명(SUBJ의 값)으로 고정. 실기 합격은 전공시험 전체 면제 */
    const S = { intro: '심리학입문', stat: '심리통계', org: '조직심리학', hr: '인사심리학', cog: '인지심리학', couns: '상담이론과 실제', cons: '소비자심리학', career: '진로상담' };
    const SUBJ = Object.values(S); /* 과목명 8개: 표시와 면제 매핑이 같은 상수를 쓴다 */
    const CERT = [['직업상담사', S.couns], ['청소년상담사', S.couns], ['임상심리사', S.couns], ['사회조사분석사', S.stat]];
    el.innerHTML = `<div class="checker"><div>
      <h3 class="h-sub">1. 전공과목 8과목</h3>
      <div class="subj-head"><span>과목</span><span>수강 성적</span><span>시험 점수</span></div>
      ${SUBJ.map((s, i) => `<div class="subj" data-i="${i}"><label class="nm" for="g${i}">${s}</label><select id="g${i}" name="grade${i}" autocomplete="off" aria-label="${s} 성적"><option value="">성적 없음</option>${GR.slice(1).map(g => `<option>${g}</option>`).join('')}</select><input id="sc${i}" name="score${i}" autocomplete="off" type="number" min="0" max="100" inputmode="numeric" placeholder="점수" aria-label="${s} 졸업시험 점수"><span class="st" id="st${i}">기준: 성적 A0 이상이면 시험 면제</span></div>`).join('')}
      <h3 class="h-sub" style="margin-top:36px">2. 자격증</h3>
      ${CERT.map((c, i) => `<div class="optrow"><span>${c[0]}<small class="note" style="display:block;font-weight:400">관련 과목: ${c[1]}</small></span><select id="c${i}" name="cert${i}" autocomplete="off" aria-label="${c[0]} 합격 여부"><option value="">해당 없음</option><option value="w">필기 합격</option><option value="p">실기 합격</option></select></div>`).join('')}
      <h3 class="h-sub" style="margin-top:36px">3. 영어</h3>
      <div class="grid g2" style="gap:16px"><div><label class="fld" for="toeic">토익 점수 (정규토익·호서모의토익)</label><input id="toeic" name="toeic" autocomplete="off" type="number" min="0" max="990" inputmode="numeric" placeholder="예: 520"></div><div><label class="fld" for="eng">전공영어시험 점수</label><input id="eng" name="eng" autocomplete="off" type="number" min="0" max="100" inputmode="numeric" placeholder="예: 72"></div></div>
      <label class="chkrow"><input type="checkbox" id="job" name="job" autocomplete="off"> 취업계 대상자 (재직증명서 + 4대보험 가입증명서 제출)</label>
    </div>
    <aside class="result" aria-labelledby="rs-h"><h3 id="rs-h">확인 결과</h3><div id="rs" aria-live="polite"></div></aside></div>`;
    const v = id => $('#' + id, el).value;
    const num = id => { const x = parseFloat(v(id)); return isNaN(x) ? null : x; };
    function calc() {
      const exempt = SUBJ.map(() => null);
      let all = false, allBy = '';
      CERT.forEach((c, i) => {
        const val = v('c' + i);
        if (val === 'p') { all = true; allBy = c[0] + ' 실기 합격'; }
        if (val === 'w') { const j = SUBJ.indexOf(c[1]); if (!exempt[j]) exempt[j] = c[0] + ' 필기 합격으로 면제'; }
      });
      let pass = 0; const lines = [];
      SUBJ.forEach((s, i) => {
        const g = v('g' + i), sc = num('sc' + i);
        const scOK = inRange(sc, 100);
        let why = null;
        if (all) why = allBy + '으로 전공시험 면제';
        else if (g === 'A+' || g === 'A0') why = `성적 ${g}로 면제`;
        else if (exempt[i]) why = exempt[i];
        else if (scOK && sc >= 70) why = `시험 ${sc}점으로 통과`;
        const row = $('.subj[data-i="' + i + '"]', el);
        row.classList.toggle('on', !!why);
        $('#st' + i, el).textContent = why ? '충족: ' + why : (sc === null ? '기준: 성적 A0 이상이면 시험 면제' : !scOK ? '점수는 0~100 사이로 입력하세요(무효)' : `시험 ${sc}점: 70점 이상이 필요합니다`);
        if (why) { pass++; lines.push(s); }
      });
      /* 전공시험은 취업계와 무관. 영어시험은 토익·전공영어·취업계(면제) 중 하나로 충족 */
      const majorOK = pass >= 2;
      const toeic = num('toeic'), eng = num('eng'), job = $('#job', el).checked;
      let engWhy = null, engBad = '';
      if (inRange(toeic, 990) && toeic >= 500) engWhy = `토익 ${toeic}점으로 면제`;
      else if (inRange(eng, 100) && eng >= 70) engWhy = `전공영어 ${eng}점으로 통과`;
      else if (job) engWhy = '취업계 대상자로 영어시험 면제';
      if (!engWhy) {
        if (toeic !== null && !inRange(toeic, 990)) engBad += '토익 점수는 0~990 사이로 입력하세요(무효). ';
        if (eng !== null && !inRange(eng, 100)) engBad += '전공영어 점수는 0~100 사이로 입력하세요(무효). ';
      }
      const engOK = !!engWhy;
      const both = majorOK && engOK;
      const miss = [majorOK ? '' : '전공시험', engOK ? '' : '영어시험'].filter(Boolean).join('·');
      $('#rs', el).innerHTML = `<div class="verdict ${both ? 'ok' : 'no'}">${ic(both ? 'check' : 'alert')}<div>${both ? '졸업시험 통과' : '졸업시험 미통과'}<small>${both ? '전공시험과 영어시험을 모두 충족했습니다' : miss + '이(가) 아직 충족되지 않았습니다'}</small></div></div>
        <div class="verdict ${majorOK ? 'ok' : 'no'}">${ic(majorOK ? 'check' : 'alert')}<div>전공시험 ${majorOK ? '통과' : '미통과'} (${pass}/8과목 충족, 2과목 필요)<small>${all ? allBy + ': 전공시험 면제' : majorOK ? '통과·면제 과목: ' + lines.join(', ') : `${2 - pass}과목이 더 필요합니다`}</small></div></div>
        <div class="meter" aria-hidden="true"><i style="transform:scaleX(${Math.min(pass, 2) / 2})"></i></div>
        <div class="verdict ${engOK ? 'ok' : 'no'}">${ic(engOK ? 'check' : 'alert')}<div>영어시험 ${engOK ? '통과' : '미통과'}<small>${engWhy || engBad + '토익 500점 이상 또는 전공영어 70점 이상(취업계 대상자는 면제)'}</small></div></div>
        <p class="note">규정 요약: 전공 8과목 중 2과목 70점 이상, A0 이상 과목은 면제, 자격증 필기 합격은 관련 과목 면제, 실기 합격은 전공시험 면제. 취업계는 영어시험만 면제하며 전공시험에는 영향이 없습니다. 이 계산은 참고용이며 최종 판단은 학과 사무실(041-560-8370)에서 확인하세요.</p>`;
    }
    el.addEventListener('input', calc); /* select·체크박스도 input을 발생시키므로 하나로 충분 */
    calc();
  }

  /* file:// 에서 pushState/replaceState가 막히는 브라우저가 있어, 실패하면 location.hash로 대신한다 */
  function setHash(h, replace) {
    try { history[replace ? 'replaceState' : 'pushState'](null, '', '#' + h); }
    catch (_) { try { replace ? location.replace('#' + h) : (location.hash = h); } catch (__) {} }
  }

  /* ---------- 탭 ---------- */
  function initTabs() {
    const syncGroups = [];
    $$('[data-tabs]').forEach(root => {
      const tabs = $$('[role="tab"]', root);
      if (!tabs.length) return;
      const sync = root.dataset.tabs === 'page';
      const panelOf = t => document.getElementById(t.getAttribute('aria-controls'));
      /* 크로스페이드: 이전 패널은 제자리에 겹쳐 둔 채 100ms에 사라지고, 새 패널은 220ms에 들어온다.
         이전 패널이 흐름에서 빠지므로 높이는 새 패널 기준으로 한 번에 바뀌어 중간에 튀지 않는다.
         연속 클릭해도 transition이 현재 값에서 이어받는다(키프레임 재시작 없음). */
      const endLeave = p => { clearTimeout(p._t); p.hidden = true; p.classList.remove('leaving'); p.style.cssText = ''; };
      function select(t, opts = {}) {
        const target = panelOf(t), animate = !opts.first && !reduce;
        const wasHidden = !target || target.hidden;
        const leaving = tabs.map(panelOf).filter(p => p && p !== target && !p.hidden);
        const geo = leaving.map(p => [p.offsetTop, p.offsetLeft, p.offsetWidth]);
        tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
        leaving.forEach((p, k) => {
          if (!animate) { endLeave(p); return; }
          if (p.classList.contains('leaving')) return;
          p.style.top = geo[k][0] + 'px'; p.style.left = geo[k][1] + 'px'; p.style.width = geo[k][2] + 'px';
          p.classList.add('leaving'); p._t = setTimeout(() => endLeave(p), 140);
        });
        if (target) {
          if (target.classList.contains('leaving')) { clearTimeout(target._t); target.classList.remove('leaving'); target.style.cssText = ''; }
          else if (wasHidden) {
            target.hidden = false;
            if (animate) { target.classList.add('enter-from'); void target.offsetWidth; target.classList.remove('enter-from'); }
          }
        }
        if (opts.focus) t.focus();
        if (opts.scroll) scrollToTabs(root);
        const sc = t.parentElement; if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: t.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      }
      const byKey = k => tabs.find(t => t.dataset.tab === k);
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => { select(t); if (sync) setHash(t.dataset.tab); });
        t.addEventListener('keydown', e => {
          let j = null;
          if (e.key === 'ArrowRight') j = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
          else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = tabs.length - 1;
          if (j === null) return;
          e.preventDefault(); select(tabs[j], { focus: true }); if (sync) setHash(tabs[j].dataset.tab);
        });
      });
      const initial = (sync && byKey(location.hash.slice(1))) || tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
      select(initial, { first: true });
      if (sync) {
        if (location.hash && byKey(location.hash.slice(1))) setTimeout(() => scrollToTabs(root, true), 60);
        syncGroups.push(() => { const t = byKey(location.hash.slice(1)); if (t) select(t, { scroll: true }); });
      }
    });
    /* 해시 변경(링크·직접 입력)과 뒤로/앞으로 가기(pushState 항목은 hashchange가 없을 수 있음) 모두 전역 리스너 하나로 처리 */
    if (syncGroups.length) {
      const run = () => syncGroups.forEach(f => f());
      addEventListener('hashchange', run); addEventListener('popstate', run);
    }
  }
  function scrollToTabs(root, instant) {
    const b = $('.banner');
    const y = (b ? b.getBoundingClientRect().bottom + scrollY : 0) - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hd'));
    scrollTo({ top: Math.max(0, y), behavior: instant || reduce ? 'auto' : 'smooth' });
  }

  /* ---------- 스크롤 진입 ---------- */
  function initReveal() {
    const sel = '.sec-head,.card:not(.club),.club,.prose,.quick li,.news-item,.prof-card:not(.hscroll .prof-card),.hscroll,.board,.acc,.gal figure,.split>*,.vision,.place,.cta .wrap>*,.contact-list,.result,.goal,.quote,.timeline,.mapbtn,.explore>*';
    const els = $$(sel).filter(e => !e.closest('.hero') && !e.closest('dialog') && !e.closest('[data-reveal-skip]'));
    if (reduce || !('IntersectionObserver' in window)) return; /* 미지원·감소 모션: reveal 클래스를 달지 않아 모두 처음부터 보임 */
    const seen = new Set();
    const list = els.filter(e => !els.some(o => o !== e && o.contains(e) && o.matches('.card,.club,.split>*,.hscroll,.explore>*,.timeline')) || e.matches('.card'));
    list.forEach(e => {
      if (seen.has(e)) return; seen.add(e);
      const r = e.getBoundingClientRect();
      if (e.getClientRects().length && r.top < innerHeight && r.bottom > 0) return; /* 처음부터 화면 안에 있는 요소는 애니메이션 없이 즉시 보임 */
      const sibs = [...e.parentElement.children].filter(c => list.includes(c));
      const idx = Math.min(sibs.indexOf(e), 5);
      e.classList.add('reveal'); e.style.transitionDelay = idx * 60 + 'ms';
    });
    const show = e => {
      if (e.classList.contains('in')) return;
      io.unobserve(e); e.classList.add('in');
      const d = parseFloat(e.style.transitionDelay) || 0;
      setTimeout(() => { e.classList.remove('reveal', 'in'); e.style.transitionDelay = ''; }, 450 + d + 80);
    };
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) show(en.target); }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach(e => io.observe(e));
    /* IO 콜백이 늦을 때 대비: 잠시 뒤 이미 화면 안인데 아직 숨겨진 요소를 보이게 한다 */
    setTimeout(() => $$('.reveal:not(.in)').forEach(e => { const r = e.getBoundingClientRect(); if (e.getClientRects().length && r.top < innerHeight && r.bottom > 0) show(e); }), 1200);
  }

  /* ---------- 아코디언(정적) ---------- */
  function initAcc() {
    document.addEventListener('click', e => { const b = e.target.closest('.acc-q'); if (b && !b.closest('[data-render]')) b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true'); });
  }

  /* ---------- 둘러보기 ---------- */
  function initExplore() {
    const root = $('#explore'); if (!root) return;
    const flat = [];
    MENU.forEach(m => m.items.forEach(it => flat.push({ m, it })));
    const tree = $('.tree', root), pv = $('.preview', root);
    tree.innerHTML = MENU.map(m => `<h3 id="tg-${m.id}">${m.t}</h3><div role="group" aria-labelledby="tg-${m.id}">${m.items.map(it => { const i = flat.findIndex(f => f.it === it); return `<button type="button" data-n="${i}" aria-current="false" tabindex="-1">${it.t}${it.ext ? ic('ext') : ic('chevR')}</button>`; }).join('')}</div>`).join('');
    const btns = $$('button', tree);
    let cur = -1;
    function show(i, o = {}) {
      if (i < 0 || i >= flat.length) return;
      cur = i; const { m, it } = flat[i];
      btns.forEach((b, j) => { const on = j === i; b.setAttribute('aria-current', on); b.tabIndex = on ? 0 : -1; });
      const ext = !!it.ext;
      const html = `<div class="pv-img${it.contain ? ' contain' : ''}"><img src="${IMG}${it.img}"${wh(it.img)} alt="${esc(it.t)} 대표 사진" style="object-position:${it.pos || '50% 40%'}"></div>
        <div class="pv-body"><span class="chip">${m.t}</span><h2>${it.t}</h2><p class="sum">${it.s}</p>
        <ul class="checks">${it.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="imp"><strong>개선 포인트</strong><span>${it.i}</span></div>
        <a class="btn" href="${hrefOf(m, it)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${ext ? '입학홈페이지 열기(새 창)' : '페이지로 이동'}${ic(ext ? 'ext' : 'right')}</a>
        <button class="btn line to-tree" type="button" data-to-tree>메뉴 목록으로 돌아가기</button></div>`;
      /* 이전 미리보기는 제자리에서 100ms에 사라지고 새 미리보기는 220ms에 들어온다.
         연속 클릭 시 남은 이전 것을 먼저 치운다. 키보드 이동(o.focus)은 모션 없이 바로 교체 */
      $$('.pv-out', pv).forEach(n => n.remove());
      const nu = document.createElement('div'); nu.className = 'pv-in'; nu.innerHTML = html;
      const old = $('.pv-in', pv);
      if (old && !reduce && !o.focus) {
        old.classList.add('pv-out'); old.setAttribute('aria-hidden', 'true'); setTimeout(() => old.remove(), 130);
        nu.classList.add('enter-from'); pv.appendChild(nu); void nu.offsetWidth; nu.classList.remove('enter-from');
      } else { pv.textContent = ''; pv.appendChild(nu); }
      if (o.hash !== false) setHash(m.id + '-' + it.h, true);
      if (o.scroll && matchMedia('(max-width:899px)').matches) pv.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (o.focus) btns[i].focus();
    }
    pv.addEventListener('click', e => { if (e.target.closest('[data-to-tree]')) { tree.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); btns[cur] && btns[cur].focus({ preventScroll: true }); } });
    tree.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.n, { scroll: true }); });
    tree.addEventListener('keydown', e => {
      const b = e.target.closest('button'); if (!b) return;
      let i = +b.dataset.n;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = Math.min(i + 1, flat.length - 1);
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = Math.max(i - 1, 0);
      else if (e.key === 'Home') i = 0; else if (e.key === 'End') i = flat.length - 1;
      else if (e.key === 'Enter') { e.preventDefault(); const { m, it } = flat[i]; if (it.ext) window.open(it.ext, '_blank', 'noopener'); else location.href = hrefOf(m, it); return; }
      else return;
      e.preventDefault(); show(i, { focus: true });
    });
    const h = location.hash.slice(1);
    const start = flat.findIndex(f => f.m.id + '-' + f.it.h === h);
    show(start >= 0 ? start : 0, { hash: start >= 0 });
  }

  /* ---------- 실행 ---------- */
  buildChrome();
  renderAll();
  initTabs();
  initAcc();
  initExplore();
  initReveal();
})();

/* 비공식 시안 표시 (공개 배포 시 공식 사이트로 오인되지 않도록) */
(function () {
  if (document.querySelector('.mockup-badge')) return;
  var b = document.createElement('div');
  b.className = 'mockup-badge';
  b.setAttribute('role', 'note');
  b.textContent = '비공식 리디자인 시안 · 호서대학교 공식 사이트가 아닙니다';
  document.body.appendChild(b);
})();
