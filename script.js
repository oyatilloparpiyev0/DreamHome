/* ================= STATE & STORAGE KEYS ================= */
const STORAGE_KEYS = {
  THEME: "dreamhome_theme_v1",
  FAVORITES: "dreamhome_favorites_v1",
  CUSTOM_LISTINGS: "dreamhome_custom_listings_v1",
  USER: "dreamhome_user_v1",
  MESSAGES: "dreamhome_messages_v1"
};

const CATEGORIES = [
  "Kvartiralar",
  "Hovlilar",
  "Kottejlar",
  "Ofislar",
  "Tijorat binolari",
  "Yer uchastkalari"
];

const REGIONS_DATA = [
  { city: "Toshkent", district: "Yunusobod", lat: 41.366, lng: 69.286 },
  { city: "Toshkent", district: "Chilonzor", lat: 41.285, lng: 69.204 },
  { city: "Toshkent", district: "Mirzo Ulug'bek", lat: 41.335, lng: 69.335 },
  { city: "Toshkent", district: "Yakkasaroy", lat: 41.292, lng: 69.258 },
  { city: "Toshkent", district: "Shayxontohur", lat: 41.324, lng: 69.228 },
  { city: "Toshkent", district: "Mirobod", lat: 41.296, lng: 69.279 },
  { city: "Toshkent vil.", district: "Bo'stonliq (Chorbog')", lat: 41.632, lng: 69.985 },
  { city: "Toshkent vil.", district: "Qibray", lat: 41.391, lng: 69.462 },
  { city: "Samarqand", district: "Registon atrofi", lat: 39.654, lng: 66.975 },
  { city: "Buxoro", district: "Markaz", lat: 39.768, lng: 64.423 },
  { city: "Farg'ona", district: "Markaz", lat: 40.384, lng: 71.784 },
  { city: "Andijon", district: "Markaz", lat: 40.782, lng: 72.344 },
  { city: "Namangan", district: "Markaz", lat: 41.001, lng: 71.672 },
  { city: "Navoiy", district: "Markaz", lat: 40.084, lng: 65.379 }
];

// Kategoriya bo'yicha real ko'chmas mulk rasmlari to'plami
const CATEGORY_IMAGES = {
  "Kvartiralar": [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80"
  ],
  "Hovlilar": [
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=900&q=80"
  ],
  "Kottejlar": [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=900&q=80"
  ],
  "Ofislar": [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80"
  ],
  "Tijorat binolari": [
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
  ],
  "Yer uchastkalari": [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80"
  ]
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80";

const OWNER_NAMES = [
  "Rustam Abdullayev",
  "Malika Rasulova",
  "Javohir Tursunov",
  "Dilnoza Xamidova",
  "Sardorbek Qodirov",
  "Madina Nazarova",
  "Bobur Islomov",
  "Shahlo Alimova",
  "Temur Mirzayev",
  "Zulfiya Ergashova"
];

/* ================= APPLICATION STATE ================= */
const state = {
  properties: [],
  filteredProperties: [],
  favorites: loadJSON(STORAGE_KEYS.FAVORITES, [101, 105, 112]),
  currentUser: loadJSON(STORAGE_KEYS.USER, null),
  messages: loadJSON(STORAGE_KEYS.MESSAGES, []),
  filters: {
    deal: "all",
    category: "all",
    location: "",
    rooms: "all",
    minPrice: null,
    maxPrice: null
  },
  sortBy: "featured",
  viewMode: "grid",
  currentPage: 1,
  pageSize: 12,
  activeGallery: {
    images: [],
    title: "",
    index: 0
  },
  activeContactProperty: null
};

let mapInstance = null;
let markersLayer = null;

/* ================= HELPER FUNCTIONS ================= */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota or restricted mode
  }
}

function formatPrice(price, dealType) {
  const formatted = Number(price).toLocaleString("en-US");
  return dealType === "rent" ? `$${formatted} / oy` : `$${formatted}`;
}

function showToast(message, icon = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast-msg";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(16px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function handleImageError(imgEl) {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.src = FALLBACK_IMAGE;
}

