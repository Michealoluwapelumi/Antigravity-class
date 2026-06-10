// Property Details Page Script - Micheal Oluwapelumi Realty

let currentProperty = null;
let activeImageIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  loadPropertyDetails();
});

// 1. Load details from propertiesData based on URL ID
function loadPropertyDetails() {
  const params = new URLSearchParams(window.location.search);
  const propId = parseInt(params.get("id"));

  if (!propId) {
    showErrorAndRedirect("No property identifier specified.");
    return;
  }

  currentProperty = propertiesData.find(p => p.id === propId);

  if (!currentProperty) {
    showErrorAndRedirect("The requested property does not exist in our listings.");
    return;
  }

  // Populate metadata SEO & page Title
  document.title = `${currentProperty.title} | Micheal Oluwapelumi Realty`;
  
  // Set breadcrumbs & titles
  document.getElementById("detail-title").textContent = currentProperty.title;
  document.getElementById("detail-breadcrumb-title").textContent = currentProperty.title;
  document.getElementById("detail-location").textContent = currentProperty.location;
  document.getElementById("detail-price").textContent = formatPrice(currentProperty.price);
  document.getElementById("detail-type-badge").textContent = currentProperty.type === "rent" ? "For Rent" : "For Sale";
  document.getElementById("detail-category-badge").textContent = currentProperty.category;
  document.getElementById("detail-description").textContent = currentProperty.description;

  // Build specifications grid
  buildSpecsGrid();

  // Load image gallery
  setupGallery();

  // Populate amenities checklist
  buildAmenitiesList();

  // Populate agent info & forms
  setupAgentSection();

  // Populate similar properties list
  renderSimilarProperties();
}

// 2. Show error block if property is missing
function showErrorAndRedirect(message) {
  const container = document.getElementById("details-container");
  if (!container) return;

  container.innerHTML = `
    <div class="max-w-xl mx-auto py-24 text-center px-4">
      <div class="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 class="text-2xl font-bold text-slate-800 mb-2">Listing Not Found</h2>
      <p class="text-slate-600 mb-8">${message}</p>
      <a href="properties.html" class="inline-block px-8 py-3 bg-blue-800 text-white font-medium rounded-xl hover:bg-slate-900 transition-all duration-300">
        Back to Properties Search
      </a>
    </div>
  `;
}

// 3. Build property details specifications list
function buildSpecsGrid() {
  const grid = document.getElementById("detail-specs-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const specs = [];
  if (currentProperty.bedrooms !== null) {
    specs.push({ label: "Bedrooms", value: currentProperty.bedrooms, icon: `
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    `});
  }
  if (currentProperty.bathrooms !== null) {
    specs.push({ label: "Bathrooms", value: currentProperty.bathrooms, icon: `
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
      </svg>
    `});
  }
  if (currentProperty.area !== null) {
    specs.push({ label: "Property Area", value: `${currentProperty.area} sqm`, icon: `
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
      </svg>
    `});
  }
  specs.push({ label: "Property Type", value: currentProperty.category, icon: `
    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  `});

  specs.forEach(item => {
    const div = document.createElement("div");
    div.className = "flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100";
    div.innerHTML = `
      <div class="p-3 bg-white text-blue-800 rounded-xl shadow-sm border border-slate-100/50">
        ${item.icon}
      </div>
      <div>
        <div class="text-xs text-slate-400 font-medium">${item.label}</div>
        <div class="text-slate-800 font-semibold text-base">${item.value}</div>
      </div>
    `;
    grid.appendChild(div);
  });
}

// 4. Setup Image gallery swap mechanics
function setupGallery() {
  const mainImg = document.getElementById("gallery-main");
  const thumbsContainer = document.getElementById("gallery-thumbs");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");

  if (!mainImg || !currentProperty.images || currentProperty.images.length === 0) return;

  // Initialize main image
  mainImg.src = currentProperty.images[0];
  mainImg.alt = currentProperty.images[0];

  // Draw thumbnails
  if (thumbsContainer) {
    thumbsContainer.innerHTML = "";
    currentProperty.images.forEach((imgSrc, index) => {
      const btn = document.createElement("button");
      btn.className = `relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${index === 0 ? "border-blue-800 scale-[0.98] ring-2 ring-blue-100" : "border-transparent opacity-75 hover:opacity-100"}`;
      btn.innerHTML = `<img src="${imgSrc}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover">`;
      btn.addEventListener("click", () => {
        setGalleryImage(index);
      });
      thumbsContainer.appendChild(btn);
    });
  }

  // Next / Prev listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      let index = activeImageIndex - 1;
      if (index < 0) index = currentProperty.images.length - 1;
      setGalleryImage(index);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      let index = activeImageIndex + 1;
      if (index >= currentProperty.images.length) index = 0;
      setGalleryImage(index);
    });
  }
}

function setGalleryImage(index) {
  const mainImg = document.getElementById("gallery-main");
  const thumbsContainer = document.getElementById("gallery-thumbs");
  if (!mainImg || !currentProperty.images[index]) return;

  activeImageIndex = index;

  // Fade out, swap source, fade back in
  mainImg.style.opacity = 0;
  setTimeout(() => {
    mainImg.src = currentProperty.images[index];
    mainImg.style.opacity = 1;
  }, 150);

  // Update thumbnail boundary highlights
  if (thumbsContainer) {
    const thumbs = thumbsContainer.querySelectorAll("button");
    thumbs.forEach((btn, idx) => {
      if (idx === index) {
        btn.className = "relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-blue-800 scale-[0.98] ring-2 ring-blue-100 transition-all";
      } else {
        btn.className = "relative aspect-[4/3] rounded-xl overflow-hidden border-2 border-transparent opacity-75 hover:opacity-100 transition-all";
      }
    });
  }
}

