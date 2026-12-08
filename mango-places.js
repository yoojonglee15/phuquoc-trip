const MANGO_GOOGLE_RATING_DATE = '2026.12.06';
const MANGO_PLACES = [
  {
    spotId: 'kingkong', walkOrder: 1, type: '반미 식당', mangoType: '손질 망고',
    name: '엠어이 반미 (EMOI Bánh Mì)', area: '중부 · 킹콩마트',
    dist: '킹콩마트 본점 맞은편 · 116 Trần Hưng Đạo',
    gmap: 'EMOI Bánh Mì 116 Trần Hưng Đạo Phú Quốc',
    mapCid: '15662155110988401786', googleRating: 4.4,
    tip: '바로 먹을 손질 망고는 400~500g 한 팩. 망고 컵에는 코코넛 플레이크가 들어갑니다.',
    menu: '손질 망고 80,000동 / 400~500g',
    priceNote: 'EAT IT 배달 메뉴 가격 · 배달료 별도',
    photos: ['emoi_store'], photoCaptions: ['킹콩마트 맞은편 엠어이 반미 입구'],
    sources: [
      { label: '메뉴·가격·음식 사진 · EAT IT', url: 'https://eatit.vn/venue/emoi-banh-mi/' },
      { label: '매장 사진 · TRVLOGUE', url: 'https://www.trvlogue.com/en/phu-quoc-central-dining' }
    ],
    items: [
      { ko: '손질 생망고 (400~500g)', en: 'Mango · Xoài chín cắt sẵn', price: 80000, desc: '먹기 좋게 썬 잘 익은 생망고 한 팩.', photo: 'emoi_mango' },
      { ko: '손질 애플망고 (400~500g)', en: 'Apple mango · Xoài táo cắt sẵn', price: 140000, desc: '먹기 좋게 잘라 포장한 애플망고 한 팩.', photo: 'emoi_apple' },
      { ko: '생망고 컵 (1컵)', en: 'Mango cup · Ly xoài', price: 40000, desc: '잘게 썬 생망고에 코코넛 플레이크를 얹은 한 컵.', photo: 'emoi_cup' },
      { ko: '생망고 눈꽃빙수', en: 'Mango snowflake bingsu · Bingsu xoài', price: 230000, desc: '우유 눈꽃 얼음에 생망고와 아이스크림을 올립니다.', photo: 'emoi_bingsu' },
      { ko: '숯불 돼지고기 반미', en: 'Pork BBQ banh mi · Bánh mì thịt nướng', price: 65000, desc: '바게트에 숯불 돼지고기, 양파, 생고추를 넣은 반미. 아이가 먹을 때는 고추를 빼 달라고 하세요.', photo: 'emoi_banhmi' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 3, type: '반미 식당', mangoType: '손질 망고',
    name: '방고 반미 & 망고 (BANGO)', area: '중부 · 소나시',
    dist: '소나시 킹콩마트 앞 · Sonasea Villas & Resort, Đường Bào',
    gmap: 'BANGO Banh mi Mango Bingsu Sonasea Phu Quoc',
    mapCid: '14541746246953693883', googleRating: 4.8,
    tip: '반미와 함께 손질 망고를 주문할 수 있습니다. 컵 메뉴는 코코넛이 들어갑니다.',
    menu: '손질 망고 80,000동 · 망고 컵 40,000동',
    priceNote: 'EAT IT 배달 메뉴 가격 · 배달료 별도',
    photos: ['bango_store'], photoCaptions: ['소나시 방고 입구와 야외 좌석'],
    sources: [
      { label: '메뉴·가격·음식 사진 · EAT IT', url: 'https://eatit.vn/venue/bango-banh-mi/' },
      { label: '매장 사진 · Tripadvisor', url: 'https://www.tripadvisor.co.kr/Restaurant_Review-g469418-d34688868-Reviews-BANGO_Banh_mi_Mango_Bingsu-Phu_Quoc_Island_Kien_Giang_Province.html' }
    ],
    items: [
      { ko: '프리미엄 손질 망고 (1팩)', en: 'Premium mango · Xoài cắt sẵn', price: 80000, desc: '바로 먹을 수 있게 손질한 생망고.', photo: 'bango_cut' },
      { ko: '손질 애플망고 (1팩)', en: 'Apple mango · Xoài táo cắt sẵn', price: 140000, desc: '손질해서 포장한 생 애플망고.', photo: 'bango_apple' },
      { ko: '코코넛 생망고 컵 (1컵)', en: 'Coconut snow mango cup · Ly xoài dừa', price: 40000, desc: '생망고를 코코넛 토핑과 함께 먹는 컵 메뉴.', photo: 'bango_cup' },
      { ko: '생망고 눈꽃빙수', en: 'Mango snowflake bingsu · Bingsu xoài', price: 240000, desc: '생망고를 올린 눈꽃빙수.', photo: 'bango_bingsu' },
      { ko: '숯불 돼지고기 반미', en: 'Pork BBQ banh mi · Bánh mì thịt nướng', price: 70000, desc: '숯불 돼지고기를 넣은 방고의 대표 반미.', photo: 'bango_banhmi' }
    ]
  },
  {
    spotId: 'sunsettown', walkOrder: 2, type: '카페', mangoType: '손질 망고',
    name: '카페 그린 선셋타운점 (Cafe Green)', area: '남부 · 선셋타운',
    dist: '선셋타운 시계탑 앞 · 88 Amafi',
    gmap: 'CAFE GREEN SUNSET TOWN 88 Amafi Phú Quốc',
    mapCid: '8516669909496455547', googleRating: 4.7,
    tip: '망고만 먹고 싶으면 메뉴의 과일 코너에서 망고를 주문하면 됩니다.',
    menu: '손질 망고 70,000동 · 생망고 빙수 200,000동',
    priceNote: 'EAT IT 배달 메뉴 가격 · 배달료 별도',
    photos: ['green_sunset_store'], photoCaptions: ['선셋타운 카페 그린 매장'],
    sources: [
      { label: '메뉴·가격·음식 사진 · EAT IT', url: 'https://eatit.vn/ko/venue/cafe-green/' },
      { label: '매장·주소 · 마이푸꾸옥', url: 'https://myphuquoc.net/business/cafe-green-sunset-town' }
    ],
    items: [
      { ko: '손질 생망고 (1인분)', en: 'Mango · Xoài cắt sẵn', price: 70000, desc: '배달 메뉴의 과일 코너에 있는 생망고.', photo: 'green_sunset_cut' },
      { ko: '생망고 눈꽃빙수 (1그릇)', en: 'Mango bingsu · Bingsu xoài', price: 200000, desc: '눈꽃 얼음에 생망고를 올린 빙수.', photo: 'green_sunset_bingsu' },
      { ko: '망고 크로플 (1접시)', en: 'Mango croffle · Croffle xoài', price: 120000, desc: '망고를 곁들인 크로플.', photo: 'green_sunset_croffle' }
    ]
  },
  {
    spotId: 'hotel', walkOrder: 7, type: '베이커리 카페', mangoType: '손질 망고',
    name: '로로 베이커리 & 카페 (Lolo)', area: '중부 · 소나시',
    dist: '소나시 빌라 & 리조트 상가 S11–S12 · Đường Bào',
    gmap: 'LOLO BAKERY & CAFE Sonasea Phú Quốc',
    mapCid: '15941288028399601779', googleRating: 4.4,
    tip: '과일 메뉴에서 망고만 따로 주문할 수 있습니다. 빙수는 방문 후기에서 매장 M 사이즈 200,000동으로 확인했습니다.',
    menu: '생망고 70,000동 · 생망고 빙수 220,000동',
    priceNote: '아래 가격은 EAT IT 배달 메뉴 기준 · 배달료 별도',
    photos: ['lolo_store'], photoCaptions: ['소나시 로로 베이커리 매장'],
    sources: [
      { label: '배달 메뉴·가격·음식 사진 · EAT IT', url: 'https://eatit.vn/ko/venue/lolo-bakery-cafe/' },
      { label: '매장 사진 · TRVLOGUE', url: 'https://www.trvlogue.com/ko/phu-quoc-roro-bakery-review' },
      { label: '매장 구매가 · 방문 후기', url: 'https://soso-cho.tistory.com/entry/푸꾸옥-껌디디-내돈내산-추천-메뉴와-로로베이커리-망고빙수-먹방-코스' }
    ],
    items: [
      { ko: '손질 생망고 (1인분)', en: 'Mango · Xoài cắt sẵn', price: 70000, desc: '과일 코너에서 주문할 수 있는 망고 단품.', photo: 'lolo_cut' },
      { ko: '생망고 빙수 (1그릇)', en: 'Mango bingsu · Bingsu xoài', price: 220000, desc: '빙수 위와 속에 생망고 조각이 들어갑니다.', photo: 'lolo_bingsu' },
      { ko: '망고 홀케이크 (1개)', en: 'Whole mango cake · Bánh kem xoài', price: 300000, desc: '망고를 올린 홀케이크. 당일 재고를 확인하세요.', photo: 'lolo_cake' }
    ]
  },
  {
    spotId: 'kingkong', walkOrder: 1, type: '과일 노점', mangoType: '통망고',
    name: '망고언니 (Mango Sister)', area: '중부 · 킹콩마트',
    dist: '킹콩마트 본점 건너편 · 돌담의 108번지 표지와 초록색 한글 간판',
    gmap: 'Mango Sister 푸꾸옥 망고언니 King Kong Mart Trần Hưng Đạo Phú Quốc',
    mapCid: '3759979728750579117', googleRating: 4.4,
    tip: '노랗게 익은 망고를 골라 무게를 달아 삽니다. 손질이 필요하면 먼저 부탁해 보세요.',
    menu: '잘 익은 생망고 40,000~50,000동 / kg',
    priceNote: '2026년 10월 2일 방문 기록 · 당일 시세에 따라 변동',
    photos: ['sister_store'], photoCaptions: ['망고언니 한글 간판과 과일 진열대'],
    sources: [{ label: '가격·매대 사진 · 푸꾸옥사랑', url: 'https://www.phuquoclove.com/post/푸꾸옥-망고언니는-망고-1kg을-4만-동부터-파는-중부-과일가게입니다' }],
    items: [
      { ko: '잘 익은 생망고 (1kg)', en: 'Ripe mango · Xoài chín', price: 40000, maxPrice: 50000, desc: '매대의 노란 망고를 골라 무게로 구매합니다.', photo: 'sister_mango' }
    ]
  },
  {
    spotId: 'kingkong', walkOrder: 1, type: '마트', mangoType: '통망고·손질 팩',
    name: '킹콩마트 즈엉동 본점 (King Kong Mart)', area: '중부 · 킹콩마트',
    dist: '킹콩마트 본점 과일 코너 · 141A Trần Hưng Đạo',
    gmap: 'King Kong Mart 141A Trần Hưng Đạo Dương Đông Phú Quốc',
    mapCid: '10141486557940620243', googleRating: 4.4,
    tip: '과일 코너에서 냉장 손질 팩과 통망고를 찾을 수 있습니다. 손질 팩은 중량을 함께 비교하세요.',
    menu: '손질 망고 20,000~34,000동 / 팩 · 통망고 40,000동 / kg',
    priceNote: '손질 팩은 2026년 11월 매장 참고가 · 통망고는 EAT IT 배달 가격',
    photos: ['kingkong_store', 'kingkong_produce'], photoCaptions: ['즈엉동 킹콩마트 본점 입구', '킹콩마트 과일 코너'],
    sources: [
      { label: '손질 망고 시세 · Phu Quoc World', url: 'https://phuquoc.world/en/guides/food-and-shopping-prices/' },
      { label: '통망고 배달 가격 · EAT IT', url: 'https://eatit.vn/venue/king-kong-mart/' },
      { label: '과일 코너·손질 망고 사진 · 방문 후기', url: 'https://luckygl.tistory.com/entry/푸꾸옥-킹콩마트-망고-Sim-Coffee-후기?category=1251230' },
      { label: '본점 입구 사진 · Asia Trip Atlas', url: 'https://asiatripatlas.com/king-kong-mart-phu-quoc/' }
    ],
    items: [
      { ko: '손질 생망고 (1팩)', en: 'Cut mango · Xoài cắt sẵn', price: 20000, maxPrice: 34000, desc: '손질해서 포장한 망고. 사진은 같은 매장에서 구매한 손질 망고의 예입니다.', photo: 'kingkong_cut' },
      { ko: '잘 익은 통망고 (1kg)', en: 'Ripe mango · Xoài chín', price: 40000, desc: '껍질이 붙은 생망고. 사진은 배달 메뉴의 상품 이미지입니다.', photo: 'kingkong_whole' }
    ]
  },
  {
    spotId: 'sunsettown', walkOrder: 3, type: '베트남 식당', mangoType: '통망고',
    name: '마담 칸 선셋타운점 (Madam Khanh)', area: '남부 · 선셋타운',
    dist: '선셋타운 · 164 Amafil, An Thới',
    gmap: 'Madam Khanh 164 Amafil Sunset Town An Thoi Phu Quoc',
    mapCid: '5282871166576467114', googleRating: 4.8,
    tip: '해산물·베트남 요리 식당으로 신선한 과일 메뉴에 깟쭈 망고를 올려놓고 있습니다. 손질이 필요하면 주문할 때 확인하세요.',
    menu: '깟쭈 생망고 100,000동 / kg',
    priceNote: 'EAT IT 배달 메뉴 가격 · 배달료 별도',
    photos: ['madam_store'], photoTitle: '선셋타운 마담 칸 매장 사진', photoCaptions: ['선셋타운 마담 칸(Madam Khanh) 매장 외관'],
    sources: [{ label: '메뉴·가격·상품 사진 · EAT IT', url: 'https://eatit.vn/ko/venue/madam-khanh/' }],
    items: [
      { ko: '깟쭈 생망고 (1kg · 2~3개)', en: 'Cat Chu mango · Xoài cát chu', price: 100000, desc: '1kg에 2~3개로 안내된 생망고.', photo: 'madam_cut' },
      { ko: '해물 볶음밥', en: 'Seafood fried rice · Cơm chiên hải sản', price: 150000, desc: '해산물을 곁들인 볶음밥.', photo: 'madam_fried_rice' }
    ]
  },
  {
    spotId: 'grandworld', walkOrder: 8, type: '과일 노점', mangoType: '즉석 손질',
    name: '그랜드월드 생과일 노점 (Le Puro 앞)', area: '북부 · 그랜드월드',
    dist: 'Le Puro Coffee–Wine–Cigar 앞 · Vietnam Fresh Fruit Juice 간판',
    gmap: 'Le Puro Grand World Phu Quoc',
    tip: '고른 망고를 즉석에서 깎아 포장해 준 방문 기록이 있습니다. 노점이므로 자리가 변동될 수 있습니다.',
    menu: '즉석 손질 망고 50,000~60,000동 / kg',
    priceNote: '2024년 12월 현장 가격표 사진 기준 · 현재 가격과 운영 여부는 현장 확인',
    photos: ['grand_stall_store', 'grand_stall_prices'], photoCaptions: ['노점 뒤 Le Puro 간판', '1kg에 50,000동과 60,000동이 적힌 현장 가격표'],
    sources: [{ label: '현장 가격표·손질 사진 · 방문 후기', url: 'https://passingcode.tistory.com/66' }],
    items: [
      { ko: '즉석 손질 생망고 (1kg)', en: 'Fresh-cut mango · Xoài chín cắt tại chỗ', price: 50000, maxPrice: 60000, desc: '현장 가격표에 두 등급의 망고가 있었으며, 고른 망고를 썰어 포장해 준 사례입니다.', photo: 'grand_stall_cut' }
    ]
  },
  {
    spotId: 'airport', walkOrder: 4, type: '야시장 과일 노점', mangoType: '통망고',
    name: '소나시 야시장 과일 노점', area: '중부 · 소나시',
    dist: 'Sonasea Night Market 과일 진열대 · 지도는 야시장 기준',
    gmap: 'Sonasea Night Market Phu Quoc',
    tip: '과일 노점이 여러 곳 있습니다. 망고 1kg 가격과 손질 가능 여부를 먼저 물어보세요.',
    menu: '생망고 40,000동 / kg',
    priceNote: '여기어때 여행 후기의 실제 구매 사례 · 노점마다 시세가 다름',
    photos: ['sonasea_stall', 'sonasea_scale'], photoCaptions: ['소나시 야시장 과일 노점', '저울 위에 올려 무게를 재는 망고'],
    sources: [{ label: '구매 가격·현장 사진 · 여기어때', url: 'https://www.yeogi.com/content/tripholic-ob-vn-phu-quoc-day3-itinerary' }],
    items: [
      { ko: '노란 생망고 (1kg)', en: 'Ripe mango · Xoài chín', price: 40000, desc: '야시장 과일 노점에서 1kg 단위로 구매한 사례입니다.', photo: 'sonasea_mango' }
    ]
  },
  {
    spotId: 'sunsettown', walkOrder: 8, type: '재래시장', mangoType: '통망고',
    name: '안터이 시장 (Chợ An Thới)', area: '남부 · 안터이',
    dist: '안터이 항구 근처 · Nguyễn Văn Cừ',
    gmap: 'Chợ An Thới Nguyễn Văn Cừ Phu Quoc',
    mapCid: '17363706602299494993', googleRating: 4.1, googleRatingScope: '시장 전체',
    tip: '과일 노점에서 잘 익은 망고인 “xoài chín”이나 깟 망고인 “xoài cát”을 찾으세요.',
    menu: '깟 망고 약 40,000~60,000동 / kg · 시장 참고가',
    priceNote: '현지 가이드가 소개한 시장 시세 · 품종과 가판대에 따라 변동',
    photos: ['anthoi_market'], photoTitle: '안터이 시장 현지 사진', photoCaptions: ['안터이 항구 옆 재래시장 전경'],
    sources: [{ label: '시장 위치·가격·현장 사진 · Sovaba Travel', url: 'https://sovaba.travel/blog/bai-viet-cho-an-thoi-noi-luu-giu-nhip-song-phu-quoc' }],
    items: [
      { ko: '깟 망고 (1kg)', en: 'Cat mango · Xoài cát', price: 40000, maxPrice: 60000, desc: '안터이 시장에서 판매하는 망고. 가격은 시장 참고 범위입니다.', photo: 'anthoi_mango' }
    ]
  },
  {
    spotId: 'nightmarket', walkOrder: 8, type: '재래시장', mangoType: '통망고',
    name: '즈엉동 아침시장 과일 코너 (Chợ Dương Đông)', area: '중부 · 즈엉동',
    dist: '즈엉동 강 건너편 · 21 Trần Phú',
    gmap: 'Chợ Dương Đông 21 Trần Phú Phú Quốc',
    mapCid: '17084729101629020860', googleRating: 4.3, googleRatingScope: '시장 전체',
    tip: '과일을 고르려면 오전에 들르세요. 아이에게 줄 달콤한 망고는 잘 익은 것을 뜻하는 “xoài chín”으로 부탁하면 됩니다.',
    menu: '현지 깟 망고 25,000~40,000동 / kg · 제철 참고가',
    priceNote: '현지 가이드의 깟 망고 제철(5~7월) 참고가 · 여행 당일 재고와 시세는 현장 확인',
    photos: ['duongdong_market'], photoTitle: '즈엉동 시장 현지 사진', photoCaptions: ['즈엉동 시장 과일 판매대'],
    sources: [
      { label: '망고 품종·가격 · Sabrina Phu Quoc', url: 'https://sabrina-rental-phuquoc.com/ko/blog/local-phu-quoc-fruit-stalls-duong-dong' },
      { label: '아침시장 안내 · Sabrina Phu Quoc', url: 'https://sabrina-rental-phuquoc.com/ko/blog/duong-dong-morning-market-walk.html' },
      { label: '시장 사진 · Holidify', url: 'https://www.holidify.com/places/phu-quoc-island/duong-dong-market-sightseeing-1266197.html' }
    ],
    items: [
      { ko: '잘 익은 깟 망고 (1kg)', en: 'Ripe cat mango · Xoài cát chín', price: 25000, maxPrice: 40000, desc: '작고 길쭉한 깟 품종. 1kg 단위의 제철 참고가입니다.', photo: 'duongdong_mango' }
    ]
  },
  {
    spotId: 'grandworld', walkOrder: 1, type: '카페', mangoType: '생망고 디저트',
    name: '카페 그린 그랜드월드점 (Cafe Green)', area: '북부 · 그랜드월드',
    dist: '그랜드월드 테디베어 박물관 1층',
    gmap: 'CAFE GREEN GRAND WORLD Teddy Bear Museum Phu Quoc',
    mapCid: '2592982126300527646', googleRating: 4.6,
    tip: '그랜드월드 구경 중에 들러 생망고가 수북이 올라간 빙수를 나눠 먹기 좋습니다.',
    menu: '생망고 빙수 200,000동',
    priceNote: '그랜드월드점 메뉴판과 방문 후기 기준',
    photos: ['gw_green_store'], photoCaptions: ['테디베어 박물관 1층 카페 그린'],
    sources: [
      { label: '메뉴·가격 · 남은자리', url: 'https://asiaseat.com/food/phuquoc/' },
      { label: '매장·빙수 사진 · 방문 후기', url: 'https://sowdy.tistory.com/entry/푸꾸옥여행-푸꾸옥-북부-여행-그랜드-월드-둘러보기-feat-베트남의-베네치아' }
    ],
    items: [
      { ko: '생망고 빙수 (1그릇)', en: 'Mango bingsu · Bingsu xoài', price: 200000, desc: '우유 눈꽃 얼음에 잘 익은 망고 조각을 올립니다.', photo: 'gw_green_menu' }
    ]
  },
  {
    spotId: 'kingkong', walkOrder: 1, type: '카페', mangoType: '생망고 디저트',
    name: '킴다방 (KIMDABANG · 마담킴 2층)', area: '중부 · 킹콩마트',
    dist: '마담킴 식당 2층 · 114 Trần Hưng Đạo',
    gmap: 'MADAMKIM 114 Trần Hưng Đạo Phú Quốc',
    tip: '깍둑 썬 생망고가 올라가고 연유는 별도 잔으로 나옵니다.',
    menu: '생망고 빙수 180,000동',
    priceNote: '2026년 9월 매장 메뉴판 기준',
    photos: ['kim_store'], photoCaptions: ['마담킴 2층 킴다방 내부'],
    sources: [{ label: '메뉴판·가격·현장 사진 · 푸꾸옥사랑', url: 'https://www.phuquoclove.com/post/푸꾸옥-중부-카페-킴다방은-망고빙수가-18만-동인-마담킴-2층-카페입니다' }],
    items: [
      { ko: '생망고 빙수 (1그릇)', en: 'Mango bingsu · Bingsu xoài', price: 180000, desc: '깍둑 썬 망고와 아이스크림, 연유를 함께 즐기는 빙수.', photo: 'kim_menu' }
    ]
  },
  {
    spotId: 'hotel', walkOrder: 8, type: '태국 식당', mangoType: '생망고 디저트',
    name: '사바이 사바이 (Sabai Sabai)', area: '중부 · 소나시',
    dist: '더 레지던스 리조트 TR Mall 4층 · Đường Bào',
    gmap: 'Sabai Sabai Thai Restaurant The Residence Resort TR Mall Phu Quoc',
    mapCid: '15358830947110590130', googleRating: 4.8,
    tip: '태국식 식사 후 잘 익은 생망고를 곁들인 찹쌀밥을 디저트로 먹을 수 있습니다.',
    menu: '망고 찹쌀밥 170,100동',
    priceNote: 'EAT IT 배달 메뉴 가격 · 배달료 별도',
    photos: ['sabai_store'], photoCaptions: ['TR Mall 4층 사바이 사바이 식당'],
    sources: [
      { label: '메뉴·가격·음식 사진 · EAT IT', url: 'https://eatit.vn/venue/sabai-sabai/' },
      { label: '매장 사진 · 더 레지던스 리조트', url: 'https://theresidenceresortphuquoc.com/vn/dining/sabaisabaiphuquoc/' }
    ],
    items: [
      { ko: '망고 찹쌀밥 (1접시)', en: 'Mango sticky rice · Xôi xoài nước cốt dừa', price: 170100, desc: '판단 향 찹쌀밥과 코코넛 밀크에 잘 익은 생망고를 곁들인 태국식 디저트.', photo: 'sabai_menu' },
      { ko: '새우 팟타이', en: 'Shrimp pad Thai · Pad Thái tôm', price: 255150, desc: '새우를 넣은 태국식 볶음 쌀국수.', photo: 'sabai_padthai' }
    ]
  },
  {
    spotId: 'grandworld', walkOrder: 9, type: '분식·빙수 카페', mangoType: '생망고 디저트',
    name: '빙수빙수 (Bingsu Bingsu)', area: '북부 · 그랜드월드',
    dist: '그랜드월드 상가 안',
    gmap: 'Bingsu Bingsu Grand World Phu Quoc',
    mapCid: '3903026140187721755', googleRating: 3.6,
    tip: '망고를 올린 눈꽃 빙수와 김밥, 떡볶이 같은 분식을 함께 주문할 수 있습니다.',
    menu: '생망고 빙수 190,000동',
    priceNote: '비엣스폿에 공개된 매장 메뉴 가격',
    photos: ['bingsu_store', 'bingsu_menu'], photoTitle: '그랜드월드 빙수빙수 현장 사진', photoCaptions: ['그랜드월드 야경 상가 구역', '빙수빙수 망고 눈꽃빙수'],
    sources: [{ label: '메뉴·가격·매장과 빙수 사진 · 비엣스폿', url: 'https://vietspots.com/ko/m/1348' }],
    items: [
      { ko: '생망고 눈꽃빙수 (1그릇)', en: 'Mango bingsu · Bingsu xoài', price: 190000, desc: '눈꽃 얼음 위에 먹기 좋게 썬 생망고를 올린 메뉴.', photo: 'bingsu_menu' }
    ]
  }
].map(place => ({
  ...place,
  category: 'mango',
  photos: place.photos.map(photo => `images/mango/${photo}.jpg`),
  menuItems: place.items.map(({ price, maxPrice, photo, ...item }, itemIndex) => {
    const won = dong => Math.round(dong * 0.055 / 10) * 10;
    const format = (min, max) => max ? `${min.toLocaleString('ko-KR')}~${max.toLocaleString('ko-KR')}` : min.toLocaleString('ko-KR');
    return {
      ...item,
      vnd: `${format(price, maxPrice)} VND`,
      krw: `약 ${format(won(price), maxPrice && won(maxPrice))}원`,
      img: photo ? `images/mango/${photo}.jpg` : '',
      isRep: itemIndex === 0
    };
  })
}));
