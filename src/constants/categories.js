export const CATEGORIES = [
    { label: '전체', value: '' },

    // 전자기기
    { label: '노트북', value: 'LAPTOP', group: '전자기기' },
    { label: '스마트폰', value: 'SMARTPHONE', group: '전자기기' },
    { label: '태블릿', value: 'TABLET', group: '전자기기' },
    { label: '카메라', value: 'CAMERA', group: '전자기기' },
    { label: '음향기기', value: 'AUDIO', group: '전자기기' },
    { label: '게임/콘솔', value: 'GAME', group: '전자기기' },
    { label: '전자기기 기타', value: 'ELECTRONICS_ETC', group: '전자기기' },

    // 의류/패션
    { label: '상의', value: 'TOP', group: '의류/패션' },
    { label: '하의', value: 'BOTTOM', group: '의류/패션' },
    { label: '아우터', value: 'OUTER', group: '의류/패션' },
    { label: '신발', value: 'SHOES', group: '의류/패션' },
    { label: '가방', value: 'BAG', group: '의류/패션' },
    { label: '액세서리', value: 'ACCESSORY', group: '의류/패션' },
    { label: '의류/패션 기타', value: 'FASHION_ETC', group: '의류/패션' },

    // 가구/인테리어
    { label: '가구', value: 'FURNITURE', group: '가구/인테리어' },
    { label: '조명', value: 'LIGHTING', group: '가구/인테리어' },
    { label: '침구', value: 'BEDDING', group: '가구/인테리어' },
    { label: '가구/인테리어 기타', value: 'INTERIOR_ETC', group: '가구/인테리어' },

    // 스포츠/레저
    { label: '자전거', value: 'BICYCLE', group: '스포츠/레저' },
    { label: '캠핑', value: 'CAMPING', group: '스포츠/레저' },
    { label: '헬스/피트니스', value: 'FITNESS', group: '스포츠/레저' },
    { label: '스포츠/레저 기타', value: 'SPORTS_ETC', group: '스포츠/레저' },

    // 도서/문구
    { label: '도서', value: 'BOOK', group: '도서/문구' },
    { label: '문구', value: 'STATIONERY', group: '도서/문구' },

    // 취미/수집
    { label: '피규어', value: 'FIGURE', group: '취미/수집' },
    { label: '악기', value: 'MUSIC_INSTRUMENT', group: '취미/수집' },
    { label: '트레이딩카드', value: 'TRADING_CARD', group: '취미/수집' },
    { label: '취미/수집 기타', value: 'HOBBY_ETC', group: '취미/수집' },

    // 기타
    { label: '기타', value: 'ETC', group: '기타' },
];

// 홈 화면 대표 카테고리 (그룹만)
export const MAIN_CATEGORIES = [
    { label: '전체', value: '' },
    { label: '전자기기', value: 'ELECTRONICS' },
    { label: '의류/패션', value: 'FASHION' },
    { label: '가구/인테리어', value: 'INTERIOR' },
    { label: '스포츠/레저', value: 'SPORTS' },
    { label: '도서/문구', value: 'BOOK_STATIONERY' },
    { label: '취미/수집', value: 'HOBBY' },
    { label: '기타', value: 'ETC' },
];