/* ================= 160+ PROPERTIES GENERATOR ================= */
function generateCatalog() {
  const customListings = loadJSON(STORAGE_KEYS.CUSTOM_LISTINGS, []);
  const generated = [];

  const titleTemplates = {
    "Kvartiralar": [
      "Yevrota'mirli zamonaviy kvartira",
      "Yangi turar-joy majmuasidagi xonadon",
      "Park yaqinida shinam kvartira",
      "Panoramali oynali lyuks kvartira"
    ],
    "Hovlilar": [
      "Keng hovlili fayzli uy",
      "Mevali bog'li oilaviy hovli",
      "Mahalla ichida qulay hovli uy",
      "Avtoturargohli zamonaviy hovli"
    ],
    "Kottejlar": [
      "Basseynli elit kottej",
      "Tog' oldi hududida dam olish kotteji",
      "Qo'riqlanadigan shaharchadagi kottej",
      "Ikki qavatli dizaynerlik kotteji"
    ],
    "Ofislar": [
      "Biznes markazda tayyor ofis",
      "IT kompaniya uchun zamonaviy ofis",
      "Markaziy ko'chada yorug' ofis maydoni",
      "Muzokara xonali ofis bloki"
    ],
    "Tijorat binolari": [
      "Aholi gavjum hududda tijorat binosi",
      "Do'kon va xizmat ko'rsatish uchun bino",
      "Kafe yoki restoran uchun tayyor obyekt",
      "Yo'l bo'yida alohida kirishli bino"
    ],
    "Yer uchastkalari": [
      "Uy qurish uchun tekis yer uchastkasi",
      "Kommunikatsiyalarga ega yer maydoni",
      "Tijorat maqsadida qulay yer uchastkasi",
      "Kottej qurishga mos kadastrli yer"
    ]
  };

  // 160 ta e'lon yaratish
  for (let i = 0; i < 160; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const dealType = i % 3 === 0 ? "rent" : "sale";
    const region = REGIONS_DATA[i % REGIONS_DATA.length];
    const templates = titleTemplates[category];
    const baseTitle = templates[i % templates.length];

    let rooms = 0;
    let area = 50;
    let price = 10000;

    if (category === "Kvartiralar") {
      rooms = (i % 4) + 1;
      area = rooms * 28 + (i % 18);
      price =
        dealType === "rent"
          ? rooms * 260 + (i % 6) * 50
          : rooms * 31000 + (i % 9) * 4500;
    } else if (category === "Hovlilar") {
      rooms = (i % 4) + 3;
      area = 180 + (i % 12) * 25;
      price =
        dealType === "rent"
          ? 700 + (i % 8) * 120
          : 125000 + (i % 10) * 18000;
    } else if (category === "Kottejlar") {
      rooms = (i % 3) + 4;
      area = 240 + (i % 10) * 35;
      price =
        dealType === "rent"
          ? 1200 + (i % 7) * 250
          : 195000 + (i % 9) * 28000;
    } else if (category === "Ofislar") {
      rooms = (i % 5) + 2;
      area = 75 + (i % 11) * 22;
      price =
        dealType === "rent"
          ? 650 + (i % 9) * 140
          : 95000 + (i % 8) * 16000;
    } else if (category === "Tijorat binolari") {
      rooms = (i % 4) + 2;
      area = 120 + (i % 10) * 35;
      price =
        dealType === "rent"
          ? 1100 + (i % 8) * 220
          : 160000 + (i % 9) * 25000;
    } else {
      rooms = 0;
      area = 300 + (i % 12) * 100;
      price =
        dealType === "rent"
          ? 450 + (i % 6) * 90
          : 55000 + (i % 10) * 12000;
    }

    const catImgs = CATEGORY_IMAGES[category];
    const gallery = [
      catImgs[i % catImgs.length],
      catImgs[(i + 1) % catImgs.length],
      catImgs[(i + 2) % catImgs.length],
      catImgs[(i + 3) % catImgs.length]
    ];

    const jitterLat = (((i % 7) - 3) * 0.008);
    const jitterLng = ((((i * 3) % 7) - 3) * 0.009);
    const ownerName = OWNER_NAMES[i % OWNER_NAMES.length];
    const phoneSuffix = String(1000000 + ((i * 7919) % 8999999));

    generated.push({
      id: 101 + i,
      title: `${baseTitle} — ${region.district}`,
      category,
      dealType,
      price,
      rooms,
      area,
      city: region.city,
      district: region.district,
      address: `${region.city}, ${region.district}, ${10 + (i % 85)}-uy`,
      lat: Number((region.lat + jitterLat).toFixed(5)),
      lng: Number((region.lng + jitterLng).toFixed(5)),
      images: gallery,
      ownerName,
      ownerPhone: `+998 90 ${phoneSuffix.slice(0, 3)} ${phoneSuffix.slice(3, 5)} ${phoneSuffix.slice(5)}`,
      description: `${region.city} shahrining ${region.district} hududida joylashgan ${category.toLowerCase()} (${area} m²). Hujjatlari tayyor, transport qatnovi qulay, yaqinida maktab, bog'cha, supermarket va dam olish maskanlari mavjud.`,
      createdAt: Date.now() - i * 3600000
    });
  }

  return [...customListings, ...generated];
}

