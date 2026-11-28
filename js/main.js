/* =====================================================
   إعدادات المتجر
   ===================================================== */

const STORE_CONFIG = {
  whatsapp: "212660630833",
  facebook: "https://www.facebook.com/share/1H2DhcWx1Y/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/golden90802?lqvp=Nm85bHg0bW0wZjI3&utm_source=qr",
  tiktok: "https://www.tiktok.com/"
};

const SECTION_ORDER = [
  "accessories",
  "makeup",
  "perfumes",
  "hygiene",
  "offers"
];

/* =====================================================
   روابط WhatsApp
   ===================================================== */

function whatsappLink(productName) {
  const message = `السلام عليكم، أريد الاستفسار عن: ${productName}`;
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* =====================================================
   إنشاء بطاقة المنتج
   ===================================================== */

function renderProduct(product, section) {
  const productName = `${product.name || "منتج"} - ${section.title || ""}`;
  const fallbackIcon = section.icon || "✧";

  const image = product.image
    ? `
      <img
        src="${product.image}"
        alt="${product.name || "صورة المنتج"}"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.hidden=false;"
      >
      <span class="image-fallback" hidden>${fallbackIcon}</span>
    `
    : `<span class="image-fallback">${fallbackIcon}</span>`;

  return `
    <article class="product-card">
      <div class="product-image">
        ${image}
      </div>

      <div class="product-info">
        <h3>${product.name || ""}</h3>
        <p>${product.description || ""}</p>

        <div class="product-bottom">
          <span class="price">${product.price || "السعر عند الطلب"}</span>

          <a
            class="order-button"
            href="${whatsappLink(productName)}"
            target="_blank"
            rel="noopener noreferrer"
          >اطلبي الآن</a>
        </div>
      </div>
    </article>
  `;
}

/* =====================================================
   عرض أقسام المتجر
   ===================================================== */

function renderSections() {
  const sectionContainer = document.getElementById("productSections");

  if (!sectionContainer) {
    console.error("لم يتم العثور على العنصر #productSections في index.html");
    return;
  }

  if (!window.STORE_SECTIONS) {
    console.error("بيانات الأقسام STORE_SECTIONS غير محمّلة.");
    return;
  }

  sectionContainer.innerHTML = "";

  SECTION_ORDER.forEach((key) => {
    const section = window.STORE_SECTIONS[key];

    if (!section) {
      console.warn(`القسم "${key}" غير موجود أو لم يتم تحميل ملفه.`);
      return;
    }

    const products = Array.isArray(section.products) ? section.products : [];
    const cards = products
      .map((product) => renderProduct(product, section))
      .join("");

    sectionContainer.insertAdjacentHTML("beforeend", `
      <section class="product-section" id="${key}">
        <div class="product-head">
          <div>
            <p class="eyebrow">L'ÉLÉGANCE COLLECTION</p>
            <h2>${section.title || ""}</h2>
          </div>
          <p>${section.subtitle || ""}</p>
        </div>

        <div class="product-grid">
          ${cards || '<p class="empty-note">ستضاف المنتجات قريباً.</p>'}
        </div>
      </section>
    `);
  });
}

/* =====================================================
   روابط التواصل الاجتماعي
   ===================================================== */

function setupSocialLinks() {
  const socialContainer = document.getElementById("socialLinks");
  const mainWhatsapp = document.getElementById("mainWhatsapp");

  const links = [
    {
      name: "Facebook",
      label: "تابعينا على Facebook",
      url: STORE_CONFIG.facebook,
      icon: "f",
      className: "facebook"
    },
    {
      name: "Instagram",
      label: "تابعينا على Instagram",
      url: STORE_CONFIG.instagram,
      icon: "◎",
      className: "instagram"
    },
    {
      name: "TikTok",
      label: "تابعينا على TikTok",
      url: STORE_CONFIG.tiktok,
      icon: "♪",
      className: "tiktok"
    },
    {
      name: "WhatsApp",
      label: "تواصلي معنا عبر WhatsApp",
      url: whatsappLink("طلب أو استفسار عام"),
      icon: "◔",
      className: "whatsapp"
    }
  ];

  if (socialContainer) {
    socialContainer.innerHTML = links.map(({ name, label, url, icon, className }) => `
      <a
        class="social-link ${className}"
        href="${url}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${label}"
        title="${label}"
      >
        <span class="social-icon" aria-hidden="true">${icon}</span>
        <span>${name}</span>
      </a>
    `).join("");
  }

  if (mainWhatsapp) {
    mainWhatsapp.href = whatsappLink("طلب أو استفسار عام");
  }
}

/* =====================================================
   السنة الحالية
   ===================================================== */

function setupYear() {
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/* =====================================================
   القائمة الرئيسية
   ===================================================== */

function setupMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
      });
    });
  }
}

/* =====================================================
   تشغيل المتجر
   ===================================================== */

function initializeStore() {
  setupYear();
  setupMenu();
  renderSections();
  setupSocialLinks();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeStore);
} else {
  initializeStore();
}
