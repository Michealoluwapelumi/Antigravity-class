// Common Scripts for Micheal Oluwapelumi Realty

document.addEventListener("DOMContentLoaded", () => {
  setupNavbar();
  setupScrollAnimations();
  setupBackToTop();
  setupWhatsAppWidget();
});

// 1. Navbar Sticky Effect and Mobile Menu
function setupNavbar() {
  const header = document.getElementById("main-header");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  // Sticky header transition
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("glassmorphism", "shadow-md");
      header.classList.remove("bg-transparent");
      // If we need text color adjustment, standard classes will manage it
    } else {
      header.classList.remove("glassmorphism", "shadow-md");
      header.classList.add("bg-transparent");
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("hidden");
      if (isOpen) {
        mobileMenu.classList.add("hidden");
        menuIconOpen.classList.remove("hidden");
        menuIconClose.classList.add("hidden");
      } else {
        mobileMenu.classList.remove("hidden");
        menuIconOpen.classList.add("hidden");
        menuIconClose.classList.remove("hidden");
      }
    });

    // Close mobile menu on clicking any navigation link
    const mobileLinks = mobileMenu.querySelectorAll("a");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuIconOpen.classList.remove("hidden");
        menuIconClose.classList.add("hidden");
      });
    });
  }
}

// 2. Intersection Observer Scroll Animations
function setupScrollAnimations() {
  const elements = document.querySelectorAll(".reveal-on-scroll");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-active");
        // Optionally stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach(el => {
    observer.observe(el);
  });
}

// 3. Back To Top Button
function setupBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove("opacity-0", "pointer-events-none", "translate-y-5");
      backToTopBtn.classList.add("opacity-100", "pointer-events-auto", "translate-y-0");
    } else {
      backToTopBtn.classList.add("opacity-0", "pointer-events-none", "translate-y-5");
      backToTopBtn.classList.remove("opacity-100", "pointer-events-auto", "translate-y-0");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// 4. WhatsApp Floating Chat Widget
function setupWhatsAppWidget() {
  const widget = document.getElementById("whatsapp-widget");
  const bubble = document.getElementById("whatsapp-bubble");
  const closeBubble = document.getElementById("whatsapp-close");
  const formSubmit = document.getElementById("whatsapp-send-btn");

  if (!widget) return;

  // Show the bubble after 4 seconds
  setTimeout(() => {
    if (bubble && !localStorage.getItem("wa_bubble_closed")) {
      bubble.classList.remove("scale-0", "opacity-0");
      bubble.classList.add("scale-100", "opacity-100");
    }
  }, 4000);

  if (closeBubble && bubble) {
    closeBubble.addEventListener("click", (e) => {
      e.stopPropagation();
      bubble.classList.remove("scale-100", "opacity-100");
      bubble.classList.add("scale-0", "opacity-0");
      localStorage.setItem("wa_bubble_closed", "true");
    });
  }

  // Click on widget main icon triggers WhatsApp redirect or displays bubble
  widget.addEventListener("click", () => {
    if (bubble && bubble.classList.contains("scale-0")) {
      bubble.classList.remove("scale-0", "opacity-0");
      bubble.classList.add("scale-100", "opacity-100");
    }
  });
}

// Global function to trigger custom contact forms
function handleContactForm(event, formId) {
  event.preventDefault();
  const form = document.getElementById(formId);
  if (!form) return;

  // Display a premium custom success banner inside the form
  const originalHTML = form.innerHTML;
  form.innerHTML = `
    <div class="flex flex-col items-center justify-center py-8 text-center animate-fade-in">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-slate-900 mb-2">Message Sent Successfully!</h3>
      <p class="text-slate-600 text-sm max-w-sm">Thank you for contacting Micheal Oluwapelumi Realty. One of our property consultants will reach out to you shortly.</p>
    </div>
  `;
}
