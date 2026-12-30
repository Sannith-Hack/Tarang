/* ==========================================================================
   TARANG — Static Single-Product Funnel Controller
   Edit TARANG_CONFIG below to update pricing, WhatsApp number, or finishes.
   ========================================================================== */
const TARANG_CONFIG = {
  productName: "Tarang Basic Reception Table",
  priceLabel: "₹ [Confirm Final Price]", // e.g. "₹64,999"
  priceNote: "Incl. white-glove pan-India delivery · GST as applicable",
  whatsappNumber: "918121514692", // +91 81215 14692 (verified from tarang.online)
  selectedFinish: "Classic Walnut",
  selectedSize: "Reception Standard",
  qty: 1,
};

/* ---------- Affiliate Referral Detection (?ref= / ?utm_source=) ---------- */
const params = new URLSearchParams(window.location.search);
const refCode = params.get("ref") || params.get("aff") || "";
if (refCode) {
  sessionStorage.setItem("tarang_ref", refCode);
}
const activeRef = refCode || sessionStorage.getItem("tarang_ref") || "";

function buildWhatsAppUrl(customText) {
  const refSuffix = activeRef ? ` (Referral: ${activeRef})` : "";
  const msg =
    customText ||
    `Hi Tarang Team, I'm interested in the ${TARANG_CONFIG.productName} (${TARANG_CONFIG.selectedFinish}, Qty: ${TARANG_CONFIG.qty}). Could you share the final pricing, dimensions & delivery timeline?${refSuffix}`;
  return `https://wa.me/${TARANG_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/* ---------- Initialize Config Bindings ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Show referral badge if visitor arrived via affiliate link
  const refPill = document.getElementById("refPill");
  if (refPill && activeRef) {
    refPill.textContent = `Partner referral detected: ${activeRef} (preserved for checkout & WhatsApp)`;
    refPill.classList.add("is-visible");
  }

  // Set WhatsApp links
  const waFloat = document.getElementById("waFloat");
  const waBuyBtn = document.getElementById("waBuyBtn");
  const refreshWaLinks = () => {
    const url = buildWhatsAppUrl();
    if (waFloat) waFloat.href = url;
    if (waBuyBtn) waBuyBtn.href = url;
  };
  refreshWaLinks();

  // Header scroll shadow + Mobile Sticky Buy Bar
  const header = document.getElementById("siteHeader");
  const stickyBar = document.getElementById("mobileStickyBar");
  const hero = document.getElementById("hero");
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (stickyBar && hero) {
      const show = y > hero.offsetHeight * 0.72;
      stickyBar.classList.toggle("is-visible", show);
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

  // Finish Selector
  const finishLabel = document.getElementById("finishLabel");
  document.querySelectorAll("[data-finish]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-finish]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      TARANG_CONFIG.selectedFinish = btn.dataset.finish;
      if (finishLabel) finishLabel.textContent = btn.dataset.finish;
      refreshWaLinks();
    });
  });

  // Quantity Stepper
  const qtyDisplay = document.getElementById("qtyValue");
  document.getElementById("qtyMinus")?.addEventListener("click", () => {
    if (TARANG_CONFIG.qty > 1) {
      TARANG_CONFIG.qty -= 1;
      qtyDisplay.textContent = String(TARANG_CONFIG.qty);
      refreshWaLinks();
    }
  });
  document.getElementById("qtyPlus")?.addEventListener("click", () => {
    if (TARANG_CONFIG.qty < 10) {
      TARANG_CONFIG.qty += 1;
      qtyDisplay.textContent = String(TARANG_CONFIG.qty);
      refreshWaLinks();
    }
  });

  // Checkout Preview Modal
  const modal = document.getElementById("checkoutModal");
  const openModal = () => {
    document.getElementById("mFinish").textContent = TARANG_CONFIG.selectedFinish;
    document.getElementById("mQty").textContent = String(TARANG_CONFIG.qty);
    document.getElementById("mPrice").textContent = TARANG_CONFIG.priceLabel;
    document.getElementById("mRef").textContent = activeRef || "Direct / Ad Traffic";
    modal?.classList.add("is-open");
    modal?.setAttribute("aria-hidden", "false");
  };
  const closeModal = () => {
    modal?.classList.remove("is-open");
    modal?.setAttribute("aria-hidden", "true");
  };

  document.getElementById("buyNowBtn")?.addEventListener("click", openModal);
  document.getElementById("modalClose")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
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

  // Hero Video fallback: hide <video> cleanly if hero-loop.mp4 is not present yet
  const heroVideo = document.getElementById("heroVideo");
  if (heroVideo) {
    const hideVideo = () => { heroVideo.style.display = "none"; };
    heroVideo.querySelector("source")?.addEventListener("error", hideVideo);
    heroVideo.addEventListener("error", hideVideo);
  }

  // Ambient LED Ring Color Switcher + Day / Night Ambience Toggle
  const kineticBand = document.getElementById("motion");
  const ledThemes = {
    amber: {
      ring: "radial-gradient(circle, rgba(255,226,178,0.65) 0%, rgba(237,229,217,0.16) 72%, rgba(255,218,162,0.92) 100%)",
      shadow: "rgba(255, 208, 138, 0.45)",
      halo: "rgba(255, 212, 148, 0.22)",
    },
    white: {
      ring: "radial-gradient(circle, rgba(255,253,249,0.72) 0%, rgba(237,229,217,0.18) 72%, rgba(255,255,255,0.95) 100%)",
      shadow: "rgba(248, 245, 240, 0.44)",
      halo: "rgba(248, 245, 240, 0.16)",
    },
    teal: {
      ring: "radial-gradient(circle, rgba(164,236,230,0.68) 0%, rgba(237,229,217,0.14) 72%, rgba(126,222,216,0.92) 100%)",
      shadow: "rgba(116, 216, 210, 0.46)",
      halo: "rgba(116, 216, 210, 0.20)",
    },
  };
  document.querySelectorAll("[data-led]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-led]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const theme = ledThemes[btn.dataset.led];
      if (kineticBand && theme) {
        kineticBand.style.setProperty("--led-ring", theme.ring);
        kineticBand.style.setProperty("--led-shadow", theme.shadow);
        kineticBand.style.setProperty("--led-halo", theme.halo);
      }
    });
  });

  const ambToggle = document.getElementById("ambienceToggle");
  const ambIcon = document.getElementById("ambienceIcon");
  const ambText = document.getElementById("ambienceText");
  ambToggle?.addEventListener("click", () => {
    const isDay = kineticBand?.classList.toggle("is-day");
    ambToggle.setAttribute("aria-pressed", String(!isDay));
    if (ambIcon) ambIcon.textContent = isDay ? "☀️" : "🌙";
    if (ambText) ambText.textContent = isDay ? "Daylight Gallery" : "Evening Glow";
  });

  // "Will It Fit My Reception?" Dimension Visualizer
  const fpStage = document.getElementById("floorplanStage");
  const fpNote = document.getElementById("fpNote");
  const fpNotes = {
    "2seat": "Ideal for compact clinic or studio lobbies (~45–60 cm clearance around table). Illustrative ratio until final L × W × H is confirmed.",
    "4seat": "Balanced centerpiece between facing 2-seater sofas for corporate waiting rooms. Illustrative ratio until final L × W × H is confirmed.",
    hotel: "Anchor piece surrounded by club chairs in boutique hotel foyers & executive lounges. Illustrative ratio until final L × W × H is confirmed.",
  };
  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-room]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const layout = btn.dataset.room;
      if (fpStage) fpStage.dataset.layout = layout;
      if (fpNote && fpNotes[layout]) fpNote.textContent = fpNotes[layout];
    });
  });

  // Footer Policy Drawer Modals
  const policyModal = document.getElementById("policyModal");
  const policyTitle = document.getElementById("policyTitle");
  const policyBody = document.getElementById("policyBody");
  const policyData = {
    shipping: {
      title: "Shipping & Delivery",
      body: `<p>Every Tarang Basic Reception Table ships from Hyderabad with <strong>white-glove handling</strong> across India.</p><p>Final dispatch timeline, wooden crate protection details, and delivery fee inclusions will be confirmed directly before checkout.</p>`,
    },
    warranty: {
      title: "1-Year Warranty",
      body: `<p>Backed by a <strong>1-year standard manufacturer warranty</strong> covering precision micro-stepping motors, control electronics, and workmanship defects.</p><p>Support line: +91 81215 14692 (Mon–Sat, 09:00–18:00 IST) · info@sreeviaai.com.</p>`,
    },
    returns: {
      title: "Returns & Cancellation",
      body: `<p>Because each kinetic table is inspected and calibrated before white-glove dispatch, cancellations and return windows follow SreeVia AI / Tarang's official policy.</p><p>Reach out on WhatsApp for damaged-in-transit replacements or pre-dispatch cancellations.</p>`,
    },
    privacy: {
      title: "Privacy Policy",
      body: `<p>On this static preview, uploaded images for the <strong>Photo-to-Sand tester stay 100% inside your browser</strong> and are never transmitted or stored.</p><p>When live on Shopify India, orders and payments are processed securely by Shopify &amp; Razorpay under Tarang's privacy policy.</p>`,
    },
  };
  const closePolicy = () => {
    policyModal?.classList.remove("is-open");
    policyModal?.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = policyData[btn.dataset.policy];
      if (!p) return;
      if (policyTitle) policyTitle.textContent = p.title;
      if (policyBody) policyBody.innerHTML = p.body;
      policyModal?.classList.add("is-open");
      policyModal?.setAttribute("aria-hidden", "false");
    });
  });
  document.getElementById("policyClose")?.addEventListener("click", closePolicy);
  document.getElementById("policyDone")?.addEventListener("click", closePolicy);
  policyModal?.addEventListener("click", (e) => { if (e.target === policyModal) closePolicy(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePolicy(); });

  // Start Live Kinetic Sand Canvas
  initSandCanvas();
});

