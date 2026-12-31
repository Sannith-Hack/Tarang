/* ==========================================================================
   TARANG — Static Single-Product Funnel Controller
   Verified Product: Tarang Basic Reception Table (1 ft / 30 cm · ₹15,000)
   ========================================================================== */
const TARANG_CONFIG = {
  productName: "Tarang Basic Reception Table",
  unitFullPrice: 15000,
  unitAdvancePrice: 7500,
  scaleLabel: "1 foot / 30 cm",
  whatsappNumber: "918121514692", // +91 81215 14692 (Sreevia AI Technologies Pvt. Ltd.)
  selectedFinish: "Walnut Dark",
  customFinishNote: "",
  selectedSurface: "Reception Desk (150×60 cm)",
  selectedHalo: "Soft White",
  paymentMode: "split", // "split" (50% advance) | "full" (100% full payment)
  qty: 1,
};

const formatINR = (num) => `₹${Number(num).toLocaleString("en-IN")}`;

/* ---------- Affiliate Referral Detection (?ref= / ?aff=) ---------- */
const params = new URLSearchParams(window.location.search);
const refCode = params.get("ref") || params.get("aff") || "";
if (refCode) sessionStorage.setItem("tarang_ref", refCode);
const activeRef = refCode || sessionStorage.getItem("tarang_ref") || "";

function getTotals() {
  const fullTotal = TARANG_CONFIG.unitFullPrice * TARANG_CONFIG.qty;
  const advanceTotal = TARANG_CONFIG.unitAdvancePrice * TARANG_CONFIG.qty;
  const dueToday = TARANG_CONFIG.paymentMode === "split" ? advanceTotal : fullTotal;
  const balanceLater = TARANG_CONFIG.paymentMode === "split" ? fullTotal - advanceTotal : 0;
  return { fullTotal, advanceTotal, dueToday, balanceLater };
}

function buildInquiryMessage(context = "general") {
  const { fullTotal, dueToday, balanceLater } = getTotals();
  const finishLine =
    TARANG_CONFIG.selectedFinish === "Custom" && TARANG_CONFIG.customFinishNote
      ? `Custom (${TARANG_CONFIG.customFinishNote})`
      : TARANG_CONFIG.selectedFinish;

  const lines =
    context === "order"
      ? [
          "Hello Tarang Atelier Team,",
          "",
          "I would like to confirm my order inquiry:",
          "",
          `• Product: ${TARANG_CONFIG.productName}`,
          `• Scale: ${TARANG_CONFIG.scaleLabel}`,
          `• Wood Finish: ${finishLine}`,
          `• Quantity: ${TARANG_CONFIG.qty}`,
          `• Payment Mode: ${TARANG_CONFIG.paymentMode === "split" ? "50% Advance Split Reservation" : "Pay In Full (100%)"}`,
          `• Payable Today: ${formatINR(dueToday)}`,
          balanceLater > 0 ? `• Balance Prior to Dispatch: ${formatINR(balanceLater)}` : "",
          `• Order Total (All Taxes Included): ${formatINR(fullTotal)}`,
          `• Planned Surface: ${TARANG_CONFIG.selectedSurface}`,
          `• Source / Referral: ${activeRef || "Direct / Ad Traffic"}`,
          "",
          "Please share the Razorpay payment link and dispatch timeline from Hyderabad.",
          "",
          "Thank you!",
        ]
      : [
          "Hello Tarang Atelier Team,",
          "",
          `I'm interested in the ${TARANG_CONFIG.productName} (${TARANG_CONFIG.scaleLabel}, ${finishLine}, Qty: ${TARANG_CONFIG.qty}).`,
          `Total: ${formatINR(fullTotal)} (All Taxes Included) · 50% Advance Option: ${formatINR(TARANG_CONFIG.unitAdvancePrice * TARANG_CONFIG.qty)}`,
          activeRef ? `Referral Code: ${activeRef}` : "",
          "",
          "Could you help with a quick question before I reserve?",
        ];

  return lines.filter((line, idx, arr) => line !== null && !(line === "" && arr[idx - 1] === "")).join("\n");
}