/* ================= THEME & AUTH ================= */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  saveJSON(STORAGE_KEYS.THEME, theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

function updateAuthUI() {
  const label = document.getElementById("authBtnLabel");
  if (!label) return;
  label.textContent = state.currentUser ? state.currentUser.name.split(" ")[0] : "Kirish";
}

function updateFavoritesBadge() {
  const badge = document.getElementById("favoritesCount");
  if (badge) {
    badge.textContent = String(state.favorites.length);
  }
}

function updateCategoryCounts() {
  const totalBadge = document.getElementById("totalCatalogBadge");
  if (totalBadge) {
    totalBadge.textContent = `Jami: ${state.properties.length} ta e'lon`;
  }

  document.querySelectorAll(".cat-count").forEach((el) => {
    const cat = el.dataset.countCat;
    if (cat === "all") {
      el.textContent = String(state.properties.length);
    } else {
      const count = state.properties.filter((p) => p.category === cat).length;
      el.textContent = String(count);
    }
  });
}

/* ================= FILTERING & SORTING ================= */
function applyFiltersAndSort(resetPage = true) {
  const { deal, category, location, rooms, minPrice, maxPrice } = state.filters;
  const query = location.trim().toLowerCase();

  let list = state.properties.filter((item) => {
    if (deal !== "all" && item.dealType !== deal) return false;
    if (category !== "all" && item.category !== category) return false;

    if (query) {
      const haystack = `${item.title} ${item.city} ${item.district} ${item.address} ${item.category}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    if (rooms !== "all") {
      if (rooms === "5+") {
        if (item.rooms < 5) return false;
      } else {
        if (item.rooms !== Number(rooms)) return false;
      }
    }

    if (minPrice !== null && !Number.isNaN(minPrice) && item.price < minPrice) {
      return false;
    }

    if (maxPrice !== null && !Number.isNaN(maxPrice) && item.price > maxPrice) {
      return false;
    }

    return true;
  });

  // Saralash
  switch (state.sortBy) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "area-desc":
      list.sort((a, b) => b.area - a.area);
      break;
    case "newest":
      list.sort((a, b) => b.createdAt - a.createdAt);
      break;
    default:
      list.sort((a, b) => a.id - b.id);
      break;
  }

  state.filteredProperties = list;
  if (resetPage) state.currentPage = 1;

  renderActiveFilterChips();
  renderListings();
  renderPagination();
  renderMapMarkers();
}

function renderActiveFilterChips() {
  const bar = document.getElementById("activeFiltersBar");
  const chips = [];

  if (state.filters.deal !== "all") {
    chips.push({
      label: `Bitim: ${state.filters.deal === "sale" ? "Sotuv" : "Ijara"}`,
      onRemove: () => {
        state.filters.deal = "all";
        syncDealTabs();
        applyFiltersAndSort();
      }
    });
  }

  if (state.filters.category !== "all") {
    chips.push({
      label: `Kategoriya: ${state.filters.category}`,
      onRemove: () => {
        state.filters.category = "all";
        document.getElementById("categorySelect").value = "all";
        syncCategoryPills();
        applyFiltersAndSort();
      }
    });
  }

  if (state.filters.location.trim()) {
    chips.push({
      label: `Hudud: "${state.filters.location.trim()}"`,
      onRemove: () => {
        state.filters.location = "";
        document.getElementById("locationInput").value = "";
        applyFiltersAndSort();
      }
    });
  }

  if (state.filters.rooms !== "all") {
    chips.push({
      label: `Xona: ${state.filters.rooms}`,
      onRemove: () => {
        state.filters.rooms = "all";
        document.getElementById("roomsSelect").value = "all";
        applyFiltersAndSort();
      }
    });
  }

  if (state.filters.minPrice !== null) {
    chips.push({
      label: `Min: $${state.filters.minPrice.toLocaleString("en-US")}`,
      onRemove: () => {
        state.filters.minPrice = null;
        document.getElementById("minPriceInput").value = "";
        applyFiltersAndSort();
      }
    });
  }

  if (state.filters.maxPrice !== null) {
    chips.push({
      label: `Maks: $${state.filters.maxPrice.toLocaleString("en-US")}`,
      onRemove: () => {
        state.filters.maxPrice = null;
        document.getElementById("maxPriceInput").value = "";
        applyFiltersAndSort();
      }
    });
  }

  if (chips.length === 0) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }

  bar.classList.remove("hidden");
  bar.innerHTML = "";
  chips.forEach((chip) => {
    const el = document.createElement("span");
    el.className = "filter-chip";
    el.innerHTML = `<span>${escapeHTML(chip.label)}</span><button type="button" aria-label="O'chirish">&times;</button>`;
    el.querySelector("button").addEventListener("click", chip.onRemove);
    bar.appendChild(el);
  });
}

/* ================= RENDER LISTINGS & PAGINATION ================= */
function renderListings() {
  const grid = document.getElementById("propertiesGrid");
  const emptyState = document.getElementById("emptyState");
  const badge = document.getElementById("resultsCountBadge");
  const heading = document.getElementById("listingsHeading");

  grid.classList.toggle("list-mode", state.viewMode === "list");

  heading.textContent =
    state.filters.category === "all" ? "Barcha e'lonlar" : state.filters.category;
  badge.textContent = `${state.filteredProperties.length} ta natija topildi`;

  if (state.filteredProperties.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  const start = (state.currentPage - 1) * state.pageSize;
  const pageItems = state.filteredProperties.slice(start, start + state.pageSize);

  grid.innerHTML = pageItems
    .map((item) => {
      const isFav = state.favorites.includes(item.id);
      const dealLabel = item.dealType === "sale" ? "Sotuv" : "Ijara";
      const dealClass = item.dealType === "sale" ? "tag-sale" : "tag-rent";
      const roomsText = item.rooms > 0 ? `${item.rooms} xona` : "Yer / Maydon";

      return `
        <article class="property-card" data-id="${item.id}">
          <div class="card-media">
            <img
              src="${escapeHTML(item.images[0])}"
              alt="${escapeHTML(item.title)}"
              loading="lazy"
              onerror="handleImageError(this)"
            />
            <div class="card-badges-top">
              <div class="badge-group">
                <span class="tag-badge ${dealClass}">${dealLabel}</span>
                <span class="tag-badge tag-cat">${escapeHTML(item.category)}</span>
              </div>
              <button
                type="button"
                class="fav-toggle-btn ${isFav ? "active" : ""}"
                data-fav-id="${item.id}"
                title="Sevimlilarga qo'shish"
                aria-label="Sevimlilarga qo'shish"
              >
                <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
              </button>
            </div>
            <span class="photo-count-pill">
              <i class="fa-regular fa-images"></i> ${item.images.length}
            </span>
          </div>

          <div class="card-body">
            <div class="card-price-row">
              <div class="card-price">${formatPrice(item.price, item.dealType)}</div>
            </div>
            <h3 class="card-title">${escapeHTML(item.title)}</h3>
            <div class="card-location">
              <i class="fa-solid fa-location-dot"></i>
              <span>${escapeHTML(item.address)}</span>
            </div>
            <div class="card-specs">
              <span><i class="fa-solid fa-door-open"></i> ${roomsText}</span>
              <span><i class="fa-solid fa-ruler-combined"></i> ${item.area} m²</span>
            </div>
            <div class="card-footer-actions">
              <button type="button" class="btn btn-outline btn-detail" data-detail-id="${item.id}">
                <i class="fa-regular fa-eye"></i> Batafsil
              </button>
              <button type="button" class="btn btn-primary btn-contact" data-contact-id="${item.id}">
                <i class="fa-solid fa-phone"></i> Bog'lanish
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPagination() {
  const bar = document.getElementById("paginationBar");
  const totalPages = Math.ceil(state.filteredProperties.length / state.pageSize);

  if (totalPages <= 1) {
    bar.innerHTML = "";
    return;
  }

  let html = `
    <button type="button" class="page-btn" id="prevPageBtn" ${state.currentPage === 1 ? "disabled" : ""}>
      <i class="fa-solid fa-chevron-left"></i>
    </button>
  `;

  for (let p = 1; p <= totalPages; p++) {
    html += `
      <button type="button" class="page-btn ${p === state.currentPage ? "active" : ""}" data-page="${p}">
        ${p}
      </button>
    `;
  }

  html += `
    <button type="button" class="page-btn" id="nextPageBtn" ${state.currentPage === totalPages ? "disabled" : ""}>
      <i class="fa-solid fa-chevron-right"></i>
    </button>
  `;

  bar.innerHTML = html;

  bar.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentPage = Number(btn.dataset.page);
      renderListings();
      renderPagination();
      document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("prevPageBtn")?.addEventListener("click", () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderListings();
      renderPagination();
      document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
    }
  });

  document.getElementById("nextPageBtn")?.addEventListener("click", () => {
    if (state.currentPage < totalPages) {
      state.currentPage++;
      renderListings();
      renderPagination();
      document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
    }
  });
}

/* ================= LEAFLET MAP ================= */
function initMap() {
  if (typeof L === "undefined") return;
  mapInstance = L.map("propertyMap").setView([41.3111, 69.2797], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18
  }).addTo(mapInstance);

  markersLayer = L.layerGroup().addTo(mapInstance);
  renderMapMarkers();
}

function renderMapMarkers() {
  if (!mapInstance || !markersLayer) return;
  markersLayer.clearLayers();

  // Xaritani silliq ishlashi uchun filtrlangan natijalardan eng ko'pi bilan 60 ta marker
  const visibleMarkers = state.filteredProperties.slice(0, 60);

  visibleMarkers.forEach((item) => {
    const marker = L.circleMarker([item.lat, item.lng], {
      radius: 8,
      fillColor: item.dealType === "sale" ? "#0d9488" : "#f59e0b",
      color: "#ffffff",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.92
    });

    marker.bindTooltip(`${item.title} — ${formatPrice(item.price, item.dealType)}`);
    marker.on("click", () => {
      showMapSelectedCard(item);
      mapInstance.panTo([item.lat, item.lng]);
    });

    marker.addTo(markersLayer);
  });
}

function showMapSelectedCard(item) {
  const card = document.getElementById("mapSelectedCard");
  card.classList.remove("hidden");
  card.innerHTML = `
    <img src="${escapeHTML(item.images[0])}" alt="${escapeHTML(item.title)}" onerror="handleImageError(this)" />
    <div class="map-card-info">
      <h4>${escapeHTML(item.title)}</h4>
      <div class="map-card-price">${formatPrice(item.price, item.dealType)}</div>
      <div class="muted-text" style="font-size:0.78rem;margin-bottom:6px;">${escapeHTML(item.address)}</div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-primary btn-sm" id="mapCardDetailBtn">Ko'rish</button>
        <button type="button" class="btn btn-ghost btn-sm" id="mapCardCloseBtn">&times;</button>
      </div>
    </div>
  `;

  document.getElementById("mapCardDetailBtn").addEventListener("click", () => {
    openPropertyDetailModal(item.id);
  });

  document.getElementById("mapCardCloseBtn").addEventListener("click", () => {
    card.classList.add("hidden");
  });
}

/* ================= FAVORITES ================= */
function toggleFavorite(propertyId) {
  const id = Number(propertyId);
  const idx = state.favorites.indexOf(id);

  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast("Sevimlilardan olib tashlandi", "fa-heart-crack");
  } else {
    state.favorites.push(id);
    showToast("Sevimlilarga qo'shildi", "fa-heart");
  }

  saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
  updateFavoritesBadge();
  renderListings();
}

function openFavoritesModal() {
  const body = document.getElementById("favoritesModalBody");
  const favItems = state.properties.filter((p) => state.favorites.includes(p.id));

  if (favItems.length === 0) {
    body.innerHTML = `
      <div class="empty-state" style="padding:32px 12px;">
        <i class="fa-regular fa-heart"></i>
        <h3>Sevimlilar bo'sh</h3>
        <p>E'lon kartasidagi yurakcha tugmasini bosib, uylarni bu yerda saqlang.</p>
      </div>
    `;
  } else {
    body.innerHTML = favItems
      .map(
        (item) => `
        <div class="fav-item">
          <img src="${escapeHTML(item.images[0])}" alt="${escapeHTML(item.title)}" onerror="handleImageError(this)" />
          <div class="fav-item-info">
            <h4>${escapeHTML(item.title)}</h4>
            <div style="color:var(--primary);font-weight:700;font-size:0.88rem;">
              ${formatPrice(item.price, item.dealType)}
            </div>
            <div class="muted-text" style="font-size:0.78rem;">${escapeHTML(item.address)}</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm fav-open-detail" data-id="${item.id}">
            Ko'rish
          </button>
          <button type="button" class="icon-btn fav-remove-btn" data-id="${item.id}" title="O'chirish">
            <i class="fa-solid fa-trash" style="color:var(--danger);"></i>
          </button>
        </div>
      `
      )
      .join("");

    body.querySelectorAll(".fav-open-detail").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal("favoritesModal");
        openPropertyDetailModal(Number(btn.dataset.id));
      });
    });

    body.querySelectorAll(".fav-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(Number(btn.dataset.id));
        openFavoritesModal();
      });
    });
  }

  openModal("favoritesModal");
}

