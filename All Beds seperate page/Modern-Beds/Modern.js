/* =========================================================
   GLOBAL HELPERS
========================================================= */

// Indian Phone Validation
function isValidIndianPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}


/* =========================================================
   REUSABLE FORM HANDLER (FOR ALL FORMS)
========================================================= */

function initializePhoneForm(config) {

  const {
    formSelector,
    phoneSelector,
    errorSelector,
    successMessage
  } = config;

  const form = document.querySelector(formSelector);
  if (!form) return;

  const phoneField = form.querySelector(phoneSelector);
  const errorField = document.querySelector(errorSelector);
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!phoneField || !submitBtn) return;

  submitBtn.disabled = true;

  /* ---------------------------
     PHONE INPUT VALIDATION
  --------------------------- */

  function validatePhone() {

    phoneField.value = phoneField.value.replace(/\D/g, "");
    const value = phoneField.value.trim();
    const isValid = isValidIndianPhone(value);

    phoneField.classList.remove("input-valid", "input-invalid");

    if (!value) {
      if (errorField) errorField.textContent = "";
      submitBtn.disabled = true;
      return;
    }

    if (isValid) {
      phoneField.classList.add("input-valid");
      if (errorField) errorField.textContent = "";
      submitBtn.disabled = false;
    } else {
      phoneField.classList.add("input-invalid");
      if (errorField) errorField.textContent = "Enter valid Indian mobile number";
      submitBtn.disabled = true;
    }
  }

  phoneField.addEventListener("input", validatePhone);

  /* ---------------------------
     FORM SUBMISSION
  --------------------------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!isValidIndianPhone(phoneField.value.trim())) {
      if (errorField) {
        errorField.textContent = "Enter valid Indian mobile number";
      }
      return;
    }

    const formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(response => {
        if (!response.ok) throw new Error("Submission failed");

        form.reset();
        phoneField.classList.remove("input-valid");
        submitBtn.disabled = true;

        if (errorField) errorField.textContent = "";

        if (typeof showThankYouPopup === "function") {
          showThankYouPopup(successMessage);
        } else {
          alert(successMessage);
        }
      })
      .catch(() => {
        alert("Oops! There was a problem submitting the form.");
      });
  });
}


/* =========================================================
   INITIALIZE ALL FORMS
========================================================= */

[
  {
    formSelector: ".consult-right form",
    phoneSelector: "#number1",
    errorSelector: "#consultPhoneError",
    successMessage: "Thank you for booking consultation! - Woodkraft & Solutions"
  },
  {
    formSelector: ".bottom-form-grid",
    phoneSelector: 'input[type="tel"]',
    errorSelector: "#bottomPhoneError",
    successMessage: "Thank you for contacting us! - Woodkraft & Solutions"
  },
  {
    formSelector: "#contactForm",
    phoneSelector: "#number",
    errorSelector: "#phoneError",
    successMessage: "Thanks! Your message has been sent."
  }
].forEach(initializePhoneForm);

/* =========================================================
   CONSULT MODAL CONTROL
========================================================= */

/* =========================================================
   CONSULT MODAL CONTROL (UPDATED)
========================================================= */

const consultBtn = document.getElementById("consultBtn");
const consultModal = document.getElementById("consultModal");
const consultClose = document.getElementById("consultClose");
const sideConsultBtn = document.getElementById("side-consultBtn");

sideConsultBtn?.addEventListener("click", () => {
  // Open the same consult modal
  consultModal.classList.add("active");
  toggleScrollLock(true);

  // Optional: Close the side nav
  sideNav.classList.remove("active");
  hamburger.classList.remove("active");
});

consultBtn?.addEventListener("click", () => {
  consultModal.classList.add("active");
  toggleScrollLock(true);
});

consultClose?.addEventListener("click", () => {
  consultModal.classList.remove("active");
  toggleScrollLock(false);
});

window.addEventListener("click", (e) => {
  if (e.target === consultModal) {
    consultModal.classList.remove("active");
    toggleScrollLock(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    consultModal.classList.remove("active");
    toggleScrollLock(false);
  }
});





/* =========================================================
   NAV MENU
========================================================= */

const menuBtn = document.getElementById("menu");
const topmenu = document.getElementById("topmenu");
const navbar = document.getElementById("navbar");
const menuItems = document.querySelectorAll("#topmenu li");

menuBtn?.addEventListener("click", () => {

  menuBtn.classList.toggle("active");
  navbar.classList.toggle("active");

  if (menuBtn.classList.contains("active")) {

    topmenu.style.transform = "translateY(0%)";

    setTimeout(() => {
      menuItems.forEach((item, index) => {
        item.style.opacity = "0";
        item.style.transform = "translateX(-50px)";

        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "translateX(0)";
        }, index * 150);
      });
    }, 400);

  } else {
    topmenu.style.transform = "translateY(-100%)";
  }
});





/* =========================================================
   SEARCH OVERLAY & SIDE NAV SEARCH
========================================================= */