function buildWhatsAppUrl(context = "general") {
  return `https://wa.me/${TARANG_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildInquiryMessage(context)
  )}`;
}

/* ---------- Initialize UI State & Listeners ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const refPill = document.getElementById("refPill");
  if (refPill && activeRef) {
    refPill.textContent = `Partner referral detected: ${activeRef} (preserved for checkout & WhatsApp)`;
    refPill.classList.add("is-visible");
  }

  const waFloat = document.getElementById("waFloat");
  const waBuyBtn = document.getElementById("waBuyBtn");
  const modalWaBtn = document.getElementById("modalWaBtn");
  const copyInquiryBtn = document.getElementById("copyInquiryBtn");

  const displayTotalPrice = document.getElementById("displayTotalPrice");
  const qtyValue = document.getElementById("qtyValue");
  const qtySummary = document.getElementById("qtySummary");
  const reserveBtn = document.getElementById("reserveBtn");
  const payFullBtn = document.getElementById("payFullBtn");
  const stickySub = document.getElementById("stickySub");
  const splitAdvanceLabel = document.getElementById("splitAdvanceLabel");

  const refreshWaLinks = () => {
    const generalUrl = buildWhatsAppUrl("general");
    const orderUrl = buildWhatsAppUrl("order");
    if (waFloat) waFloat.href = generalUrl;
    if (waBuyBtn) waBuyBtn.href = generalUrl;
    if (modalWaBtn) modalWaBtn.href = orderUrl;
  };

  const refreshPricing = () => {
    const { fullTotal, advanceTotal } = getTotals();
    if (qtyValue) qtyValue.textContent = String(TARANG_CONFIG.qty);
    if (displayTotalPrice) displayTotalPrice.textContent = formatINR(fullTotal);
    if (splitAdvanceLabel) splitAdvanceLabel.textContent = formatINR(advanceTotal);
    if (reserveBtn) reserveBtn.textContent = `Reserve with 50% Advance · ${formatINR(advanceTotal)}`;
    if (payFullBtn) payFullBtn.textContent = `Pay In Full • ${formatINR(fullTotal)}`;
    if (qtySummary) {
      const unitLabel = TARANG_CONFIG.qty === 1 ? "unit" : "units";
      qtySummary.textContent = `${TARANG_CONFIG.qty} ${unitLabel} · ${formatINR(advanceTotal)} advance / ${formatINR(fullTotal)} total`;
    }
    if (stickySub) {
      stickySub.textContent = `${formatINR(fullTotal)} · ${formatINR(advanceTotal)} Advance`;
    }
    refreshWaLinks();
  };
  refreshPricing();

  // Header shadow + Mobile Sticky Buy Bar
  const header = document.getElementById("siteHeader");
  const stickyBar = document.getElementById("mobileStickyBar");
  const hero = document.getElementById("hero");
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 24);
    if (stickyBar && hero) {
      stickyBar.classList.toggle("is-visible", y > hero.offsetHeight * 0.68);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Gallery Thumbnails
  const mainImg = document.getElementById("buyMainImg");
  document.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      if (mainImg && btn.dataset.src) {
        mainImg.src = btn.dataset.src;
        mainImg.alt = btn.dataset.alt || TARANG_CONFIG.productName;
      }
    });
  });

  // Wood Finish Selector (Walnut Dark | Custom)
  const finishLabel = document.getElementById("finishLabel");
  const customInput = document.getElementById("customFinishInput");
  document.querySelectorAll("[data-finish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-finish]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      TARANG_CONFIG.selectedFinish = btn.dataset.finish;
      if (finishLabel) finishLabel.textContent = btn.dataset.finish;
      if (customInput) {
        customInput.style.display = btn.dataset.finish === "Custom" ? "block" : "none";
      }
      refreshWaLinks();
    });
  });
  customInput?.addEventListener("input", () => {
    TARANG_CONFIG.customFinishNote = customInput.value.trim();
    refreshWaLinks();
  });

  // Quantity Stepper
  document.getElementById("qtyMinus")?.addEventListener("click", () => {
    if (TARANG_CONFIG.qty > 1) {
      TARANG_CONFIG.qty -= 1;
      refreshPricing();
    }
  });
  document.getElementById("qtyPlus")?.addEventListener("click", () => {
    if (TARANG_CONFIG.qty < 10) {
      TARANG_CONFIG.qty += 1;
      refreshPricing();
    }
  });

  // Checkout Preview Modal (50% Split or Full Pay)
  const modal = document.getElementById("checkoutModal");
  const openModal = (mode) => {
    TARANG_CONFIG.paymentMode = mode;
    const { dueToday, balanceLater } = getTotals();

    document.getElementById("mFinish").textContent = TARANG_CONFIG.selectedFinish;
    const customRow = document.getElementById("mCustomRow");
    if (customRow) {
      const showCustom = TARANG_CONFIG.selectedFinish === "Custom" && TARANG_CONFIG.customFinishNote;
      customRow.style.display = showCustom ? "flex" : "none";
      if (showCustom) document.getElementById("mCustomNote").textContent = TARANG_CONFIG.customFinishNote;
    }
    document.getElementById("mQty").textContent = String(TARANG_CONFIG.qty);
    document.getElementById("mMode").textContent = mode === "split" ? "50% Advance Split" : "Pay In Full (100%)";
    document.getElementById("mDueNow").textContent = formatINR(dueToday);
    const balRow = document.getElementById("mBalanceRow");
    if (balRow) {
      balRow.style.display = mode === "split" ? "flex" : "none";
      document.getElementById("mBalance").textContent = formatINR(balanceLater);
    }
    document.getElementById("mRef").textContent = activeRef || "Direct / Ad Traffic";

    refreshWaLinks();
    modal?.classList.add("is-open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    modal?.classList.remove("is-open");
    modal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  reserveBtn?.addEventListener("click", () => openModal("split"));
  payFullBtn?.addEventListener("click", () => openModal("full"));
  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Copy Inquiry Message Fallback
  copyInquiryBtn?.addEventListener("click", async () => {
    const text = buildInquiryMessage("order");
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyInquiryBtn.textContent;
      copyInquiryBtn.textContent = "Copied! Paste in WhatsApp";
      setTimeout(() => { copyInquiryBtn.textContent = prev; }, 2200);
    } catch {
      window.prompt("Copy your inquiry message:", text);
    }
  });

  // Soft White Halo Light Switcher (Official single-color white halo)
  const kineticBand = document.getElementById("motion");
  const haloThemes = {
    soft: {
      ring: "radial-gradient(circle, rgba(255,252,245,0.58) 0%, rgba(237,229,217,0.12) 72%, rgba(255,252,246,0.82) 100%)",
      shadow: "rgba(255, 252, 244, 0.34)",
      halo: "rgba(255, 250, 240, 0.14)",
      label: "Soft White",
    },
    bright: {
      ring: "radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(248,244,238,0.28) 72%, rgba(255,255,255,0.98) 100%)",
      shadow: "rgba(255, 255, 255, 0.56)",
      halo: "rgba(255, 253, 248, 0.24)",
      label: "Bright White",
    },
    off: {
      ring: "linear-gradient(145deg, #4b3830, #2a1e1a)",
      shadow: "rgba(0, 0, 0, 0.0)",
      halo: "rgba(0, 0, 0, 0.0)",
      label: "Halo Off",
    },
  };
  document.querySelectorAll("[data-halo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-halo]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const theme = haloThemes[btn.dataset.halo];
      if (kineticBand && theme) {
        kineticBand.style.setProperty("--led-ring", theme.ring);
        kineticBand.style.setProperty("--led-shadow", theme.shadow);
        kineticBand.style.setProperty("--led-halo", theme.halo);
        TARANG_CONFIG.selectedHalo = theme.label;
      }
    });
  });

  // Day / Night Ambience Toggle
  const ambToggle = document.getElementById("ambienceToggle");
  const ambIcon = document.getElementById("ambienceIcon");
  const ambText = document.getElementById("ambienceText");
  ambToggle?.addEventListener("click", () => {
    const isDay = kineticBand?.classList.toggle("is-day");
    ambToggle.setAttribute("aria-pressed", String(!isDay));
    if (ambIcon) ambIcon.textContent = isDay ? "☀️" : "🌙";
    if (ambText) ambText.textContent = isDay ? "Daylight" : "Evening";
  });

  // 30 cm (1 Foot) Tabletop Footprint Visualizer
  const deskStage = document.getElementById("deskStage");
  const fpNote = document.getElementById("fpNote");
  const surfaceInfo = {
    reception: {
      label: "Reception Desk (150×60 cm)",
      note: 'Proportional footprint on a <strong>150 × 60 cm reception desk</strong>: occupies just 20% of width—ample room for visitor register & monitor.',
    },
    desktop: {
      label: "Executive Desk (120×60 cm)",
      note: 'Proportional footprint on a <strong>120 × 60 cm executive desk</strong>: sits neatly beside a 15" laptop for desktop focus.',
    },
    console: {
      label: "Entry Console (90×40 cm)",
      note: 'Proportional footprint on a <strong>90 × 40 cm entry console</strong>: compact 30 cm drum centerpiece with comfortable margin.',
    },
  };
  document.querySelectorAll("[data-surface]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-surface]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const key = btn.dataset.surface;
      if (deskStage) deskStage.dataset.surface = key;
      if (surfaceInfo[key]) {
        TARANG_CONFIG.selectedSurface = surfaceInfo[key].label;
        if (fpNote) fpNote.innerHTML = surfaceInfo[key].note;
        refreshWaLinks();
      }
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    q?.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("is-open");
        const oa = other.querySelector(".faq-a");
        if (oa) oa.style.maxHeight = null;
      });
      if (!isOpen && a) {
        item.classList.add("is-open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  // Footer Policy Drawer Modals
  const policyModal = document.getElementById("policyModal");
  const policyTitle = document.getElementById("policyTitle");
  const policyBody = document.getElementById("policyBody");
  const policyData = {
    privacy: {
      title: "Privacy Policy",
      body: `<p>Operated by <strong>Sreevia AI Technologies Private Limited</strong>. Customer contact and order details are used solely to fulfill your Tarang order, shipping updates, and warranty support.</p><p>In this preview, uploaded images for the <strong>Photo-to-Sand tester stay 100% inside your browser</strong> and are never uploaded or stored.</p>`,
    },
    terms: {
      title: "Terms & Conditions",
      body: `<p>Prices listed are <strong>all taxes included (₹15,000 full price)</strong>. For 50% split reservations, <strong>₹7,500</strong> reserves your place in the Hyderabad atelier queue and the remaining <strong>₹7,500</strong> is settled prior to dispatch.</p><p>Each natural wood piece carries distinct organic timber grain variations.</p>`,
    },
    shipping: {
      title: "Shipping Policy",
      body: `<p><strong>Domestic (India):</strong> Free Crated White-Glove Shipping across India in <strong>5–7 business days</strong> with safe freight handling and live tracking.</p><p><strong>International:</strong> Insured express shipping in <strong>10–14 business days</strong>.</p>`,
    },
    returns: {
      title: "Return & Refund Policy",
      body: `<p><strong>Return Window:</strong> <strong>24 hours</strong> from delivery, provided the product is <strong>unused and in its original packaging</strong>.</p><p>For transit damage or cancellation assistance before dispatch, reach our Hyderabad atelier on WhatsApp at <strong>+91 81215 14692</strong>.</p>`,
    },
    warranty: {
      title: "1-Year Atelier Warranty",
      body: `<p>Every Tarang Basic Reception Table includes a <strong>1-Year Full Atelier Warranty</strong> covering motors, drive mechanism, and electronics.</p><p>Support: +91 81215 14692 · info@sreeviaai.com · Hyderabad, India.</p>`,
    },
  };
  const closePolicy = () => {
    policyModal?.classList.remove("is-open");
    policyModal?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = policyData[btn.dataset.policy];
      if (!p) return;
      if (policyTitle) policyTitle.textContent = p.title;
      if (policyBody) policyBody.innerHTML = p.body;
      policyModal?.classList.add("is-open");
      policyModal?.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });
  document.getElementById("policyClose")?.addEventListener("click", closePolicy);
  document.getElementById("policyDone")?.addEventListener("click", closePolicy);
  policyModal?.addEventListener("click", (e) => { if (e.target === policyModal) closePolicy(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeModal(); closePolicy(); }
  });

  // Hero video fallback
  const heroVideo = document.getElementById("heroVideo");
  if (heroVideo) {
    const hideVideo = () => { heroVideo.style.display = "none"; };
    heroVideo.querySelector("source")?.addEventListener("error", hideVideo);
    heroVideo.addEventListener("error", hideVideo);
  }

  // Scroll Reveal Observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Start Live Kinetic Sand Canvas + Photo-to-Sand Tester
  initSandCanvas();
});

/* ==========================================================================
   Live Kinetic Sand Art Canvas + Real-Time Photo-to-Sand Spiral Engine
   ========================================================================== */