/* ================= PROPERTY DETAIL & GALLERY ================= */
function openPropertyDetailModal(propertyId) {
  const item = state.properties.find((p) => p.id === Number(propertyId));
  if (!item) return;

  const body = document.getElementById("propertyModalBody");
  const isFav = state.favorites.includes(item.id);
  const dealLabel = item.dealType === "sale" ? "Sotuv" : "Ijara";
  const roomsLabel = item.rooms > 0 ? `${item.rooms} xona` : "Ko'rsatilmagan";

  let currentIdx = 0;

  body.innerHTML = `
    <div style="padding-right:36px;margin-bottom:14px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="tag-badge ${item.dealType === "sale" ? "tag-sale" : "tag-rent"}">${dealLabel}</span>
        <span class="tag-badge tag-cat">${escapeHTML(item.category)}</span>
      </div>
      <h2 style="font-size:1.4rem;font-weight:800;">${escapeHTML(item.title)}</h2>
      <div class="card-location" style="margin-top:4px;margin-bottom:0;">
        <i class="fa-solid fa-location-dot"></i>
        <span>${escapeHTML(item.address)}</span>
      </div>
    </div>

    <div class="gallery-main-wrap">
      <img id="detailMainImg" src="${escapeHTML(item.images[0])}" alt="${escapeHTML(item.title)}" onerror="handleImageError(this)" />
      <button type="button" class="gallery-arrow prev" id="detailPrevImg" aria-label="Oldingi rasm">
        <i class="fa-solid fa-chevron-left"></i>
      </button>
      <button type="button" class="gallery-arrow next" id="detailNextImg" aria-label="Keyingi rasm">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
      <button type="button" class="gallery-zoom-btn" id="detailZoomBtn">
        <i class="fa-solid fa-expand"></i> Katta ekranda
      </button>
    </div>

    <div class="gallery-thumbs" id="detailThumbs">
      ${item.images
        .map(
          (img, idx) => `
          <button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-idx="${idx}">
            <img src="${escapeHTML(img)}" alt="Rasm ${idx + 1}" onerror="handleImageError(this)" />
          </button>
        `
        )
        .join("")}
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div class="card-price" style="font-size:1.55rem;">${formatPrice(item.price, item.dealType)}</div>
      <button type="button" class="btn btn-outline btn-sm" id="detailFavBtn">
        <i class="fa-${isFav ? "solid" : "regular"} fa-heart" style="color:${isFav ? "var(--danger)" : "inherit"};"></i>
        <span>${isFav ? "Sevimlilarda" : "Sevimlilarga qo'shish"}</span>
      </button>
    </div>

    <div class="detail-meta-grid">
      <div class="detail-meta-box">
        <strong>${escapeHTML(item.category)}</strong>
        <span>Kategoriya</span>
      </div>
      <div class="detail-meta-box">
        <strong>${roomsLabel}</strong>
        <span>Xonalar soni</span>
      </div>
      <div class="detail-meta-box">
        <strong>${item.area} m²</strong>
        <span>Umumiy maydon</span>
      </div>
      <div class="detail-meta-box">
        <strong>${dealLabel}</strong>
        <span>Bitim turi</span>
      </div>
    </div>

    <div style="margin-top:12px;">
      <h4 style="font-size:1rem;font-weight:700;margin-bottom:6px;">Obyekt tavsifi</h4>
      <p style="color:var(--text-secondary);font-size:0.94rem;">${escapeHTML(item.description)}</p>
    </div>

    <div class="detail-owner-box">
      <div>
        <div style="font-size:0.8rem;color:var(--text-muted);">Mulk egasi / Mas'ul</div>
        <strong style="font-size:1rem;">${escapeHTML(item.ownerName)}</strong>
        <div style="font-size:0.88rem;color:var(--primary);font-weight:600;">${escapeHTML(item.ownerPhone)}</div>
      </div>
      <button type="button" class="btn btn-primary" id="detailContactBtn">
        <i class="fa-solid fa-paper-plane"></i> Uy egasi bilan bog'lanish
      </button>
    </div>
  `;

  const mainImg = document.getElementById("detailMainImg");
  const thumbs = body.querySelectorAll(".gallery-thumb");

  function setSlide(idx) {
    currentIdx = (idx + item.images.length) % item.images.length;
    mainImg.src = item.images[currentIdx];
    thumbs.forEach((t, i) => t.classList.toggle("active", i === currentIdx));
  }

  document.getElementById("detailPrevImg").addEventListener("click", () => setSlide(currentIdx - 1));
  document.getElementById("detailNextImg").addEventListener("click", () => setSlide(currentIdx + 1));

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => setSlide(Number(thumb.dataset.idx)));
  });

  const openLight = () => {
    state.activeGallery = {
      images: item.images,
      title: item.title,
      index: currentIdx
    };
    renderLightbox();
    openModal("lightboxModal");
  };

  mainImg.addEventListener("click", openLight);
  document.getElementById("detailZoomBtn").addEventListener("click", openLight);

  document.getElementById("detailFavBtn").addEventListener("click", () => {
    toggleFavorite(item.id);
    openPropertyDetailModal(item.id);
  });

  document.getElementById("detailContactBtn").addEventListener("click", () => {
    closeModal("propertyModal");
    openContactModal(item.id);
  });

  openModal("propertyModal");
}

