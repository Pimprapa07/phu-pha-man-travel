
// ข้อมูลสถานที่ท่องเที่ยว
const places = [
    {
        id: 1,
        name: "น้ำผุดตาดเต่า",
        category: "ธรรมชาติ",
        image: "images/tad-tao.jpg",
        description: "สัมผัสความสดชื่นของแหล่งน้ำธรรมชาติ ท่ามกลางบรรยากาศร่มรื่น"
    },
    {
        id: 2,
        name: "สระมรกต",
        category: "ธรรมชาติ",
        image: "images/emerald-pool.jpg",
        description: "ชมความสวยงามของสระน้ำสีเขียวมรกตและธรรมชาติโดยรอบ"
    },
    {
        id: 3,
        name: "วัดถ้ำแกลบ",
        category: "วัดและศาสนสถาน",
        image: "images/wat-tham-klaep.jpg",
        description: "สถานที่สำหรับไหว้พระ ทำบุญ และสัมผัสบรรยากาศอันเงียบสงบ"
    },
    {
        id: 4,
        name: "ฟาร์มแกะอัลปาก้าวิว",
        category: "ฟาร์มท่องเที่ยว",
        image: "images/alpaca-view.jpg",
        description: "สัมผัสความน่ารักของสัตว์และบรรยากาศธรรมชาติ เหมาะสำหรับการพักผ่อน"
    }
];

// สร้างการ์ดสถานที่ท่องเที่ยว
function createCard(place) {
    return `
        <a href="detail.html?id=${place.id}" class="place-card">
            <img src="${place.image}" alt="${place.name}">
            <div class="place-info">
                <span class="category">${place.category}</span>
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                <p class="read-more">ดูรายละเอียด →</p>
            </div>
        </a>
    `;
}

// แสดงสถานที่ท่องเที่ยวบนหน้าแรก
const featuredPlaces = document.getElementById("featuredPlaces");

if (featuredPlaces) {
    featuredPlaces.innerHTML = places.map(createCard).join("");
}

// ระบบค้นหาและแยกหมวดหมู่สถานที่
const allPlaces = document.getElementById("allPlaces");

if (allPlaces) {

    const searchInput = document.getElementById("searchInput");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const resultCount = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");

    let selectedCategory = "ทั้งหมด";

    // รับคำค้นหาจากหน้าแรก
    const params = new URLSearchParams(window.location.search);
    searchInput.value = params.get("q") || "";

    function displayPlaces() {

        const keyword = searchInput.value.trim().toLowerCase();

        const filteredPlaces = places.filter(place => {

            const matchSearch =
                place.name.toLowerCase().includes(keyword) ||
                place.description.toLowerCase().includes(keyword) ||
                place.category.toLowerCase().includes(keyword);

            const matchCategory =
                selectedCategory === "ทั้งหมด" ||
                place.category === selectedCategory;

            return matchSearch && matchCategory;
        });

        allPlaces.innerHTML = filteredPlaces.map(createCard).join("");

        resultCount.textContent =
            `พบสถานที่ท่องเที่ยว ${filteredPlaces.length} แห่ง`;

        noResults.hidden = filteredPlaces.length !== 0;
    }

    // ค้นหาขณะพิมพ์ข้อความ
    searchInput.addEventListener("input", displayPlaces);

    // เลือกหมวดหมู่
    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            displayPlaces();
        });
    });

    displayPlaces();
}

