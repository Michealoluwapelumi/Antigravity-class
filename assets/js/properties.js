// Properties Page Script - Micheal Oluwapelumi Realty
const ITEMS_PER_PAGE = 6;
let currentPage = 1;
let filteredProperties = [...propertiesData];

document.addEventListener("DOMContentLoaded", () => {
  initFiltersFromURL();
  setupFilterEventListeners();
  renderProperties();
});

// 1. Initialize filters from URL query parameters
function initFiltersFromURL() {
  const params = new URLSearchParams(window.location.search);
  
  const searchInput = document.getElementById("filter-search");
  const typeSelect = document.getElementById("filter-type");
  const categorySelect = document.getElementById("filter-category");
  const locationSelect = document.getElementById("filter-location");
  const priceSelect = document.getElementById("filter-price");
  const bedsSelect = document.getElementById("filter-beds");
  const bathsSelect = document.getElementById("filter-baths");

  if (params.has("search") && searchInput) searchInput.value = params.get("search");
  if (params.has("type") && typeSelect) typeSelect.value = params.get("type");
  if (params.has("category") && categorySelect) categorySelect.value = params.get("category");
  if (params.has("location") && locationSelect) locationSelect.value = params.get("location");
  if (params.has("price") && priceSelect) priceSelect.value = params.get("price");
  if (params.has("beds") && bedsSelect) bedsSelect.value = params.get("beds");
  if (params.has("baths") && bathsSelect) bathsSelect.value = params.get("baths");

  applyFilters(false); // Apply filters based on initial state without rewriting URL immediately
}

// 2. Set up event listeners for filter controls
function setupFilterEventListeners() {
  const controls = [
    "filter-search",
    "filter-type",
    "filter-category",
    "filter-location",
    "filter-price",
    "filter-beds",
    "filter-baths"
  ];

  controls.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      // Use 'input' event for search bar and 'change' for selectors
      const eventType = el.tagName === "INPUT" ? "input" : "change";
      el.addEventListener(eventType, () => {
        currentPage = 1; // Reset to page 1 on filter change
        applyFilters(true);
      });
    }
  });

  // Reset Filters Button
  const resetBtn = document.getElementById("reset-filters");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      controls.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          if (el.tagName === "INPUT") el.value = "";
          else el.value = "all";
        }
      });
      currentPage = 1;
      applyFilters(true);
    });
  }
}

// 3. Main filtering algorithm
function applyFilters(updateURL = true) {
  const searchVal = document.getElementById("filter-search")?.value.toLowerCase().trim() || "";
  const typeVal = document.getElementById("filter-type")?.value || "all";
  const categoryVal = document.getElementById("filter-category")?.value || "all";
  const locationVal = document.getElementById("filter-location")?.value || "all";
  const priceVal = document.getElementById("filter-price")?.value || "all";
  const bedsVal = document.getElementById("filter-beds")?.value || "all";
  const bathsVal = document.getElementById("filter-baths")?.value || "all";

  filteredProperties = propertiesData.filter(prop => {
    // 1. Text Search
    if (searchVal) {
      const matchText = (prop.title + " " + prop.location + " " + (prop.description || "")).toLowerCase();
      if (!matchText.includes(searchVal)) return false;
    }

    // 2. Property Type (Buy / Rent)
    if (typeVal !== "all" && prop.type !== typeVal) return false;

    // 3. Category
    if (categoryVal !== "all" && prop.category !== categoryVal) return false;

    // 4. Location
    if (locationVal !== "all") {
      const propLoc = prop.location.toLowerCase();
      if (!propLoc.includes(locationVal.toLowerCase())) return false;
    }

    // 5. Price Range
    if (priceVal !== "all") {
      const p = prop.price;
      if (priceVal === "under-100m" && p >= 100000000) return false;
      if (priceVal === "100m-500m" && (p < 100000000 || p > 500000000)) return false;
      if (priceVal === "500m-1b" && (p < 500000000 || p > 1000000000)) return false;
      if (priceVal === "over-1b" && p <= 1000000000) return false;
    }

    // 6. Bedrooms
    if (bedsVal !== "all") {
      if (prop.bedrooms === null) return false; // Land / Commercial properties with null beds
      if (bedsVal === "5+" && prop.bedrooms < 5) return false;
      if (bedsVal !== "5+" && prop.bedrooms !== parseInt(bedsVal)) return false;
    }

    // 7. Bathrooms
    if (bathsVal !== "all") {
      if (prop.bathrooms === null) return false;
      if (bathsVal === "5+" && prop.bathrooms < 5) return false;
      if (bathsVal !== "5+" && prop.bathrooms !== parseInt(bathsVal)) return false;
    }

    return true;
  });

  // Update URL parameters for shareable search states
  if (updateURL) {
    const url = new URL(window.location);
    const params = {
      search: searchVal,
      type: typeVal,
      category: categoryVal,
      location: locationVal,
      price: priceVal,
      beds: bedsVal,
      baths: bathsVal
    };

    Object.keys(params).forEach(key => {
      if (params[key] && params[key] !== "all") {
        url.searchParams.set(key, params[key]);
      } else {
        url.searchParams.delete(key);
      }
    });

    window.history.replaceState({}, "", url);
  }

  renderProperties();
}