function renderLightbox() {
  const { images, title, index } = state.activeGallery;
  if (!images.length) return;
  const imgEl = document.getElementById("lightboxImg");
  const capEl = document.getElementById("lightboxCaption");
  imgEl.src = images[index];
  capEl.textContent = `${title} — ${index + 1} / ${images.length}`;
}

/* ================= CONTACT OWNER MODAL ================= */
function openContactModal(propertyId) {
  const item = state.properties.find((p) => p.id === Number(propertyId));
  if (!item) return;

  state.activeContactProperty = item;
  document.getElementById("contactPropertyTitle").textContent =
    `${item.title} (${formatPrice(item.price, item.dealType)})`;

  document.getElementById("ownerInfoCard").innerHTML = `
    <div>
      <div style="font-size:0.78rem;color:var(--text-muted);">Uy egasi</div>
      <strong>${escapeHTML(item.ownerName)}</strong>
    </div>
    <a href="tel:${escapeHTML(item.ownerPhone.replace(/\s+/g, ""))}" class="btn btn-outline btn-sm">
      <i class="fa-solid fa-phone"></i> ${escapeHTML(item.ownerPhone)}
    </a>
  `;

  if (state.currentUser) {
    document.getElementById("senderNameInput").value = state.currentUser.name || "";
    document.getElementById("senderPhoneInput").value = state.currentUser.phone || "";
  }

  openModal("contactModal");
}