const searchIcon = document.getElementById("search-icon");
const searchOverlay = document.getElementById("searchOverlay");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

// SIDE NAV SEARCH
const sideSearchInput = document.getElementById("sideSearchInput");
const sideSearchResults = document.getElementById("sideSearchResults");

const websiteData = [
  { label: "Straight Kitchen", url: "../../All kitchen seperate page/Straight Kitchen/straightkitchen.html" },
  { label: "L Shape Kitchen", url: "../../All kitchen seperate page/L-shape Kitchen/L-shape Kitchen.html" },
  { label: "U Shape Kitchen", url: "../../All kitchen seperate page/U-Shape Kitchen/U-shape.html" },
  { label: "C Shape Kitchen", url: "../../All kitchen seperate page/C-Shape-Kitchen/C-shape.html" },
  { label: "Parallel Kitchen", url: "../../All kitchen seperate page/Parallel-Kitchen/parallel.html" },
  { label: "Island Kitchen", url: "../../All kitchen seperate page/Island Kitchen/Island.html" },


  { label: "Sliding Wardrobes", url: "../../All Wardrobes seperate page/Sliding Wardrobes/sliding.html" },
  { label: "Hinged Wardrobes", url: "../../All Wardrobes seperate page/Hinged Wardrobes/Hinged.html" },
  { label: "Walk-in Wardrobes", url: "../../All Wardrobes seperate page/Walk-in Wardrobes/walk-in.html" },
  
  { label: "Modern Beds", url: "Modern.html" },
  { label: "Classical Beds", url: "../Classical-Beds/classical.html" },

  { label: "Custom Design", url: "../../Custom-Button/custom-btn.html" },
  { label: "About Us", url: "../../About/about.html" },
  { label: "Accessories", url: "../../Accessories/accessories.html" },
  { label: "Our Work", url: "../../Our Work/work.html" },
      { label: "Privacy Policy", url: "../../Privacy Policy/privacy.html" },
  { label: "Term of Services", url: "../../Term and Services/term.html" },
];

/* ------------------- UTILITY ------------------- */
function filterSearch(query) {
  const normalizedQuery = query.toLowerCase().trim().replace(/\s+/g, " ");
  return websiteData.filter(item =>
    item.label.toLowerCase().replace(/\s+/g, " ").includes(normalizedQuery)
  );
}

function renderResults(container, results) {
  container.innerHTML = results.length
    ? results.map(r => `<div class="search-result" data-url="${r.url}">${r.label}</div>`).join("")
    : "<div>No results found</div>";

  container.querySelectorAll(".search-result").forEach(div => {
    div.addEventListener("click", () => {
      const url = div.dataset.url;
      if (url) window.location.href = url;
    });
  });
}

/* =========================================================
   DESKTOP OVERLAY SEARCH
========================================================= */
searchIcon?.addEventListener("click", () => {
  searchOverlay.classList.add("active");
  toggleScrollLock(true);
  setTimeout(() => searchInput?.focus(), 300);
});

searchClose?.addEventListener("click", () => {
  searchOverlay.classList.remove("active");
  toggleScrollLock(false);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    searchOverlay?.classList.remove("active");
    toggleScrollLock(false);
  }
});

let currentResults = [];
searchInput?.addEventListener("input", () => {
  currentResults = filterSearch(searchInput.value);
  renderResults(searchResults, currentResults);
});

searchInput?.addEventListener("keydown", e => {
  if (e.key === "Enter" && currentResults.length > 0) {
    window.location.href = currentResults[0].url;
  }
});

/* =========================================================
   SIDE NAV SEARCH (MOBILE/TABLET)
========================================================= */
let sideCurrentResults = [];
sideSearchInput?.addEventListener("input", () => {
  sideCurrentResults = filterSearch(sideSearchInput.value);
  renderResults(sideSearchResults, sideCurrentResults);
});

sideSearchInput?.addEventListener("keydown", e => {
  if (e.key === "Enter" && sideCurrentResults.length > 0) {
    window.location.href = sideCurrentResults[0].url;
  }
});







/* =========================================================
   EXPERTISE GALLERY (RESPONSIVE)
========================================================= */

const track = document.getElementById("expertiseTrack");
const toggleButtons = document.querySelectorAll(".toggle-btn");
const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");

let currentIndex = 0;
let currentType = "units";