// 4. Render layout logic
function renderProperties() {
  const grid = document.getElementById("properties-grid");
  const countSpan = document.getElementById("properties-count");
  const paginationDiv = document.getElementById("properties-pagination");

  if (!grid) return;

  // Set Count Header
  if (countSpan) {
    countSpan.textContent = `${filteredProperties.length} ${filteredProperties.length === 1 ? "Property" : "Properties"} Found`;
  }

  // Clear Grid
  grid.innerHTML = "";

  if (filteredProperties.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <h3 class="text-xl font-semibold text-slate-800 mb-1">No Properties Found</h3>
        <p class="text-slate-500">We couldn't find any listings matching your active filters. Try resetting the filters or broadening your search.</p>
        <button id="no-results-reset" class="mt-4 px-6 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors">Reset All Filters</button>
      </div>
    `;
    
    document.getElementById("no-results-reset")?.addEventListener("click", () => {
      document.getElementById("reset-filters")?.click();
    });

    if (paginationDiv) paginationDiv.innerHTML = "";
    return;
  }

  // Paginate List
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const pageItems = filteredProperties.slice(startIndex, endIndex);

  // Render Card elements
  pageItems.forEach(prop => {
    grid.appendChild(createPropertyCard(prop));
  });

  // Render pagination controls
  renderPagination(paginationDiv);
}

// 5. Create DOM element for a property card
function createPropertyCard(prop) {
  const col = document.createElement("div");
  col.className = "bg-white rounded-2xl overflow-hidden border border-slate-100 premium-shadow flex flex-col reveal-on-scroll reveal-active";
  
  // Format specific fields
  const formattedPrice = formatPrice(prop.price);
  const typeBadge = prop.type === "rent" ? "For Rent" : "For Sale";
  const mainImage = prop.images[0] || "assets/images/villa.png";

  // Build specifications section
  let specsHTML = "";
  if (prop.bedrooms !== null || prop.bathrooms !== null || prop.area !== null) {
    specsHTML = `
      <div class="flex items-center justify-between text-slate-500 text-xs border-t border-slate-100 pt-4 mt-auto">
        ${prop.bedrooms !== null ? `
          <div class="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>${prop.bedrooms} Beds</span>
          </div>
        ` : ""}
        ${prop.bathrooms !== null ? `
          <div class="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
            </svg>
            <span>${prop.bathrooms} Baths</span>
          </div>
        ` : ""}
        ${prop.area !== null ? `
          <div class="flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
            </svg>
            <span>${prop.area} sqm</span>
          </div>
        ` : ""}
      </div>
    `;
  }

  col.innerHTML = `
    <div class="relative overflow-hidden aspect-[4/3] group">
      <img src="${mainImage}" alt="${prop.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
      
      <!-- Badges -->
      <div class="absolute top-4 left-4 flex flex-col gap-2 z-10">
        <span class="px-3 py-1 bg-slate-900/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm shadow-sm">${prop.category}</span>
        ${prop.featured ? `
          <span class="px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-full shadow-sm flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Featured
          </span>
        ` : ""}
      </div>
      
      <!-- Type (Sale/Rent) Badge -->
      <span class="absolute top-4 right-4 px-3 py-1 bg-blue-800 text-white text-xs font-semibold rounded-full shadow-sm">${typeBadge}</span>
    </div>

    <div class="p-6 flex-grow flex flex-col">
      <div class="text-blue-800 font-bold text-xl mb-1.5">${formattedPrice}</div>
      <h3 class="text-slate-900 font-semibold text-lg hover:text-blue-800 transition-colors mb-2 line-clamp-1">
        <a href="property-details.html?id=${prop.id}">${prop.title}</a>
      </h3>
      
      <p class="flex items-center gap-1 text-slate-500 text-sm mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>${prop.location}</span>
      </p>

      ${specsHTML}
      
      <a href="property-details.html?id=${prop.id}" class="mt-5 w-full text-center py-2.5 bg-slate-50 text-slate-800 hover:bg-blue-800 hover:text-white font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5">
        <span>View Details</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </div>
  `;

  return col;
}

// 6. Pagination UI Builder
function renderPagination(container) {
  if (!container) return;
  container.innerHTML = "";

  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  if (totalPages <= 1) return;

  const flex = document.createElement("div");
  flex.className = "flex items-center justify-center gap-2";

  // Previous Page Button
  const prevBtn = document.createElement("button");
  prevBtn.className = `p-2.5 border rounded-xl transition-all flex items-center justify-center ${currentPage === 1 ? "text-slate-300 border-slate-100 cursor-not-allowed" : "text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50"}`;
  prevBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
    </svg>
  `;
  if (currentPage > 1) {
    prevBtn.addEventListener("click", () => {
      currentPage--;
      window.scrollTo({ top: 400, behavior: "smooth" });
      renderProperties();
    });
  }
  flex.appendChild(prevBtn);

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement("button");
    const isActive = i === currentPage;
    pageBtn.className = `w-11 h-11 font-semibold rounded-xl border transition-all ${isActive ? "bg-blue-800 border-blue-800 text-white shadow-sm" : "text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50"}`;
    pageBtn.textContent = i;
    pageBtn.addEventListener("click", () => {
      currentPage = i;
      window.scrollTo({ top: 400, behavior: "smooth" });
      renderProperties();
    });
    flex.appendChild(pageBtn);
  }

  // Next Page Button
  const nextBtn = document.createElement("button");
  nextBtn.className = `p-2.5 border rounded-xl transition-all flex items-center justify-center ${currentPage === totalPages ? "text-slate-300 border-slate-100 cursor-not-allowed" : "text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50"}`;
  nextBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
    </svg>
  `;
  if (currentPage < totalPages) {
    nextBtn.addEventListener("click", () => {
      currentPage++;
      window.scrollTo({ top: 400, behavior: "smooth" });
      renderProperties();
    });
  }
  flex.appendChild(nextBtn);

  container.appendChild(flex);
}
