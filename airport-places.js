const AIRPORT_PLACES = [
  {
    spotId: 'airport', walkOrder: 1, type: '라운지 · 뷔페', airportZone: 'airside',
    airportZoneLabel: '출국심사 후 · 2층 면세구역',
    name: '더 센즈 레저 라운지 (The SENS Leisure Lounge)',
    area: '공항 내부 · 2층 7번 게이트 인근',
    dist: '국제선 출발 2층 · 보안검색 통과 후 오른쪽 끝 7번 게이트 부근',
    gmap: 'The SENS Leisure Lounge Phu Quoc International Airport',
    rating: 4.5, reviews: '640+',
    tip: '4일차 20:45 밤비행기 탑승 전 가족 휴식 1순위! PP카드·제휴카드 또는 사전 입장권(약 28~30달러)으로 핫푸드 뷔페·쌀국수·음료·주류 무제한 + 샤워실·안마의자 이용 가능 (05:30~24:00).',
    menu: '핫푸드 뷔페 · 즉석 쌀국수 · 음료/주류 무제한 + 안마의자·샤워실',
    priceNote: 'PP카드/제휴카드 무료 또는 3시간 이용권 약 28~30 USD (사전예약 추천)',
    photos: ['sens_store', 'sens_buffet', 'sens_chair'],
    photoTitle: '푸꾸옥 공항 더 센즈 라운지 현장 사진',
    photoCaptions: ['더 센즈 라운지 좌석 공간', '라운지 뷔페 코너', '안마의자 휴식 공간'],
    items: [
      { ko: '라운지 3시간 이용권 (음식·음료·주류 무제한)', en: 'The SENS Lounge 3-Hour Pass (All-Inclusive Buffet & Drinks)', vnd: '700,000 ~ 750,000 VND', krw: '약 38,500 ~ 41,300원', isRep: true, desc: 'PP카드/라운지 제휴 신용카드 소지 시 무료 입장 가능 (클룩·마이리얼트립 사전예약 가능).', photo: 'sens_buffet' },
      { ko: '라운지 즉석 베트남 쌀국수 & 핫푸드 뷔페', en: 'Fresh Vietnamese Pho & Hot Food Buffet', vnd: '라운지 포함 (Free)', krw: '이용권 포함', isRep: true, desc: '따뜻한 소고기 쌀국수, 볶음밥, 스프링롤, 샐러드, 제철 과일 제공.', photo: 'sens_noodle' },
      { ko: '안마의자 · 샤워실 · 고속 Wi-Fi 휴식', en: 'Massage Chairs & Shower Facilities', vnd: '라운지 포함 (Free)', krw: '이용권 포함', isRep: false, desc: '12:00 체크아웃 후 밤비행기 탑승 전 개운하게 샤워하고 쉴 수 있어 가족 여행객 만족도 최고.', photo: 'sens_chair' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 2, type: '공항 식당 · 바', airportZone: 'airside',
    airportZoneLabel: '출국심사 후 · 2층 면세구역',
    name: '하이네켄 바 & 키친 (Heineken Bar & Kitchen)',
    area: '공항 내부 · 2층 국제선 면세구역',
    dist: '국제선 보안검색·출국심사 통과 후 면세구역 메인 홀',
    gmap: 'Phu Quoc International Airport International Departure',
    rating: 4.2, reviews: '380+',
    tip: '푸꾸옥 국제선 출국장 내부의 핵심 식당·바! 시내보다 비싸지만(USD 기준 표시) 남은 베트남 동(VND) 털기에 좋습니다. 생수는 비싼 에비앙 말고 다사니 등 일반 생수를 요청하세요!',
    menu: '소고기 쌀국수 · 치킨 데리야키 반미 · 하이네켄 생맥주 · 커피',
    priceNote: '푸꾸옥 공항 면세구역 가격(USD/VND 결제 가능 · 시내 대비 3~4배 수준)',
    photos: ['heineken_store', 'heineken_pho', 'heineken_beer'],
    photoTitle: '푸꾸옥 공항 하이네켄 바 & 키친 사진',
    photoCaptions: ['공항 하이네켄 바 카운터', '출국장 쌀국수 식사', '하이네켄 생맥주'],
    items: [
      { ko: '베트남 소고기 쌀국수 (퍼보)', en: 'Vietnamese Beef Pho Noodle Soup (Phở Bò)', vnd: '300,000 ~ 450,000 VND', krw: '약 16,500 ~ 24,800원', isRep: true, desc: '출국 전 마지막으로 먹는 따뜻한 소고기 쌀국수 (약 12~18 USD 선).', photo: 'heineken_pho' },
      { ko: '치킨 데리야키 반미 / 햄치즈 샌드위치', en: 'Chicken Teriyaki Banh Mi / Ham & Cheese Sandwich', vnd: '180,000 ~ 250,000 VND', krw: '약 9,900 ~ 13,800원', isRep: true, desc: '간단하게 요기하거나 기내 탑승 전 나눠 먹기 좋은 바게트 반미·샌드위치.', photo: 'heineken_banhmi' },
      { ko: '하이네켄 생맥주 / 아이스 커피 / 일반 생수', en: 'Heineken Draft Beer / Iced Coffee / Bottled Water (Dasani)', vnd: '60,000 ~ 150,000 VND', krw: '약 3,300 ~ 8,300원', isRep: false, desc: '※ 생수 구매 시 에비앙(약 4~5달러) 대신 저렴한 일반 생수(Dasani/Aquafina)를 달라고 말씀하세요!', photo: 'heineken_beer' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 3, type: '공항 카페 · 스낵', airportZone: 'airside',
    airportZoneLabel: '출국심사 후 · 2층 면세구역',
    name: '스타 카페 & 게이트 스낵바 (Star Cafe)',
    area: '공항 내부 · 2층 탑승 게이트 앞',
    dist: '보안검색 통과 후 탑승 게이트 대기 구역 인접',
    gmap: 'Star Cafe Phu Quoc International Airport',
    rating: 4.1, reviews: '290+',
    tip: '탑승 직전 게이트 앞에서 시원한 베트남 연유커피(쓰어다), 크루아상 샌드위치, 기내 반입용 생수와 과자를 간편하게 사기 좋습니다.',
    menu: '아이스 연유커피(쓰어다) · 크루아상 샌드위치 · 생과일 주스',
    priceNote: '공항 면세구역 카페 기준 참고가 (남은 동 현금·카드 결제 가능)',
    photos: ['starcafe_store', 'starcafe_coffee', 'starcafe_croissant'],
    photoTitle: '공항 출국장 스타 카페 사진',
    photoCaptions: ['공항 스타 카페 매장', '베트남 아이스 연유커피', '크루아상 샌드위치'],
    items: [
      { ko: '베트남 아이스 연유커피 (까페 쓰어다)', en: 'Vietnamese Iced Milk Coffee (Cà Phê Sữa Đá)', vnd: '80,000 ~ 110,000 VND', krw: '약 4,400 ~ 6,100원', isRep: true, desc: '귀국 비행기 기다리며 마지막으로 마시는 달콤한 베트남 연유커피.', photo: 'starcafe_coffee' },
      { ko: '햄치즈 크루아상 / 반미 샌드위치', en: 'Ham & Cheese Croissant / Banh Mi Sandwich', vnd: '110,000 ~ 160,000 VND', krw: '약 6,100 ~ 8,800원', isRep: true, desc: '아이들과 가볍게 나눠 먹기 좋은 바삭한 크루아상과 베이커리.', photo: 'starcafe_croissant' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 4, type: '공항 쌀국수 · 식사', airportZone: 'airside',
    airportZoneLabel: '출국심사 후 · 2층 면세구역',
    name: '빅볼 / 공항 누들 & 라이스 코너 (Big Bowl)',
    area: '공항 내부 · 2층 출발 게이트 구역',
    dist: '보안검색 통과 후 2층 출발 홀 식음료 코너',
    gmap: 'Big Bowl Phu Quoc International Airport',
    rating: 4.1, reviews: '420+',
    tip: '베트남 주요 공항 대표 쌀국수 브랜드! (※ 푸꾸옥 공항 국제선 출국장은 시기별 매장 구성이 간소하게 변동될 수 있어, 안 보이면 바로 옆 하이네켄 바 키친에서 쌀국수를 드실 수 있습니다.)',
    menu: '소고기 쌀국수(퍼보) · 치킨 볶음밥 · 스프링롤',
    priceNote: '베트남 공항 빅볼 참고가 (131,000 ~ 220,000 VND)',
    photos: ['bigbowl_store', 'bigbowl_pho', 'bigbowl_rice'],
    photoTitle: '공항 누들 & 라이스 코너 사진',
    photoCaptions: ['공항 빅볼 매장', '소고기 쌀국수', '치킨 볶음밥'],
    items: [
      { ko: '빅볼 소고기 쌀국수 (퍼보)', en: 'Special Beef Pho (Phở Bò Đặc Biệt)', vnd: '135,000 ~ 210,000 VND', krw: '약 7,400 ~ 11,600원', isRep: true, desc: '진한 소고기 육수에 부드러운 양지가 올라간 공항 인기 쌀국수.', photo: 'bigbowl_pho' },
      { ko: '베트남식 치킨 볶음밥', en: 'Vietnamese Chicken Fried Rice (Cơm Chiên Gà)', vnd: '145,000 ~ 195,000 VND', krw: '약 8,000 ~ 10,700원', isRep: false, desc: '향신료가 적어 아이들이 잘 먹는 공항 볶음밥 메뉴.', photo: 'bigbowl_rice' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 5, type: '항공사 라운지', airportZone: 'airside',
    airportZoneLabel: '출국심사 후 · 2층 면세구역',
    name: '베트남항공 로투스 라운지 (Lotus Lounge)',
    area: '공항 내부 · 2층 면세구역 중앙',
    dist: '국제선 보안검색 통과 후 2층 중앙 라운지 구역',
    gmap: 'Lotus Lounge Phu Quoc International Airport',
    rating: 4.4, reviews: '310+',
    tip: '베트남항공·대한항공 등 스카이팀 비즈니스 클래스 또는 엘리트 플러스 등급 이용객 전용 라운지입니다. 활주로 뷰를 보며 뷔페·쌀국수·과일을 즐길 수 있습니다.',
    menu: '라운지 핫푸드 뷔페 · 쌀국수 · 과일 · 와인 & 음료',
    priceNote: '스카이팀 비즈니스/우수회원 전용 (일반 유료·PP카드는 [더 센즈 라운지] 이용)',
    photos: ['lotus_store', 'lotus_buffet'],
    photoTitle: '베트남항공 로투스 라운지 사진',
    photoCaptions: ['로투스 라운지 입구', '활주로 뷰 뷔페 코너'],
    items: [
      { ko: '로투스 라운지 뷔페 & 베트남 쌀국수', en: 'Lotus Lounge Buffet, Pho & Fresh Fruits', vnd: '스카이팀 대상자 무료', krw: '대상자 무료', isRep: true, desc: '베트남 전통 요리, 샐러드, 과일, 디저트와 주류·음료가 상시 제공됩니다.', photo: 'lotus_buffet' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 6, type: '1층 카페 · 매점', airportZone: 'landside',
    airportZoneLabel: '수속 전 · 1층 입국/체크인홀',
    name: '공항 1층 도착·체크인홀 카페 & 매점 (PQC Arrival Cafe)',
    area: '공항 내부 · 1층 일반구역 (수속 전)',
    dist: '1층 입국장 출구 및 출발 체크인 카운터 앞 일반 대합실',
    gmap: 'Phu Quoc International Airport Terminal',
    rating: 4.2, reviews: '520+',
    tip: '1일차 08:50 도착 후 차량 대기하며 쓰어다·반미로 가볍게 요기하기 좋습니다. ※ 4일차 귀국 시 1층 체크인홀은 좌석과 식당이 매우 적으니 소나시(차로 7분)에서 식사 후 수속 시간에 맞춰 입장하세요!',
    menu: '아이스 쓰어다(연유커피) · 반미 샌드위치 · 생수 · 스낵',
    priceNote: '1층 일반구역 카페 참고가 (현금 VND 결제 편리)',
    photos: ['arrival_store', 'arrival_coffee'],
    photoTitle: '푸꾸옥 공항 1층 대합실 & 카페 사진',
    photoCaptions: ['푸꾸옥 국제공항 터미널 내부', '아이스 연유커피와 반미'],
    items: [
      { ko: '아이스 쓰어다 & 반미 샌드위치 세트', en: 'Iced Milk Coffee (Cà Phê Sữa Đá) & Banh Mi', vnd: '110,000 ~ 160,000 VND', krw: '약 6,100 ~ 8,800원', isRep: true, desc: '1일차 오전 도착 직후 픽업 차량 기다리며 간단히 아침 요기하기 좋습니다.', photo: 'arrival_coffee' }
    ]
  }
].map(place => ({
  ...place,
  category: 'airport_inside',
  photos: place.photos.map(p => `images/airport/${p}.jpg`),
  menuItems: place.items.map(({ photo, ...item }) => ({
    ...item,
    img: photo ? `images/airport/${photo}.jpg` : ''
  }))
}));
