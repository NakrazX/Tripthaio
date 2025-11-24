
const trips = [
    // ภาคเหนือ
    {
        id: 'trip-001',
        name: '3 วัน 2 คืน เชียงใหม่ – ดอยสุเทพ & เมืองเก่า',
        province: 'เชียงใหม่',
        regionCode: 'north',
        regionNameTh: 'ภาคเหนือ',
        budget: 4500,
        days: 3,
        styleTags: ['ธรรมชาติ', 'เมือง / วัฒนธรรม', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'เมืองเหนือบรรยากาศชิลล์ อากาศเย็น เดินเล่นย่านนิมมานและคาเฟ่วิวภูเขา',
        highlight: 'ดอยสุเทพ, วัดพระสิงห์, ถนนคนเดินวันอาทิตย์',
        mapQuery: 'Doi Suthep Chiang Mai Thailand'
    },
    {
        id: 'trip-002',
        name: 'เชียงราย วัดร่องขุ่น – วัดร่องเสือเต้น',
        province: 'เชียงราย',
        regionCode: 'north',
        regionNameTh: 'ภาคเหนือ',
        budget: 4000,
        days: 3,
        styleTags: ['เมือง / วัฒนธรรม', 'ธรรมชาติ'],
        atmosphere: 'เมืองเงียบสงบ โทนสีขาวและสีฟ้าจากวัดชื่อดัง บรรยากาศเย็นสบาย',
        highlight: 'วัดร่องขุ่น, วัดร่องเสือเต้น, สิงห์ปาร์ค',
        mapQuery: 'Wat Rong Khun Chiang Rai Thailand'
    },
    {
        id: 'trip-003',
        name: 'ปาย เมืองหมอก เลาะคาเฟ่วิวภูเขา',
        province: 'แม่ฮ่องสอน',
        regionCode: 'north',
        regionNameTh: 'ภาคเหนือ',
        budget: 5000,
        days: 3,
        styleTags: ['ธรรมชาติ', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'หมู่บ้านเล็ก ๆ กลางหุบเขา หมอกยามเช้า อากาศหนาวและเงียบสงบ',
        highlight: 'จุดชมวิวหยุนไหล, สะพานประวัติศาสตร์ปาย',
        mapQuery: 'Pai Mae Hong Son Thailand'
    },
    {
        id: 'trip-004',
        name: 'น่าน เมืองเก่า วิถีสโลว์ไลฟ์',
        province: 'น่าน',
        regionCode: 'north',
        regionNameTh: 'ภาคเหนือ',
        budget: 4000,
        days: 3,
        styleTags: ['เมือง / วัฒนธรรม', 'ธรรมชาติ'],
        atmosphere: 'เมืองเล็ก ๆ สงบ ผู้คนเป็นมิตร วัดเก่าแก่และทุ่งนาเขียว ๆ',
        highlight: 'วัดภูมินทร์, ถนนคนเดินน่าน',
        mapQuery: 'Nan Old Town Thailand'
    },
    {
        id: 'trip-005',
        name: 'ลำปาง นั่งรถม้าชมเมือง',
        province: 'ลำปาง',
        regionCode: 'north',
        regionNameTh: 'ภาคเหนือ',
        budget: 3500,
        days: 2,
        styleTags: ['เมือง / วัฒนธรรม'],
        atmosphere: 'เมืองเก่าเอกลักษณ์รถม้า เงียบสงบ ไม่วุ่นวาย',
        highlight: 'วัดพระธาตุลำปางหลวง, นั่งรถม้าในเมือง',
        mapQuery: 'Lampang Thailand'
    },

    // ภาคกลาง 
    {
        id: 'trip-006',
        name: '1 วันเที่ยวเมืองเก่ากรุงเทพ',
        province: 'กรุงเทพมหานคร',
        regionCode: 'central',
        regionNameTh: 'ภาคกลาง',
        budget: 2000,
        days: 1,
        styleTags: ['เมือง / วัฒนธรรม', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'เมืองใหญ่ที่ผสมความเก่าแก่ของวัดและพระบรมมหาราชวังกับคาเฟ่ริมเจ้าพระยา',
        highlight: 'วัดพระแก้ว, วัดโพธิ์, ท่าเตียน',
        mapQuery: 'Grand Palace Bangkok Thailand'
    },
    {
        id: 'trip-007',
        name: 'อยุธยา เมืองมรดกโลก 1 วัน',
        province: 'พระนครศรีอยุธยา',
        regionCode: 'central',
        regionNameTh: 'ภาคกลาง',
        budget: 1500,
        days: 1,
        styleTags: ['เมือง / วัฒนธรรม'],
        atmosphere: 'ซากโบราณสถานและวัดเก่า บรรยากาศย้อนยุค สงบ',
        highlight: 'วัดมหาธาตุ, วัดไชยวัฒนาราม',
        mapQuery: 'Ayutthaya Historical Park Thailand'
    },
    {
        id: 'trip-008',
        name: 'กาญจนบุรี น้ำตกเอราวัณ & สะพานข้ามแม่น้ำแคว',
        province: 'กาญจนบุรี',
        regionCode: 'central',
        regionNameTh: 'ภาคกลาง',
        budget: 3000,
        days: 2,
        styleTags: ['ธรรมชาติ', 'ผจญภัยเบา ๆ'],
        atmosphere: 'น้ำตกสีฟ้าใส เดินป่าระยะสั้น พร้อมประวัติศาสตร์สงครามโลก',
        highlight: 'น้ำตกเอราวัณ, สะพานข้ามแม่น้ำแคว',
        mapQuery: 'Erawan Waterfall Kanchanaburi Thailand'
    },
    {
        id: 'trip-009',
        name: 'หัวหิน ทะเลใกล้กรุงเทพ 2 วัน 1 คืน',
        province: 'ประจวบคีรีขันธ์',
        regionCode: 'central',
        regionNameTh: 'ภาคกลาง',
        budget: 3500,
        days: 2,
        styleTags: ['ทะเล', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'เมืองทะเลยอดนิยม คาเฟ่ริมทะเล ตลาดโต้รุ่งคึกคัก',
        highlight: 'ชายหาดหัวหิน, ตลาดโต้รุ่งหัวหิน, Seenspace',
        mapQuery: 'Hua Hin Beach Thailand'
    },
    {
        id: 'trip-010',
        name: 'นครปฐม เที่ยววัด – ตลาดน้ำ 1 วันสบาย ๆ',
        province: 'นครปฐม',
        regionCode: 'central',
        regionNameTh: 'ภาคกลาง',
        budget: 1200,
        days: 1,
        styleTags: ['เมือง / วัฒนธรรม', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'เที่ยววัดพระปฐมเจดีย์และตลาดน้ำใกล้กรุงเทพ บรรยากาศท้องถิ่น',
        highlight: 'พระปฐมเจดีย์, ตลาดน้ำดอนหวาย',
        mapQuery: 'Phra Pathom Chedi Nakhon Pathom Thailand'
    },

    // ภาคตะวันออกเฉียงเหนือ
    {
        id: 'trip-011',
        name: 'อุบลราชธานี ล่าแสงแรกที่ผาแต้ม',
        province: 'อุบลราชธานี',
        regionCode: 'northeast',
        regionNameTh: 'ภาคตะวันออกเฉียงเหนือ',
        budget: 4500,
        days: 3,
        styleTags: ['ธรรมชาติ', 'ผจญภัยเบา ๆ'],
        atmosphere: 'เดินป่าชมพระอาทิตย์ขึ้นริมผา แม่น้ำโขง และแก่งหินธรรมชาติ',
        highlight: 'ผาแต้ม, สามพันโบก',
        mapQuery: 'Pha Taem Ubon Ratchathani Thailand'
    },
    {
        id: 'trip-012',
        name: 'เชียงคาน เมืองริมโขง สโลว์ไลฟ์',
        province: 'เลย',
        regionCode: 'northeast',
        regionNameTh: 'ภาคตะวันออกเฉียงเหนือ',
        budget: 3500,
        days: 2,
        styleTags: ['เมือง / วัฒนธรรม', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'ถนนคนเดินเงียบ ๆ ริมโขง บ้านไม้เก่า ปั่นจักรยานชมวิว',
        highlight: 'ถนนคนเดินเชียงคาน, ภูทอก',
        mapQuery: 'Chiang Khan Loei Thailand'
    },
    {
        id: 'trip-013',
        name: 'เขาใหญ่ ทริปธรรมชาติใกล้กรุงเทพ',
        province: 'นครราชสีมา',
        regionCode: 'northeast',
        regionNameTh: 'ภาคตะวันออกเฉียงเหนือ',
        budget: 4000,
        days: 2,
        styleTags: ['ธรรมชาติ', 'ผจญภัยเบา ๆ'],
        atmosphere: 'ป่าเขียวชอุ่ม อากาศเย็น เดินชมวิวและดูสัตว์ป่า',
        highlight: 'อุทยานแห่งชาติเขาใหญ่, ผาเดียวดาย',
        mapQuery: 'Khao Yai National Park Thailand'
    },
    {
        id: 'trip-014',
        name: 'ขอนแก่น เที่ยววัด – ชมบึงแก่นนคร',
        province: 'ขอนแก่น',
        regionCode: 'northeast',
        regionNameTh: 'ภาคตะวันออกเฉียงเหนือ',
        budget: 2500,
        days: 2,
        styleTags: ['เมือง / วัฒนธรรม'],
        atmosphere: 'เมืองใหญ่ของอีสานที่ยังมีบรรยากาศท้องถิ่น วัดริมบึงวิวสวย',
        highlight: 'วัดหนองแวง, บึงแก่นนคร',
        mapQuery: 'Nong Wang Temple Khon Kaen Thailand'
    },
    {
        id: 'trip-015',
        name: 'อุดรธานี ทะเลบัวแดงยามเช้า',
        province: 'อุดรธานี',
        regionCode: 'northeast',
        regionNameTh: 'ภาคตะวันออกเฉียงเหนือ',
        budget: 3000,
        days: 2,
        styleTags: ['ธรรมชาติ', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'ทะเลสาบสีชมพูจากบัวแดงยามเช้า เงียบสงบและโรแมนติก',
        highlight: 'ทะเลบัวแดงหนองหาน',
        mapQuery: 'Red Lotus Lake Udon Thani Thailand'
    },

    // ภาคใต้
    {
        id: 'trip-016',
        name: 'ภูเก็ต ชมวิวแหลมพรหมเทพ & หาดป่าตอง',
        province: 'ภูเก็ต',
        regionCode: 'south',
        regionNameTh: 'ภาคใต้',
        budget: 6000,
        days: 3,
        styleTags: ['ทะเล', 'เมือง / วัฒนธรรม'],
        atmosphere: 'ทะเลสีฟ้าใส เมืองเก่าภูเก็ตสีพาสเทล ร้านกาแฟชิค ๆ',
        highlight: 'หาดป่าตอง, เมืองเก่าภูเก็ต, แหลมพรหมเทพ',
        mapQuery: 'Patong Beach Phuket Thailand'
    },
    {
        id: 'trip-017',
        name: 'กระบี่ ทะเลแหวก – เกาะปอดะ',
        province: 'กระบี่',
        regionCode: 'south',
        regionNameTh: 'ภาคใต้',
        budget: 5500,
        days: 3,
        styleTags: ['ทะเล', 'ผจญภัยเบา ๆ'],
        atmosphere: 'นั่งเรือหางยาว เที่ยวเกาะน้ำใสสีฟ้า เดินเล่นบนทะเลแหวก',
        highlight: 'ทะเลแหวก, เกาะปอดะ',
        mapQuery: 'Krabi Thailand'
    },
    {
        id: 'trip-018',
        name: 'สมุย เกาะสววรค์อ่าวไทย',
        province: 'สุราษฎร์ธานี',
        regionCode: 'south',
        regionNameTh: 'ภาคใต้',
        budget: 6000,
        days: 3,
        styleTags: ['ทะเล', 'คาเฟ่ / ชิลล์'],
        atmosphere: 'รีสอร์ตริมทะเลหาดทรายขาว คาเฟ่วิวทะเล พระอาทิตย์ตกสวย',
        highlight: 'หาดเฉวง, หาดละไม',
        mapQuery: 'Koh Samui Surat Thani Thailand'
    },
    {
        id: 'trip-019',
        name: 'สงขลา หาดสมิหลา & สตรีทอาร์ตหาดใหญ่',
        province: 'สงขลา',
        regionCode: 'south',
        regionNameTh: 'ภาคใต้',
        budget: 3000,
        days: 2,
        styleTags: ['เมือง / วัฒนธรรม', 'ทะเล'],
        atmosphere: 'เมืองท่าเก่า หาดทรายเงียบ ๆ และย่านสตรีทอาร์ตสีสันสดใส',
        highlight: 'หาดสมิหลา, ย่านเมืองเก่าสงขลา, สตรีทอาร์ตหาดใหญ่',
        mapQuery: 'Samila Beach Songkhla Thailand'
    },
    {
        id: 'trip-020',
        name: 'ตรัง ดำน้ำดูปะการังเกาะกระดาน',
        province: 'ตรัง',
        regionCode: 'south',
        regionNameTh: 'ภาคใต้',
        budget: 4500,
        days: 3,
        styleTags: ['ทะเล', 'ผจญภัยเบา ๆ'],
        atmosphere: 'ทะเลใส เงียบสงบ คนไม่พลุกพล่าน เหมาะกับคนชอบความเป็นส่วนตัว',
        highlight: 'เกาะกระดาน, ถ้ำมรกต',
        mapQuery: 'Koh Kradan Trang Thailand'
    }
];

// ============================================
// HELPER FUNCTIONS
// ============================================

function getRegionNameTh(regionCode) {
    switch (regionCode) {
        case 'north':
            return 'ภาคเหนือ';
        case 'central':
            return 'ภาคกลาง';
        case 'northeast':
            return 'ภาคตะวันออกเฉียงเหนือ';
        case 'south':
            return 'ภาคใต้';
        default:
            return 'ไม่ระบุ';
    }
}

function getRegionBadgeClass(regionCode) {
    switch (regionCode) {
        case 'north':
            return 'north';
        case 'central':
            return 'central';
        case 'northeast':
            return 'northeast';
        case 'south':
            return 'south';
        default:
            return '';
    }
}

function getBudgetBadge(budget) {
    if (budget < 2500) {
        return { class: 'low', label: 'งบประหยัด' };
    } else if (budget >= 2500 && budget <= 4000) {
        return { class: 'medium', label: 'งบกลาง ๆ' };
    } else {
        return { class: 'high', label: 'งบพรีเมียม' };
    }
}

// ============================================
// RENDER FUNCTIONS
// ============================================

function renderTrips(tripList) {
    const container = document.getElementById('tripsContainer');
    const noResultsMessage = document.getElementById('noResultsMessage');
    
    container.innerHTML = '';
    
    if (tripList.length === 0) {
        noResultsMessage.style.display = 'block';
        return;
    }
    
    noResultsMessage.style.display = 'none';
    
    for (let i = 0; i < tripList.length; i++) {
        const trip = tripList[i];
        const card = createTripCard(trip);
        container.appendChild(card);
    }
}

function createTripCard(trip) {
    const card = document.createElement('div');
    card.className = 'trip-card';
    
    const budgetBadge = getBudgetBadge(trip.budget);
    const regionBadgeClass = getRegionBadgeClass(trip.regionCode);
    
    // Build style tags HTML
    let styleTagsHTML = '';
    for (let j = 0; j < trip.styleTags.length; j++) {
        styleTagsHTML += `<span class="style-tag">${trip.styleTags[j]}</span>`;
    }
    
    card.innerHTML = `
        <div class="trip-header">
            <div>
                <h3 class="trip-name">${trip.name}</h3>
                <p class="trip-province">${trip.province}</p>
            </div>
            <span class="region-badge ${regionBadgeClass}">${trip.regionNameTh}</span>
        </div>
        <p class="budget-info">ประมาณ ${trip.budget.toLocaleString('th-TH')} บาท / คน สำหรับ ${trip.days} วัน ${trip.days - 1} คืน</p>
        <span class="budget-badge ${budgetBadge.class}">${budgetBadge.label}</span>
        <div class="style-tags">${styleTagsHTML}</div>
        <p class="trip-atmosphere">${trip.atmosphere}</p>
        <div class="trip-actions">
            <button class="btn-detail" onclick="showTripDetail('${trip.id}')">ดูรายละเอียดทริป</button>
        </div>
    `;
    
    return card;
}

function getPopularTripsByRegion() {
    const ranking = ['north', 'central', 'northeast', 'south'];
    const popularMap = {};

    for (let i = 0; i < trips.length; i++) {
        const trip = trips[i];
        if (!popularMap[trip.regionCode] || trip.budget > popularMap[trip.regionCode].budget) {
            popularMap[trip.regionCode] = trip;
        }
    }

    const popularList = [];
    for (let i = 0; i < ranking.length; i++) {
        const code = ranking[i];
        if (popularMap[code]) {
            popularList.push(popularMap[code]);
        }
    }
    return popularList;
}

function renderPopularHighlights() {
    const container = document.getElementById('popularHighlights');
    if (!container) return;

    container.innerHTML = '';
    const popularTrips = getPopularTripsByRegion();

    popularTrips.forEach(trip => {
        const card = document.createElement('article');
        card.className = 'popular-card';
        const regionBadgeClass = getRegionBadgeClass(trip.regionCode);

        card.innerHTML = `
            <div>
                <span class="region-badge ${regionBadgeClass}">${trip.regionNameTh}</span>
                <h3>${trip.name}</h3>
                <p>${trip.atmosphere}</p>
                <p class="popular-highlight">ไฮไลท์: ${trip.highlight}</p>
            </div>
            <div class="popular-actions">
                <button class="popular-btn" data-trip-id="${trip.id}">ดูรายละเอียดทริป</button>
            </div>
        `;

        container.appendChild(card);
    });

    container.querySelectorAll('.popular-btn').forEach(button => {
        button.addEventListener('click', function() {
            const tripId = this.getAttribute('data-trip-id');
            const selectedTrip = trips.find(item => item.id === tripId);
            if (selectedTrip) {
                document.getElementById('regionFilter').value = selectedTrip.regionCode;
                filterTrips();
                showTripDetail(tripId);
            }
        });
    });
}
function filterTrips() {
    hideTripDetail();
    const regionFilter = document.getElementById('regionFilter').value;
    const budgetFilter = document.getElementById('budgetFilter').value;
    const styleCheckboxes = document.querySelectorAll('.style-checkbox:checked');
    const selectedStyles = Array.from(styleCheckboxes).map(cb => cb.value);

    let filteredTrips = [...trips];
    if (regionFilter !== 'all') {
        filteredTrips = filteredTrips.filter(trip => trip.regionCode === regionFilter);
    }

    if (budgetFilter !== 'all') {
        if (budgetFilter === 'low') {
            filteredTrips = filteredTrips.filter(trip => trip.budget < 2500);
        } else if (budgetFilter === 'medium') {
            filteredTrips = filteredTrips.filter(trip => trip.budget >= 2500 && trip.budget <= 4000);
        } else if (budgetFilter === 'high') {
            filteredTrips = filteredTrips.filter(trip => trip.budget > 4000);
        }
    }
    
    if (selectedStyles.length > 0) {
        filteredTrips = filteredTrips.filter(trip => {
            for (let i = 0; i < selectedStyles.length; i++) {
                if (trip.styleTags.includes(selectedStyles[i])) {
                    return true;
                }
            }
            return false;
        });
    }
    
    renderTrips(filteredTrips);
}

function resetFilters() {
    hideTripDetail();
    document.getElementById('regionFilter').value = 'all';
    document.getElementById('budgetFilter').value = 'all';
    document.querySelectorAll('.style-checkbox').forEach(cb => cb.checked = false);
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector('.tab-btn[data-region="all"]').classList.add('active');
    renderTrips(trips);
}

// ============================================
// DETAIL VIEW FUNCTIONS
// ============================================

function findTripById(tripId) {
    for (let i = 0; i < trips.length; i++) {
        if (trips[i].id === tripId) {
            return trips[i];
        }
    }
    return null;
}

function showTripDetail(tripId) {
    const trip = findTripById(tripId);
    if (!trip) return;

    const detailSection = document.getElementById('tripDetailView');
    const detailContent = document.getElementById('detailContent');
    const detailMapFrame = document.getElementById('detailMapFrame');
    const regionBadgeClass = getRegionBadgeClass(trip.regionCode);
    const budgetBadge = getBudgetBadge(trip.budget);
    const styleTags = trip.styleTags.map(tag => `<span class="style-tag">${tag}</span>`).join('');

    detailContent.innerHTML = `
        <h2>${trip.name}</h2>
        <div class="detail-region">
            <span class="region-badge ${regionBadgeClass}">${trip.regionNameTh}</span>
            <span>${trip.province}</span>
        </div>
        <div class="detail-meta">
            <span>ระยะเวลา ${trip.days} วัน ${trip.days - 1} คืน</span>
            <span>งบประมาณประมาณ ${trip.budget.toLocaleString('th-TH')} บาท / คน</span>
            <span class="budget-badge ${budgetBadge.class}">${budgetBadge.label}</span>
        </div>
        <div class="detail-section">
            <h4>สไตล์การท่องเที่ยว</h4>
            <div class="detail-tags">${styleTags}</div>
        </div>
        <div class="detail-section">
            <h4>บรรยากาศทริป</h4>
            <p>${trip.atmosphere}</p>
        </div>
        <div class="detail-section">
            <h4>ไฮไลท์สำคัญ</h4>
            <p>${trip.highlight}</p>
        </div>
        <p class="detail-budget">งบประมาณโดยรวม: <strong>${trip.budget.toLocaleString('th-TH')} บาท / คน</strong></p>
    `;

    const query = encodeURIComponent(trip.mapQuery);
    detailMapFrame.src = `https://www.google.com/maps?q=${query}&output=embed`;

    detailSection.classList.add('active');
    detailSection.scrollIntoView({ behavior: 'smooth' });
}

function hideTripDetail() {
    const detailSection = document.getElementById('tripDetailView');
    const detailMapFrame = document.getElementById('detailMapFrame');
    detailSection.classList.remove('active');
    detailMapFrame.src = '';
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    renderPopularHighlights();
    renderTrips(trips);
    document.getElementById('regionFilter').addEventListener('change', filterTrips);
    document.getElementById('budgetFilter').addEventListener('change', filterTrips);
    document.querySelectorAll('.style-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', filterTrips);
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const region = this.getAttribute('data-region');
            if (region === 'all') {
                document.getElementById('regionFilter').value = 'all';
            } else {
                document.getElementById('regionFilter').value = region;
            }
            filterTrips();
        });
    });
    
    document.querySelectorAll('.quick-idea-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            hideTripDetail();
            const filter = this.getAttribute('data-filter');
            if (filter === 'ayutthaya') {
                document.getElementById('regionFilter').value = 'central';
                filterTrips();
                document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
            } else if (filter === 'chiangmai') {
                document.getElementById('regionFilter').value = 'north';
                filterTrips();
                document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
            } else if (filter === 'krabi') {
                document.getElementById('regionFilter').value = 'south';
                filterTrips();
                document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
            } else if (filter === 'phuket') {
                document.getElementById('regionFilter').value = 'south';
                filterTrips();
                document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
            } else if (filter === 'ubon') {
                document.getElementById('regionFilter').value = 'northeast';
                filterTrips();
                document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    

    document.getElementById('startPlanningBtn').addEventListener('click', function() {
        document.getElementById('tripsContainer').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('closeDetailBtn').addEventListener('click', hideTripDetail);
    document.getElementById('tripDetailView').addEventListener('click', function(e) {
        if (e.target === this) {
            hideTripDetail();
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                hideTripDetail();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