/* ==========================================================================
   Live Kinetic Sand Art Canvas + Real-Time Photo-to-Sand Spiral Engine
   Modes: "lotus" | "ripples" | "spiral" | "photo"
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

  // Photo-to-Sand state (100% client-side)
  let sourceImage = null;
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

    // Clean warm-white fill (keeps transparent logos like Tarang logo crisp)
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, gridSize, gridSize);

    // Cover-crop (or contain for transparent logos) centered inside circle
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const isLogo = img.dataset?.fit === "contain";
    const scale = isLogo
      ? (gridSize * 0.68) / Math.max(iw, ih)
      : Math.max(gridSize / iw, gridSize / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    octx.drawImage(img, (gridSize - dw) / 2, (gridSize - dh) / 2, dw, dh);

    const pixels = octx.getImageData(0, 0, gridSize, gridSize).data;
    const grid = new Float32Array(gridSize * gridSize);
    for (let i = 0; i < grid.length; i++) {
      const r = pixels[i * 4];
      const g = pixels[i * 4 + 1];
      const b = pixels[i * 4 + 2];
      // Perceived luminance normalized 0 (dark) -> 1 (bright)
      grid[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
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

      // Sample image luminance at current spiral coordinate
      const sx = Math.min(gridSize - 1, Math.max(0, Math.round(((baseR * nx) / maxR * 0.5 + 0.5) * (gridSize - 1))));
      const sy = Math.min(gridSize - 1, Math.max(0, Math.round(((baseR * ny) / maxR * 0.5 + 0.5) * (gridSize - 1))));
      let lum = luminanceGrid[sy * gridSize + sx];
      if (invertPhoto) lum = 1 - lum;

      // Apply contrast around midtone
      const contrasted = Math.min(1, Math.max(0, (lum - 0.5) * photoContrast + 0.5));
      // Darkness drives sand wiggle amplitude (simulates dense engraved grooves)
      const darkness = 1 - contrasted;
      const wiggle = Math.sin(i * 0.85) * darkness * grooveDepth;
      const r = Math.min(maxR, Math.max(3, baseR + wiggle));
      pts.push([cx + nx * r, cy + ny * r, darkness]);
    }
    spiralPoints = pts;
  }

  function activatePhoto(img, label) {
    sourceImage = img;
    luminanceGrid = extractLuminance(img);
    buildPhotoSpiral();
    mode = "photo";
    // Start mostly drawn so user sees instant result, then finishes drawing smoothly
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
    reader.onload = (ev) => {
      loadImageFromSrc(
        ev.target.result,
        "cover",
        `Previewing "${file.name}" as a continuous single-line sand spiral.`
      );
    };
    reader.readAsDataURL(file);
  });

  sampleLogoBtn?.addEventListener("click", () => {
    loadImageFromSrc(
      "assets/logo.png",
      "contain",
      "Previewing the official Tarang monogram etched in kinetic sand."
    );
  });

  contrastRange?.addEventListener("input", () => {
    photoContrast = parseFloat(contrastRange.value);
    if (contrastVal) contrastVal.textContent = `${photoContrast.toFixed(1)}×`;
    buildPhotoSpiral();
  });

  depthRange?.addEventListener("input", () => {
    grooveDepth = parseFloat(depthRange.value);
    if (depthVal) {
      depthVal.textContent = grooveDepth < 3.5 ? "Fine" : grooveDepth > 5.5 ? "Deep" : "Medium";
    }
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

      // Draw continuous groove shadow path
      ctx.beginPath();
      for (let i = 0; i <= limit; i++) {
        const [x, y] = spiralPoints[i];
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(67, 44, 54, 0.42)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Subtle ridge highlight for realistic sculpted sand depth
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
        if (photoDrawIdx > spiralPoints.length + 180) {
          photoDrawIdx = 120; // loop smoothly
        }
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
      if (photoStatus) {
        photoStatus.textContent = "Runs 100% locally in your browser — your photo never leaves your device.";
      }
    });
  });

  const toggleBtn = document.getElementById("pauseToggle");
  toggleBtn?.addEventListener("click", () => {
    paused = !paused;
    toggleBtn.textContent = paused ? "Play" : "Pause";
  });

  requestAnimationFrame(render);
}