const data = {
  units: [
    { img: "../../Assets/Images/Beds/Modern-Beds/Headboard.jpg", title: "Headboard", desc: "BA stylish and functional back panel designed to provide comfortable support while sitting, while also enhancing the overall look of your bed with modern finishes and elegant design elements." },
    
    { img: "../../Assets/Images/Beds/Modern-Beds/Storage Unit.jpg", title: "Bedside Storage Unit", desc: "A compact and functional storage unit placed beside the bed, designed to keep everyday essentials organized and easily accessible while enhancing the overall convenience and style of your bedroom space." },
    
    { img: "../../Assets/Images/Beds/Modern-Beds/Hydraulic Storage System.jpg", title: "Hydraulic Storage System", desc: "An advanced lift-up storage system that allows easy access to spacious compartments beneath the bed, providing efficient storage while maintaining a clean, organized, and modern bedroom environment." },

    { img: "../../Assets/Images/Beds/Modern-Beds/Bed Frame Unit.jpg", title: "Bed Frame Unit", desc: "The bed frame unit forms the core structure of the bed, providing strength, stability, and support while ensuring durability and maintaining the overall shape and design of the bed." },
    
  ],

  materials: [
    { img: "../../Assets/Images/Laminates sheets.jpg", title: "Laminate", desc: "Laminate is a durable surface finish applied to bed panels, offering resistance to scratches, moisture, and stains while enhancing appearance with a wide range of colors, textures, and modern designs." },

    { img: "../../Assets/Images/Beds/MDF (Medium Density Fiberboard).jpg", title: "MDF (Medium Density Fiberboard)", desc: "MDF is a smooth, engineered wood material ideal for modern bed designs, offering uniform surface, affordability, and excellent finish compatibility." },

    { img: "../../Assets/Images/Beds/Upholstery.jpg", title: "Upholstery (Fabric / Leatherette)", desc: "Upholstery in fabric or leatherette adds softness and comfort to headboards, enhancing visual appeal while offering a luxurious feel with various textures, colors, and finishes." },
  ]
};

/* ------------------------ LOAD IMAGES ------------------------ */
function loadImages(type) {
  track.innerHTML = "";
  currentIndex = 0;

  data[type].forEach(item => {
    track.innerHTML += `
      <div class="expertise-card">
        <img src="${item.img}" alt="">
        <div class="overlay-box">
          <h2>${item.title}</h2>
          <p>${item.desc}</p>
        </div>
      </div>
    `;
  });

  updateSlider();
}

/* ------------------------ RESPONSIVE SETTINGS ------------------------ */
function getVisibleCards() {
  if (window.innerWidth <= 768) return 1;   // mobile
  if (window.innerWidth <= 1024) return 2;  // tablet
  return 3;                                 // desktop
}

function updateSlider() {
  const cards = document.querySelectorAll(".expertise-card");
  if (!cards.length) return;

  const cardWidth = cards[0].offsetWidth;
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

/* ------------------------ ARROW NAVIGATION ------------------------ */
rightArrow.addEventListener("click", () => {
  const visibleCards = getVisibleCards();
  if (currentIndex < data[currentType].length - visibleCards) {
    currentIndex++;
    updateSlider();
  }
});

leftArrow.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

/* ------------------------ TOGGLE BUTTONS ------------------------ */
toggleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".toggle-btn.active").classList.remove("active");
    btn.classList.add("active");

    currentType = btn.dataset.type;
    loadImages(currentType);
  });
});

/* ------------------------ LOAD DEFAULT ------------------------ */
loadImages("units");

/* ------------------------ RESIZE FIX ------------------------ */
window.addEventListener("resize", () => {
  updateSlider();
});






/* =========================================================
   FIND STORE BOOK CONSULT BUTTON
========================================================= */

document.querySelectorAll(".open-consult").forEach(btn => {
  btn.addEventListener("click", () => {
    consultModal.classList.add("active");
    toggleScrollLock(true);
  });
});
/* =========================================================
   FIND STORE BOOK CONSULT BUTTON======ENDS----------------
========================================================= */




/* =========================================================
   FAQ SECTION START
========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    // Close all other FAQs
    faqItems.forEach(faq => {
      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    // Toggle current FAQ
    item.classList.toggle("active");
  });
});






function subscribeNewsletter() {
  const email = document.getElementById("newsletterEmail").value;

  if (email === "") {
    alert("Please enter your email address");
  } else {
    alert("Thank you for subscribing!");
    document.getElementById("newsletterEmail").value = "";
  }
}










/* ---------------- HAMBURGER SIDE NAV ---------------- */
const hamburger = document.getElementById("hamburger");
const sideNav = document.getElementById("sideNav");
const sideClose = document.getElementById("sideClose"); // Cross button

// Open/Close side nav with hamburger
hamburger.addEventListener("click", () => {
  sideNav.classList.toggle("active");
  hamburger.classList.toggle("active"); // optional animation for hamburger
});

// Close side nav with cross button
sideClose.addEventListener("click", () => {
  sideNav.classList.remove("active");
  hamburger.classList.remove("active");
});

// Close side nav when clicking outside
document.addEventListener("click", (e) => {
  if (!sideNav.contains(e.target) && !hamburger.contains(e.target)) {
    sideNav.classList.remove("active");
    hamburger.classList.remove("active");
  }
});

// Side menu dropdown toggle
const sideDropdowns = document.querySelectorAll("#sideNav .dropdown > a");

sideDropdowns.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent default anchor behavior
    const parent = link.parentElement;

    // Toggle this dropdown
    parent.classList.toggle("active");

    // Optionally, close other dropdowns
    sideDropdowns.forEach(otherLink => {
      if (otherLink !== link) {
        otherLink.parentElement.classList.remove("active");
      }
    });
  });
});