/* ================= AUTH MODAL ================= */
function openAuthModal(defaultTab = "login") {
  const body = document.getElementById("authModalBody");

  if (state.currentUser) {
    body.innerHTML = `
      <div class="modal-header-block">
        <h3><i class="fa-solid fa-user-check"></i> Shaxsiy kabinet</h3>
      </div>
      <div class="profile-card-box">
        <div class="profile-avatar">${escapeHTML(state.currentUser.name.charAt(0).toUpperCase())}</div>
        <h4>${escapeHTML(state.currentUser.name)}</h4>
        <p class="muted-text">${escapeHTML(state.currentUser.phone)}</p>
        <p class="muted-text" style="font-size:0.84rem;">${escapeHTML(state.currentUser.email || "")}</p>
      </div>
      <button type="button" class="btn btn-outline btn-block" id="logoutBtn">
        <i class="fa-solid fa-right-from-bracket"></i> Hisobdan chiqish
      </button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", () => {
      state.currentUser = null;
      saveJSON(STORAGE_KEYS.USER, null);
      updateAuthUI();
      closeModal("authModal");
      showToast("Hisobdan chiqildi", "fa-right-from-bracket");
    });

    openModal("authModal");
    return;
  }

  body.innerHTML = `
    <div class="modal-header-block">
      <h3><i class="fa-solid fa-user-circle"></i> Kirish / Ro'yxatdan o'tish</h3>
    </div>
    <div class="auth-tabs">
      <button type="button" class="auth-tab ${defaultTab === "login" ? "active" : ""}" data-auth-tab="login">Kirish</button>
      <button type="button" class="auth-tab ${defaultTab === "register" ? "active" : ""}" data-auth-tab="register">Ro'yxatdan o'tish</button>
    </div>

    <form id="authForm" class="modal-form">
      <div class="form-group" id="authNameGroup" style="display:${defaultTab === "register" ? "flex" : "none"};">
        <label for="authNameInput">To'liq ismingiz *</label>
        <input type="text" id="authNameInput" placeholder="Jasurbek Olimov" />
      </div>
      <div class="form-group">
        <label for="authPhoneInput">Telefon raqam *</label>
        <input type="tel" id="authPhoneInput" required placeholder="+998 90 123 45 67" />
      </div>
      <div class="form-group" id="authEmailGroup" style="display:${defaultTab === "register" ? "flex" : "none"};">
        <label for="authEmailInput">Email (ixtiyoriy)</label>
        <input type="email" id="authEmailInput" placeholder="user@example.com" />
      </div>
      <div class="form-group">
        <label for="authPassInput">Parol *</label>
        <input type="password" id="authPassInput" required placeholder="••••••••" />
      </div>
      <button type="submit" class="btn btn-primary btn-block" id="authSubmitBtn">
        ${defaultTab === "register" ? "Ro'yxatdan o'tish" : "Kirish"}
      </button>
    </form>
  `;

  let mode = defaultTab;
  body.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      mode = tab.dataset.authTab;
      body.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.getElementById("authNameGroup").style.display = mode === "register" ? "flex" : "none";
      document.getElementById("authEmailGroup").style.display = mode === "register" ? "flex" : "none";
      document.getElementById("authSubmitBtn").textContent =
        mode === "register" ? "Ro'yxatdan o'tish" : "Kirish";
    });
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = document.getElementById("authPhoneInput").value.trim();
    const rawName = document.getElementById("authNameInput").value.trim();
    const email = document.getElementById("authEmailInput").value.trim();
    const name = rawName || `Foydalanuvchi (${phone.slice(-4)})`;

    state.currentUser = { name, phone, email };
    saveJSON(STORAGE_KEYS.USER, state.currentUser);
    updateAuthUI();
    closeModal("authModal");
    showToast(`Xush kelibsiz, ${name}!`, "fa-user-check");
  });

  openModal("authModal");
}

/* ================= MODAL OPEN / CLOSE ================= */
function openModal(id) {
  document.getElementById(id)?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id)?.classList.add("hidden");
  const anyOpen = document.querySelector(".modal-backdrop:not(.hidden)");
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

/* ================= SYNC UI HELPERS ================= */
function syncDealTabs() {
  document.querySelectorAll(".deal-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.deal === state.filters.deal);
  });
}

function syncCategoryPills() {
  document.querySelectorAll(".category-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === state.filters.category);
  });
}

function resetAllFilters() {
  state.filters = {
    deal: "all",
    category: "all",
    location: "",
    rooms: "all",
    minPrice: null,
    maxPrice: null
  };

  document.getElementById("locationInput").value = "";
  document.getElementById("categorySelect").value = "all";
  document.getElementById("roomsSelect").value = "all";
  document.getElementById("minPriceInput").value = "";
  document.getElementById("maxPriceInput").value = "";

  syncDealTabs();
  syncCategoryPills();
  applyFiltersAndSort();
}

/* ================= EVENT LISTENERS BINDING ================= */
function bindEvents() {
  // Theme toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Mobile nav toggle
  const mainNav = document.getElementById("mainNav");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  // Top navigation buttons
  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((n) => n.classList.remove("active"));
      btn.classList.add("active");
      mainNav.classList.remove("open");

      const nav = btn.dataset.nav;
      if (nav === "all") {
        state.filters.deal = "all";
        syncDealTabs();
        applyFiltersAndSort();
        document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
      } else if (nav === "sale" || nav === "rent") {
        state.filters.deal = nav;
        syncDealTabs();
        applyFiltersAndSort();
        document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
      } else if (nav === "map") {
        document.getElementById("mapSection").scrollIntoView({ behavior: "smooth" });
      } else if (nav === "post") {
        openModal("postModal");
      }
    });
  });

  // Deal tabs
  document.querySelectorAll(".deal-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.filters.deal = tab.dataset.deal;
      syncDealTabs();
      applyFiltersAndSort();
    });
  });

  // Filter form submit
  document.getElementById("filterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.filters.location = document.getElementById("locationInput").value;
    state.filters.category = document.getElementById("categorySelect").value;
    state.filters.rooms = document.getElementById("roomsSelect").value;

    const minVal = document.getElementById("minPriceInput").value;
    const maxVal = document.getElementById("maxPriceInput").value;
    state.filters.minPrice = minVal !== "" ? Number(minVal) : null;
    state.filters.maxPrice = maxVal !== "" ? Number(maxVal) : null;

    syncCategoryPills();
    applyFiltersAndSort();
    document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
  });

  // Reset filters
  document.getElementById("resetFilterBtn").addEventListener("click", () => {
    resetAllFilters();
    showToast("Filtrlar tozalandi", "fa-rotate-left");
  });

  document.getElementById("emptyResetBtn").addEventListener("click", () => {
    resetAllFilters();
  });

  // Category pills
  document.querySelectorAll(".category-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.category;
      state.filters.category = cat;
      document.getElementById("categorySelect").value = cat;
      syncCategoryPills();
      applyFiltersAndSort();
    });
  });

  // Sort & View Mode
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    applyFiltersAndSort(false);
  });

  document.getElementById("gridViewBtn").addEventListener("click", () => {
    state.viewMode = "grid";
    document.getElementById("gridViewBtn").classList.add("active");
    document.getElementById("listViewBtn").classList.remove("active");
    renderListings();
  });

  document.getElementById("listViewBtn").addEventListener("click", () => {
    state.viewMode = "list";
    document.getElementById("listViewBtn").classList.add("active");
    document.getElementById("gridViewBtn").classList.remove("active");
    renderListings();
  });

  // Delegated clicks on Property Cards (Favorite, Detail, Contact)
  document.getElementById("propertiesGrid").addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.favId);
      return;
    }

    const detailBtn = e.target.closest("[data-detail-id]");
    if (detailBtn) {
      openPropertyDetailModal(detailBtn.dataset.detailId);
      return;
    }

    const contactBtn = e.target.closest("[data-contact-id]");
    if (contactBtn) {
      openContactModal(contactBtn.dataset.contactId);
      return;
    }

    const cardImg = e.target.closest(".card-media img");
    if (cardImg) {
      const cardEl = cardImg.closest(".property-card");
      if (cardEl) openPropertyDetailModal(cardEl.dataset.id);
    }
  });

  // Map controls
  document.getElementById("centerMapBtn").addEventListener("click", () => {
    if (mapInstance) {
      mapInstance.setView([41.3111, 69.2797], 11);
      showToast("Xarita Toshkent markaziga qaytarildi", "fa-crosshairs");
    }
  });

  document.getElementById("toggleMapCollapseBtn").addEventListener("click", () => {
    const box = document.getElementById("propertyMap");
    const isHidden = box.classList.toggle("hidden");
    if (!isHidden && mapInstance) {
      setTimeout(() => mapInstance.invalidateSize(), 150);
    }
  });

  // Open Modals
  document.getElementById("openPostListingBtn").addEventListener("click", () => openModal("postModal"));
  document.getElementById("footerPostBtn").addEventListener("click", (e) => {
    e.preventDefault();
    openModal("postModal");
  });

  document.getElementById("openFavoritesBtn").addEventListener("click", openFavoritesModal);
  document.getElementById("footerFavBtn").addEventListener("click", (e) => {
    e.preventDefault();
    openFavoritesModal();
  });

  document.getElementById("openAuthBtn").addEventListener("click", () => openAuthModal("login"));
  document.getElementById("footerAuthBtn").addEventListener("click", (e) => {
    e.preventDefault();
    openAuthModal("register");
  });

  // Footer category shortcuts
  document.querySelectorAll("[data-footer-cat]").forEach((link) => {
    link.addEventListener("click", () => {
      const cat = link.dataset.footerCat;
      state.filters.category = cat;
      document.getElementById("categorySelect").value = cat;
      syncCategoryPills();
      applyFiltersAndSort();
    });
  });

  // Close Modal buttons & backdrop click
  document.getElementById("closePropertyModal").addEventListener("click", () => closeModal("propertyModal"));
  document.getElementById("closePostModal").addEventListener("click", () => closeModal("postModal"));
  document.getElementById("cancelPostBtn").addEventListener("click", () => closeModal("postModal"));
  document.getElementById("closeFavoritesModal").addEventListener("click", () => closeModal("favoritesModal"));
  document.getElementById("closeAuthModal").addEventListener("click", () => closeModal("authModal"));
  document.getElementById("closeContactModal").addEventListener("click", () => closeModal("contactModal"));

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Lightbox controls
  document.getElementById("closeLightboxBtn").addEventListener("click", () => closeModal("lightboxModal"));
  document.getElementById("lightboxPrevBtn").addEventListener("click", () => {
    const { images } = state.activeGallery;
    if (!images.length) return;
    state.activeGallery.index = (state.activeGallery.index - 1 + images.length) % images.length;
    renderLightbox();
  });
  document.getElementById("lightboxNextBtn").addEventListener("click", () => {
    const { images } = state.activeGallery;
    if (!images.length) return;
    state.activeGallery.index = (state.activeGallery.index + 1) % images.length;
    renderLightbox();
  });

  // Post New Listing Submit
  document.getElementById("postListingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const category = document.getElementById("postCategory").value;
    const customImg = document.getElementById("postImageUrl").value.trim();
    const baseImgs = CATEGORY_IMAGES[category] || CATEGORY_IMAGES["Kvartiralar"];
    const images = customImg ? [customImg, ...baseImgs.slice(0, 3)] : [...baseImgs];

    const newProperty = {
      id: Date.now(),
      title: document.getElementById("postTitle").value.trim(),
      dealType: document.getElementById("postDealType").value,
      category,
      price: Number(document.getElementById("postPrice").value),
      rooms: Number(document.getElementById("postRooms").value) || 0,
      area: Number(document.getElementById("postArea").value),
      city: "Toshkent",
      district: "Yangi e'lon",
      address: document.getElementById("postLocation").value.trim(),
      lat: 41.3111 + (Math.random() - 0.5) * 0.06,
      lng: 69.2797 + (Math.random() - 0.5) * 0.08,
      images,
      ownerName: document.getElementById("postOwnerName").value.trim(),
      ownerPhone: document.getElementById("postOwnerPhone").value.trim(),
      description: document.getElementById("postDescription").value.trim(),
      createdAt: Date.now()
    };

    const existingCustom = loadJSON(STORAGE_KEYS.CUSTOM_LISTINGS, []);
    existingCustom.unshift(newProperty);
    saveJSON(STORAGE_KEYS.CUSTOM_LISTINGS, existingCustom);

    state.properties.unshift(newProperty);
    updateCategoryCounts();
    applyFiltersAndSort(true);
    closeModal("postModal");
    e.target.reset();
    showToast("Yangi e'lon muvaffaqiyatli qo'shildi!", "fa-circle-check");
  });

  // Contact Owner Submit
  document.getElementById("contactOwnerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const msgRecord = {
      id: Date.now(),
      propertyId: state.activeContactProperty?.id,
      propertyTitle: state.activeContactProperty?.title,
      senderName: document.getElementById("senderNameInput").value.trim(),
      senderPhone: document.getElementById("senderPhoneInput").value.trim(),
      message: document.getElementById("senderMessageInput").value.trim(),
      sentAt: new Date().toISOString()
    };

    state.messages.unshift(msgRecord);
    saveJSON(STORAGE_KEYS.MESSAGES, state.messages);
    closeModal("contactModal");
    e.target.reset();
    showToast("Xabaringiz uy egasiga yuborildi!", "fa-paper-plane");
  });

  // ESC key closes modals & lightbox
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      ["lightboxModal", "propertyModal", "postModal", "favoritesModal", "authModal", "contactModal"].forEach(
        closeModal
      );
    }
  });
}

/* ================= INIT APP ================= */
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = loadJSON(STORAGE_KEYS.THEME, "light");
  applyTheme(savedTheme);

  state.properties = generateCatalog();
  updateFavoritesBadge();
  updateAuthUI();
  updateCategoryCounts();
  bindEvents();
  initMap();
  applyFiltersAndSort(true);
});