// ข้อมูลรายละเอียดเพิ่มเติม
const placeDetails = {
    1: {
        about: "น้ำผุดตาดเต่า เป็นแหล่งท่องเที่ยวทางธรรมชาติในอำเภอภูผาม่าน มีบรรยากาศร่มรื่นและแหล่งน้ำธรรมชาติ เหมาะสำหรับการพักผ่อนและสัมผัสความสดชื่นท่ามกลางธรรมชาติ",
        highlights: [
            "แหล่งน้ำธรรมชาติ",
            "บรรยากาศร่มรื่น",
            "มุมถ่ายภาพธรรมชาติ",
            "พักผ่อนท่ามกลางธรรมชาติ"
        ]
    },

    2: {
        about: "สระมรกต เป็นสถานที่ท่องเที่ยวที่มีความโดดเด่นด้านทัศนียภาพของแหล่งน้ำและภูเขาหินโดยรอบ เหมาะสำหรับนักท่องเที่ยวที่ชื่นชอบธรรมชาติและการถ่ายภาพ",
        highlights: [
            "ทัศนียภาพของแหล่งน้ำ",
            "วิวภูเขาหิน",
            "มุมถ่ายภาพสวยงาม",
            "บรรยากาศธรรมชาติ"
        ]
    },

    3: {
        about: "วัดถ้ำแกลบ เป็นศาสนสถานในอำเภอภูผาม่านที่เหมาะสำหรับการเดินทางมาไหว้พระ ทำบุญ และชมความสวยงามของบริเวณวัด ท่ามกลางบรรยากาศที่เงียบสงบ",
        highlights: [
            "ไหว้พระและทำบุญ",
            "ชมประติมากรรมพญานาค",
            "บรรยากาศเงียบสงบ",
            "ชมธรรมชาติบริเวณวัด"
        ]
    },

    4: {
        about: "ฟาร์มแกะอัลปาก้าวิว เป็นสถานที่ท่องเที่ยวสำหรับผู้ที่ชื่นชอบสัตว์และธรรมชาติ นักท่องเที่ยวสามารถสัมผัสบรรยากาศของฟาร์มและถ่ายภาพร่วมกับสัตว์ เหมาะสำหรับการพักผ่อนกับเพื่อนและครอบครัว",
        highlights: [
            "ชมความน่ารักของสัตว์",
            "ถ่ายภาพกับสัตว์ในฟาร์ม",
            "บรรยากาศธรรมชาติ",
            "พักผ่อนกับครอบครัว"
        ]
    }
};

// แสดงรายละเอียดสถานที่ท่องเที่ยว
const placeDetail = document.getElementById("placeDetail");

if (placeDetail) {

    const params = new URLSearchParams(window.location.search);
    const placeId = Number(params.get("id"));

    const place = places.find(item => item.id === placeId);

    if (place) {

        const info = placeDetails[place.id];

        document.title = place.name + " | PHU PHA MAN TRAVEL";

        placeDetail.innerHTML = `
            <section class="detail-hero"
                style="background-image:
                linear-gradient(transparent, #102D23DD),
                url('${place.image}')">

                <div class="detail-hero-content">
                    <span class="category">${place.category}</span>
                    <h1>${place.name}</h1>
                    <p>อำเภอภูผาม่าน จังหวัดขอนแก่น</p>
                </div>

            </section>

            <section class="detail-container">

                <a href="places.html" class="back-link">
                    ← กลับไปยังสถานที่ท่องเที่ยว
                </a>

                <div class="detail-layout">

                    <article class="detail-description">
                        <span class="detail-label">ABOUT DESTINATION</span>
                        <h2>เกี่ยวกับสถานที่</h2>
                        <p>${info.about}</p>

                        <img src="${place.image}" alt="${place.name}">
                    </article>

                    <aside class="highlight-box">
                        <span class="detail-label">HIGHLIGHTS</span>
                        <h2>จุดเด่นของสถานที่</h2>

                        <ul>
                            ${info.highlights.map(item =>
                                `<li>${item}</li>`
                            ).join("")}
                        </ul>

                        <p class="location-text">
                            อำเภอภูผาม่าน จังหวัดขอนแก่น
                        </p>
                    </aside>

                </div>

            </section>
        `;

    } else {

        placeDetail.innerHTML = `
            <section class="detail-container">
                <h2>ไม่พบข้อมูลสถานที่ท่องเที่ยว</h2>
                <a href="places.html" class="back-link">
                    ← กลับไปยังสถานที่ท่องเที่ยว
                </a>
            </section>
        `;
    }
}

