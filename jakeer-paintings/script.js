// WhatsApp destination number (with India country code 91)
const WHATSAPP_NUMBER = "918179516340";

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Portfolio Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");
const portfolioGrid = document.getElementById("portfolioGrid");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((item) => {
      const isSelected = item === btn;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-selected", String(isSelected));
    });
    if (portfolioGrid) {
      portfolioGrid.dataset.activeFilter = filter;
    }

    workCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// Portfolio Lightbox Preview
const lightbox = document.getElementById("lightbox");
const lightboxBackdrop = document.getElementById("lightboxBackdrop");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxTag = document.getElementById("lightboxTag");
const lightboxWhatsapp = document.getElementById("lightboxWhatsapp");
let lastFocusedCard = null;

function openLightbox(card) {
  if (!lightbox) return;
  lastFocusedCard = card;
  const img = card.querySelector("img");
  const title = card.dataset.title || "JS Jakeer Paintings Project";
  const tag = card.dataset.tag || "Completed Work";

  if (img && lightboxImg) {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }
  if (lightboxTitle) lightboxTitle.textContent = title;
  if (lightboxTag) lightboxTag.textContent = tag;
  if (lightboxWhatsapp) {
    const msg = `Hello JS Jakeer Paintings, I liked "${title}" (${tag}) from your gallery. Please share details and a Free Site Visit & Quotation.`;
    lightboxWhatsapp.href = buildWhatsAppUrl(msg);
  }

  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lightboxImg) {
    lightboxImg.removeAttribute("src");
  }
  if (lastFocusedCard) {
    lastFocusedCard.focus();
    lastFocusedCard = null;
  }
}

workCards.forEach((card) => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  if (card.dataset.title) {
    card.setAttribute("aria-label", `Preview ${card.dataset.title}`);
  }
  card.addEventListener("click", () => openLightbox(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(card);
    }
  });
});

if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});

// Interactive Wall Colour Swatch Preview
const wallPreview = document.getElementById("wallPreview");
const activeShadeName = document.getElementById("activeShadeName");
const activeShadeCode = document.getElementById("activeShadeCode");
const ctaShadeName = document.getElementById("ctaShadeName");
const shadeWhatsappBtn = document.getElementById("shadeWhatsappBtn");
const swatchButtons = document.querySelectorAll(".swatch-btn");

swatchButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const wall = btn.dataset.wall;
    const accent = btn.dataset.accent;
    const name = btn.dataset.name;

    swatchButtons.forEach((item) => {
      const isSelected = item === btn;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    if (wallPreview) {
      wallPreview.style.setProperty("--wall-color", wall);
      wallPreview.style.setProperty("--accent-color", accent);
    }
    if (activeShadeName) activeShadeName.textContent = name;
    if (activeShadeCode) activeShadeCode.textContent = wall;
    if (ctaShadeName) ctaShadeName.textContent = name;

    if (shadeWhatsappBtn) {
      const msg = `Hello JS Jakeer Paintings, I liked the "${name}" (${wall}) shade preview on your website. I would like colour consultation and a Free Site Visit & Quotation.`;
      shadeWhatsappBtn.href = buildWhatsAppUrl(msg);
    }
  });
});

// Service Card "Get Quote" Buttons -> Pre-select service and scroll to form
const serviceButtons = document.querySelectorAll(".service-card__btn");
const serviceSelect = document.getElementById("serviceType");
const quoteSection = document.getElementById("quote");
const customerNameInput = document.getElementById("customerName");

serviceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosenService = btn.dataset.service;
    if (serviceSelect && chosenService) {
      serviceSelect.value = chosenService;
    }
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      if (customerNameInput) customerNameInput.focus();
    }, 450);
  });
});

// Quote Form -> Opens WhatsApp Directly with Pre-filled Details
const quoteForm = document.getElementById("quoteForm");
const quoteFallback = document.getElementById("quoteFallback");
const directWhatsappLink = document.getElementById("directWhatsappLink");
const copyQuoteBtn = document.getElementById("copyQuoteBtn");

let lastFormattedMessage = "";

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const location = document.getElementById("customerLocation").value.trim();
    const size = document.getElementById("propertySize").value.trim();
    const service = document.getElementById("serviceType").value;
    const brand = document.getElementById("preferredBrand").value;
    const notes = document.getElementById("notes").value.trim();

    if (!name) {
      document.getElementById("customerName").focus();
      return;
    }
    if (!location) {
      document.getElementById("customerLocation").focus();
      return;
    }

    const lines = [
      "Hello JS Jakeer Paintings,",
      "I would like to request a *Free Site Visit & Quotation*.",
      "",
      `*Name:* ${name}`,
      phone ? `*Phone:* ${phone}` : null,
      `*Location:* ${location}`,
      size ? `*Property Size:* ${size}` : null,
      `*Service Needed:* ${service}`,
      `*Preferred Brand:* ${brand}`,
      notes ? `*Notes:* ${notes}` : null,
    ].filter(Boolean);

    lastFormattedMessage = lines.join("\n");
    const whatsappUrl = buildWhatsAppUrl(lastFormattedMessage);

    if (directWhatsappLink) {
      directWhatsappLink.href = whatsappUrl;
    }
    if (quoteFallback) {
      quoteFallback.hidden = false;
    }

    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup && quoteFallback) {
      quoteFallback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

if (copyQuoteBtn) {
  copyQuoteBtn.addEventListener("click", async () => {
    if (!lastFormattedMessage) return;
    const original = copyQuoteBtn.textContent;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(lastFormattedMessage);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      copyQuoteBtn.textContent = "Copied!";
      setTimeout(() => {
        copyQuoteBtn.textContent = original;
      }, 2000);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = lastFormattedMessage;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(helper);
      copyQuoteBtn.textContent = copied ? "Copied!" : "Copy failed — use Open WhatsApp";
      setTimeout(() => {
        copyQuoteBtn.textContent = original;
      }, 2000);
    }
  });
}