// 5. Populate Amenities Grid
function buildAmenitiesList() {
  const container = document.getElementById("detail-amenities-grid");
  if (!container) return;
  container.innerHTML = "";

  if (!currentProperty.amenities || currentProperty.amenities.length === 0) {
    container.innerHTML = `<p class="text-slate-500 col-span-full">Standard premium building utilities included.</p>`;
    return;
  }

  currentProperty.amenities.forEach(amenity => {
    const div = document.createElement("div");
    div.className = "flex items-center gap-3 text-slate-700 font-medium";
    div.innerHTML = `
      <div class="flex-shrink-0 w-6 h-6 bg-blue-50 text-blue-800 rounded-full flex items-center justify-center shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <span>${amenity}</span>
    `;
    container.appendChild(div);
  });
}

// 6. Setup Agent Cards & WhatsApp Prefills
function setupAgentSection() {
  const nameEl = document.getElementById("agent-name");
  const phoneEl = document.getElementById("agent-phone");
  const emailEl = document.getElementById("agent-email");
  const avatarEl = document.getElementById("agent-avatar");
  const waContactBtn = document.getElementById("agent-wa-btn");
  const formMessageInput = document.getElementById("agent-form-message");

  const agent = currentProperty.agent || {
    name: "Micheal Oluwapelumi",
    phone: "09068205995",
    email: "adekunlemicheal544@gmail.com",
    avatar: "assets/images/avatar.png"
  };

  if (nameEl) nameEl.textContent = agent.name;
  if (phoneEl) {
    phoneEl.textContent = agent.phone;
    phoneEl.href = `tel:${agent.phone}`;
  }
  if (emailEl) {
    emailEl.textContent = agent.email;
    emailEl.href = `mailto:${agent.email}`;
  }
  if (avatarEl) {
    avatarEl.src = agent.avatar;
    avatarEl.alt = agent.name;
  }

  // Pre-fill agent email form message
  if (formMessageInput) {
    formMessageInput.value = `Hello ${agent.name}, I am highly interested in "${currentProperty.title}" located in ${currentProperty.location}. Please contact me to schedule a viewing or provide further information.`;
  }

  // Set WhatsApp redirect action link
  if (waContactBtn) {
    const waText = encodeURIComponent(`Hello Micheal Oluwapelumi Realty, I am interested in your property listing: "${currentProperty.title}" in ${currentProperty.location}. Let me know when you are available for a chat.`);
    waContactBtn.href = `https://wa.me/2349068205995?text=${waText}`;
  }
}

// 7. Render dynamic similar properties (up to 3 items)
function renderSimilarProperties() {
  const container = document.getElementById("similar-properties-grid");
  if (!container) return;
  container.innerHTML = "";

  // Filter similar items (same category, or location area, excluding the current property itself)
  let list = propertiesData.filter(p => p.id !== currentProperty.id);
  
  // Sort by category match first, then location match
  list.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    
    if (a.category === currentProperty.category) scoreA += 2;
    if (b.category === currentProperty.category) scoreB += 2;
    
    // Check overlapping location words
    const locWord = currentProperty.location.split(",")[0].trim().toLowerCase();
    if (a.location.toLowerCase().includes(locWord)) scoreA += 1;
    if (b.location.toLowerCase().includes(locWord)) scoreB += 1;
    
    return scoreB - scoreA;
  });

  const similarListings = list.slice(0, 3);

  if (similarListings.length === 0) {
    const section = document.getElementById("similar-properties-section");
    if (section) section.classList.add("hidden");
    return;
  }

  similarListings.forEach(prop => {
    const formattedPrice = formatPrice(prop.price);
    const mainImg = prop.images[0] || "assets/images/villa.png";

    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl overflow-hidden border border-slate-100 premium-shadow flex flex-col";
    
    card.innerHTML = `
      <div class="relative overflow-hidden aspect-[4/3]">
        <img src="${mainImg}" alt="${prop.title}" class="w-full h-full object-cover">
        <span class="absolute top-4 left-4 px-3 py-1 bg-slate-900/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm shadow-sm">${prop.category}</span>
        <span class="absolute top-4 right-4 px-3 py-1 bg-blue-800 text-white text-xs font-semibold rounded-full shadow-sm">${prop.type === "rent" ? "For Rent" : "For Sale"}</span>
      </div>
      <div class="p-5 flex-grow flex flex-col">
        <div class="text-blue-800 font-bold text-lg mb-1">${formattedPrice}</div>
        <h4 class="text-slate-900 font-semibold text-base hover:text-blue-800 transition-colors line-clamp-1 mb-2">
          <a href="property-details.html?id=${prop.id}">${prop.title}</a>
        </h4>
        <p class="flex items-center gap-1 text-slate-500 text-xs mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          <span>${prop.location}</span>
        </p>
        <a href="property-details.html?id=${prop.id}" class="mt-auto w-full text-center py-2 bg-slate-50 hover:bg-blue-800 hover:text-white text-slate-800 font-medium rounded-xl text-sm transition-all duration-300">
          View Property
        </a>
      </div>
    `;
    container.appendChild(card);
  });
}