// รูปภาพและคลิปรีวิวสถานที่ท่องเที่ยว
const travelMedia = {
    1: {
        images: [
            "images/tad-tao-1.jpg",
            "images/tad-tao-2.jpg",
            "images/tad-tao-3.jpg"
        ],
        video: "7722713645905464582"
    },
    2: {
        images: [
            "images/emerald-pool-1.jpg",
            "images/emerald-pool-2.jpg",
            "images/emerald-pool-3.jpg"
        ],
        video: "7722703091874729237"
    },
    3: {
        images: [
            "images/wat-tham-klaep-1.jpg",
            "images/wat-tham-klaep-2.jpg"
        ],
        video: "7722712020813876501"
    },
    4: {
        images: [
            "images/alpaca-view-1.jpg",
            "images/alpaca-view-2.jpg",
            "images/alpaca-view-3.jpg"
        ],
        video: "7723831019052240134"
    }
};

function renderTravelMedia() {
    const detailContainer = document.getElementById("placeDetail");
    const mediaId = new URLSearchParams(location.search).get("id");
    const media = travelMedia[mediaId];

    if (!detailContainer || !media) return;

    detailContainer.insertAdjacentHTML("beforeend", `
        <section class="travel-media">

            <div class="media-heading">
                <span>TRAVEL GALLERY</span>
                <h2>ภาพบรรยากาศสถานที่</h2>
                <p>สัมผัสความสวยงามผ่านภาพถ่าย</p>
            </div>

            <div class="travel-gallery"
                style="--gallery-count: ${media.images.length}">
                ${media.images.map((img, i) => `
                    <button class="travel-photo" type="button">
                        <img src="${img}"
                            alt="ภาพบรรยากาศที่ ${i + 1}"
                            loading="lazy">
                    </button>
                `).join("")}
            </div>

            <div class="travel-review">

                
<div class="travel-video">
    <a class="travel-video-cover"
        href="https://www.tiktok.com/@bbeamm_m/video/${media.video}"
        target="_blank"
        rel="noopener noreferrer">

        <img src="${media.images[0].replace('-1.jpg', '-cover.jpg')}"
            alt="รูปปกคลิปรีวิว">

        <span class="travel-play">▶</span>

        <span class="travel-video-label">
            ♪ TikTok Travel Review
        </span>

    </a>
</div>

                <div class="review-info">
                    <span>TRAVEL REVIEW</span>
                    <h2>เที่ยวผ่านคลิป<br>สัมผัสบรรยากาศจริง</h2>
                    <p>รับชมคลิปรีวิวสถานที่ท่องเที่ยว
                    เพื่อเป็นแนวทางก่อนออกเดินทาง</p>

                    <a class="travel-tiktok"
                        href="https://www.tiktok.com/@bbeamm_m/video/${media.video}"
                        target="_blank"
                        rel="noopener noreferrer">
                        รับชมผ่าน TikTok ↗
                    </a>
                </div>

            </div>

        </section>

        <dialog id="travelLightbox">
            <button id="travelClose"
                aria-label="ปิดภาพ">×</button>
            <img id="travelLargeImage" alt="ภาพขยาย">
        </dialog>
    `);

    const dialog = document.getElementById("travelLightbox");
    const largeImage = document.getElementById("travelLargeImage");

    document.querySelectorAll(".travel-photo").forEach(button => {
        button.addEventListener("click", () => {
            largeImage.src = button.querySelector("img").src;
            dialog.showModal();
        });
    });

    document.getElementById("travelClose")
        .addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderTravelMedia);
} else {
    renderTravelMedia();
}