function initSandCanvas() {
  const canvas = document.getElementById("sandCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const size = 460;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.445;

  let mode = "lotus";
  let paused = false;
  let t = Math.PI * 10;

  let luminanceGrid = null;
  const gridSize = 220;
  let photoContrast = 1.3;
  let grooveDepth = 4.5;
  let invertPhoto = false;
  let spiralPoints = [];
  let photoDrawIdx = 0;

  const photoUpload = document.getElementById("photoUpload");
  const sampleLogoBtn = document.getElementById("sampleLogoBtn");
  const downloadSandBtn = document.getElementById("downloadSandBtn");
  const photoSliders = document.getElementById("photoSliders");
  const contrastRange = document.getElementById("contrastRange");
  const depthRange = document.getElementById("depthRange");
  const contrastVal = document.getElementById("contrastVal");
  const depthVal = document.getElementById("depthVal");
  const invertPhotoBtn = document.getElementById("invertPhotoBtn");
  const photoStatus = document.getElementById("photoStatus");

  function drawBaseSand() {
    const grad = ctx.createRadialGradient(cx, cy, maxR * 0.05, cx, cy, maxR * 1.1);
    grad.addColorStop(0, "#f5eee3");
    grad.addColorStop(0.68, "#e8ddd0");
    grad.addColorStop(1, "#cfc0af");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  function extractLuminance(img) {
    const off = document.createElement("canvas");
    off.width = gridSize;
    off.height = gridSize;
    const octx = off.getContext("2d");
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, gridSize, gridSize);

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const isLogo = img.dataset?.fit === "contain";
    const scale = isLogo ? (gridSize * 0.68) / Math.max(iw, ih) : Math.max(gridSize / iw, gridSize / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    octx.drawImage(img, (gridSize - dw) / 2, (gridSize - dh) / 2, dw, dh);

    const pixels = octx.getImageData(0, 0, gridSize, gridSize).data;
    const grid = new Float32Array(gridSize * gridSize);
    for (let i = 0; i < grid.length; i++) {
      grid[i] = (0.299 * pixels[i * 4] + 0.587 * pixels[i * 4 + 1] + 0.114 * pixels[i * 4 + 2]) / 255;
    }
    return grid;
  }

  function buildPhotoSpiral() {
    if (!luminanceGrid) return;
    const turns = 42;
    const totalPts = 6200;
    const pts = [];
    for (let i = 0; i < totalPts; i++) {
      const frac = i / (totalPts - 1);
      const theta = frac * turns * Math.PI * 2;
      const baseR = 6 + frac * (maxR - 8);
      const nx = Math.cos(theta);
      const ny = Math.sin(theta);
      const sx = Math.min(gridSize - 1, Math.max(0, Math.round((((baseR * nx) / maxR) * 0.5 + 0.5) * (gridSize - 1))));
      const sy = Math.min(gridSize - 1, Math.max(0, Math.round((((baseR * ny) / maxR) * 0.5 + 0.5) * (gridSize - 1))));
      let lum = luminanceGrid[sy * gridSize + sx];
      if (invertPhoto) lum = 1 - lum;
      const contrasted = Math.min(1, Math.max(0, (lum - 0.5) * photoContrast + 0.5));
      const darkness = 1 - contrasted;
      const wiggle = Math.sin(i * 0.85) * darkness * grooveDepth;
      const r = Math.min(maxR, Math.max(3, baseR + wiggle));
      pts.push([cx + nx * r, cy + ny * r]);
    }
    spiralPoints = pts;
  }

  function activatePhoto(img, label) {
    luminanceGrid = extractLuminance(img);
    buildPhotoSpiral();
    mode = "photo";
    photoDrawIdx = Math.floor(spiralPoints.length * 0.82);

    document.querySelectorAll("[data-pattern]").forEach((b) => b.classList.remove("is-active"));
    if (photoSliders) photoSliders.style.display = "flex";
    if (downloadSandBtn) downloadSandBtn.style.display = "inline-flex";
    const beforeWrap = document.getElementById("beforeThumbWrap");
    const beforeImg = document.getElementById("beforeThumbImg");
    if (beforeWrap && beforeImg) {
      beforeImg.src = img.src;
      beforeWrap.style.display = "flex";
    }
    if (photoStatus) photoStatus.textContent = label;
  }

  function loadImageFromSrc(src, fit, label) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      img.dataset.fit = fit;
      activatePhoto(img, label);
    };
    img.onerror = () => {
      if (photoStatus) photoStatus.textContent = "Could not load that image. Try a JPG or PNG file.";
    };
    img.src = src;
  }

  photoUpload?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 12 * 1024 * 1024) {
      if (photoStatus) photoStatus.textContent = "Please choose an image under 12 MB.";
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => loadImageFromSrc(ev.target.result, "cover", `Previewing "${file.name}" as a single-line sand spiral.`);
    reader.readAsDataURL(file);
  });

  sampleLogoBtn?.addEventListener("click", () => {
    loadImageFromSrc("assets/logo.png", "contain", "Previewing the official Tarang monogram etched in kinetic sand.");
  });

  contrastRange?.addEventListener("input", () => {
    photoContrast = parseFloat(contrastRange.value);
    if (contrastVal) contrastVal.textContent = `${photoContrast.toFixed(1)}×`;
    buildPhotoSpiral();
  });

  depthRange?.addEventListener("input", () => {
    grooveDepth = parseFloat(depthRange.value);
    if (depthVal) depthVal.textContent = grooveDepth < 3.5 ? "Fine" : grooveDepth > 5.5 ? "Deep" : "Medium";
    buildPhotoSpiral();
  });

  invertPhotoBtn?.addEventListener("click", () => {
    invertPhoto = !invertPhoto;
    invertPhotoBtn.classList.toggle("is-active", invertPhoto);
    buildPhotoSpiral();
  });

  downloadSandBtn?.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "tarang-photo-to-sand-preview.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  function pointAt(theta) {
    if (mode === "ripples") {
      const r = maxR * (0.14 + 0.82 * ((theta / (Math.PI * 30)) % 1)) + Math.sin(theta * 2) * 3.5;
      return [cx + Math.cos(theta) * r, cy + Math.sin(theta) * r];
    }
    if (mode === "spiral") {
      const k = theta * 0.022;
      const r = maxR * (0.08 + 0.88 * ((k % 1) * 0.94));
      return [cx + Math.cos(theta * 1.015) * r, cy + Math.sin(theta * 1.015) * r];
    }
    const p = (theta / (Math.PI * 26)) % 1;
    const baseR = maxR * (0.18 + 0.72 * p);
    const petals = Math.cos(theta * 7 + p * 2.2) * (maxR * 0.085);
    const r = Math.min(maxR, Math.max(8, baseR + petals));
    return [cx + Math.cos(theta) * r, cy + Math.sin(theta) * r];
  }

  function drawSphere(bx, by) {
    const ballShadow = ctx.createRadialGradient(bx + 2, by + 3, 1, bx + 2, by + 3, 11);
    ballShadow.addColorStop(0, "rgba(46, 29, 37, 0.42)");
    ballShadow.addColorStop(1, "rgba(46, 29, 37, 0)");
    ctx.fillStyle = ballShadow;
    ctx.beginPath();
    ctx.arc(bx + 2, by + 3, 11, 0, Math.PI * 2);
    ctx.fill();

    const sphere = ctx.createRadialGradient(bx - 2.5, by - 2.5, 1, bx, by, 7.5);
    sphere.addColorStop(0, "#ffffff");
    sphere.addColorStop(0.45, "#b7bec4");
    sphere.addColorStop(1, "#443d42");
    ctx.fillStyle = sphere;
    ctx.beginPath();
    ctx.arc(bx, by, 6.8, 0, Math.PI * 2);
    ctx.fill();
  }

  function render() {
    drawBaseSand();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (mode === "photo" && spiralPoints.length > 1) {
      const limit = Math.min(spiralPoints.length - 1, Math.floor(photoDrawIdx));
      ctx.beginPath();
      for (let i = 0; i <= limit; i++) {
        const [x, y] = spiralPoints[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(67, 44, 54, 0.42)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= limit; i++) {
        const [x, y] = spiralPoints[i];
        if (i === 0) ctx.moveTo(x - 0.8, y - 0.8);
        else ctx.lineTo(x - 0.8, y - 0.8);
      }
      ctx.strokeStyle = "rgba(255, 250, 242, 0.68)";
      ctx.lineWidth = 0.9;
      ctx.stroke();

      const [bx, by] = spiralPoints[limit];
      drawSphere(bx, by);

      if (!paused) {
        photoDrawIdx += 12;
        if (photoDrawIdx > spiralPoints.length + 180) photoDrawIdx = 120;
      }
    } else {
      const maxTheta = Math.PI * 26;
      const progress = (t * 0.55) % maxTheta;
      const steps = 1100;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * progress;
        const [x, y] = pointAt(th);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(67, 44, 54, 0.24)";
      ctx.lineWidth = 4.2;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const th = (i / steps) * progress;
        const [x, y] = pointAt(th);
        if (i === 0) ctx.moveTo(x - 1.1, y - 1.1);
        else ctx.lineTo(x - 1.1, y - 1.1);
      }
      ctx.strokeStyle = "rgba(255, 250, 242, 0.78)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      const [bx, by] = pointAt(progress);
      drawSphere(bx, by);
      if (!paused) t += 0.085;
    }

    requestAnimationFrame(render);
  }

  document.querySelectorAll("[data-pattern]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pattern]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      mode = btn.dataset.pattern;
      t = Math.PI * 10;
      if (photoSliders) photoSliders.style.display = "none";
      if (downloadSandBtn) downloadSandBtn.style.display = "none";
      const beforeWrap = document.getElementById("beforeThumbWrap");
      if (beforeWrap) beforeWrap.style.display = "none";
      if (photoStatus) photoStatus.textContent = "Runs 100% locally in your browser — your photo never leaves your device.";
    });
  });

  const toggleBtn = document.getElementById("pauseToggle");
  toggleBtn?.addEventListener("click", () => {
    paused = !paused;
    toggleBtn.textContent = paused ? "Play" : "Pause";
  });

  requestAnimationFrame(render);
}