// ข้อมูลแผนที่สถานที่ท่องเที่ยว
const travelMaps = {
    1: {
        name: "น้ำผุดตาดเต่า",
        query: "น้ำผุดตาดเต่า at ภูผาม่าน ขอนแก่น",
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.864145639387!2d101.84874049999999!3d16.6836804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3121919ec9013daf%3A0xeb8614bc7572a4a1!2z4LiZ4LmJ4Liz4Lic4Li44LiU4LiV4Liy4LiU4LmA4LiV4LmI4LiyIGF0IOC4oOC4ueC4nOC4suC4oeC5iOC4suC4mSDguILguK3guJnguYHguIHguYjguJk!5e0!3m2!1sth!2sth!4v1798398872083!5m2!1sth!2sth"
    },

    2: {
        name: "สระมรกต",
        query: "Blue Lagoon ภูผาม่าน",
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.240221143831!2d101.82966731744385!3d16.6648583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3121939b2086c893%3A0x19bfb9ed22f07891!2zQmx1ZSBMYWdvb24g4Lig4Li54Lic4Liy4Lih4LmI4Liy4LiZ!5e0!3m2!1sth!2sth!4v1798398938998!5m2!1sth!2sth"
    },

    3: {
        name: "วัดถ้ำแกลบ",
        query: "วัดถ้ำแกลบ ภูผาม่าน ขอนแก่น",
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.1610126671403!2d101.83909279999999!3d16.6688243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3121917e624747b9%3A0xe6fa5f3d97142dd6!2z4Lin4Lix4LiU4LiW4LmJ4Liz4LmB4LiB4Lil4Lia!5e0!3m2!1sth!2sth!4v1798398967684!5m2!1sth!2sth"
    },

    4: {
        name: "ฟาร์มแกะอัลปาก้าวิว",
        query: "ฟาร์มแกะอัลปาก้าวิว ภูผาม่าน",
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3822.091297654884!2d101.9171289!3d16.672314200000006!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31218f006f845cfd%3A0xf51678a6bbec8023!2z4Lif4Liy4Lij4LmM4Lih4LmB4LiB4Liw4Lit4Lix4Lil4Lib4Liy4LiB4LmJ4Liy4Lin4Li04LinIOC4oOC4ueC4nOC4suC4oeC5iOC4suC4mQ!5e0!3m2!1sth!2sth!4v1798399014981!5m2!1sth!2sth"
    }
};

// แสดงแผนที่ตามสถานที่
function renderTravelMap() {
    const detailContainer = document.getElementById("placeDetail");
    const mapId = new URLSearchParams(location.search).get("id");
    const map = travelMaps[mapId];

    if (!detailContainer || !map) return;

    const query = encodeURIComponent(map.query);

    detailContainer.insertAdjacentHTML("beforeend", `
        <section class="travel-map-section">

            <div class="media-heading">
                <span>LOCATION & DIRECTIONS</span>
                <h2>พิกัดและการเดินทาง</h2>
                <p>วางแผนการเดินทางสู่จุดหมายของคุณ</p>
            </div>

            <div class="travel-map-card">

                <div class="travel-map-frame">
                    <iframe
                        src="${map.embed}"
                        title="แผนที่ ${map.name}"
                        loading="lazy"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen>
                    </iframe>
                </div>

                <div class="travel-map-info">

                    <div>
                        <span class="map-small-label">DESTINATION</span>
                        <h3>${map.name}</h3>
                        <p>📍 อำเภอภูผาม่าน จังหวัดขอนแก่น</p>
                    </div>

                    <div class="travel-map-buttons">

                        <a class="map-direction-btn"
                            href="https://www.google.com/maps/dir/?api=1&destination=${query}"
                            target="_blank"
                            rel="noopener noreferrer">
                            ➤ นำทาง
                        </a>

                        <a class="map-open-btn"
                            href="https://www.google.com/maps/search/?api=1&query=${query}"
                            target="_blank"
                            rel="noopener noreferrer">
                            เปิด Google Maps ↗
                        </a>

                    </div>

                </div>

            </div>

        </section>
    `);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderTravelMap);
} else {
    renderTravelMap();
}
