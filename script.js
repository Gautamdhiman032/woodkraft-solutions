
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
  { label: "Straight Kitchen", url: "All kitchen seperate page/Straight Kitchen/straightkitchen.html" },
  { label: "L Shape Kitchen", url: "All kitchen seperate page/L-shape kitchen/L-shape kitchen.html" },
  { label: "U Shape Kitchen", url: "All kitchen seperate page/U-Shape Kitchen/U-shape.html" },
  { label: "C Shape Kitchen", url: "All kitchen seperate page/C-Shape-Kitchen/C-shape.html" },
  { label: "Parallel Kitchen", url: "All kitchen seperate page/Parallel-Kitchen/parallel.html" },
  { label: "Island Kitchen", url: "All kitchen seperate page/Island Kitchen/Island.html" },

  { label: "Sliding Wardrobes", url: "All Wardrobes seperate page/Sliding Wardrobes/sliding.html" },
  { label: "Hinged Wardrobes", url: "All Wardrobes seperate page/Hinged Wardrobes/Hinged.html" },
  { label: "Walk-in Wardrobes", url: "All Wardrobes seperate page/Walk-in Wardrobes/walk-in.html" },

  { label: "Modern Beds", url: "All Beds seperate page/Modern-Beds/Modern.html" },
  { label: "Classical Beds", url: "All Beds seperate page/Classical-Beds/classical.html" },

  { label: "Custom Design", url: "Custom-Button/custom-btn.html" },
  { label: "About Us", url: "About/about.html" },
  { label: "Accessories", url: "Accessories/accessories.html" },
  { label: "Our Work", url: "Our Work/work.html" },
  { label: "Privacy Policy", url: "Privacy Policy/privacy.html" },
  { label: "Term of Services", url: "Term and Services/term.html" },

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
   SIDE NAV SEARCH (MOBILE/TABLET)
========================================================= */



/* =========================================================
FOR RESPONSIVE SITE HAMBURGER SIDE NAV------ START----------
========================================================= */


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
/* =========================================================
FOR RESPONSIVE SITE HAMBURGER SIDE NAV------ START----------
========================================================= */


/* =========================================================
   FIRST SECTION START----------------
========================================================= */
const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

const next = document.querySelector(".right");
const prev = document.querySelector(".left");

let index = 0;
const total = slide.length;


/* MOVE SLIDE */

function showSlide(i) {

  if (i >= total) {
    index = 0;
  }
  else if (i < 0) {
    index = total - 1;
  }
  else {
    index = i;
  }

  slides.style.transform = `translateX(-${index * 100}%)`;
}


/* NEXT */

next.addEventListener("click", () => {
  showSlide(index + 1);
});


/* PREV */

prev.addEventListener("click", () => {
  showSlide(index - 1);
});


/* AUTO SLIDE */

setInterval(() => {
  showSlide(index + 1);
}, 4000);




/* =========================================================
   INNER FORM  SECTION
========================================================= */

/* HERO FORM VALIDATION */

const heroForm = document.getElementById("heroForm");
const heroPhone = document.getElementById("heroPhone");
const heroPhoneError = document.getElementById("heroPhoneError");
const notification = document.getElementById("formNotification");

/* VALIDATE INDIAN PHONE */

function isValidIndianPhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}

/* INPUT VALIDATION */

heroPhone.addEventListener("input", () => {

  heroPhone.value = heroPhone.value.replace(/\D/g, '');

  if (heroPhone.value.length === 0) {
    heroPhoneError.textContent = "";
    return;
  }

  if (!isValidIndianPhone(heroPhone.value)) {
    heroPhoneError.textContent = "Enter a valid mobile number";
  } else {
    heroPhoneError.textContent = "";
  }

});

/* FORM SUBMIT */

heroForm.addEventListener("submit", function (e) {

  e.preventDefault();

  if (!isValidIndianPhone(heroPhone.value)) {
    heroPhoneError.textContent = "Enter a valid mobile number";
    return;
  }

  const formData = new FormData(heroForm);

  fetch(heroForm.action, {
    method: "POST",
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
    .then(response => {

      if (response.ok) {

        heroForm.reset();

        showNotification("Thank you! Our team will contact you soon.");

      } else {
        showNotification("Something went wrong. Please try again.");
      }

    })
    .catch(() => {
      showNotification("Submission failed.");
    });

});


/* SHOW NOTIFICATION */

function showNotification(message) {

  notification.textContent = message;

  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 4000);

}

/* =========================================================
   FIRST SECTION END-----
========================================================= */






/* =========================================================
  ABOUT ACCODINGO SECTION (THIRD SECTION) START------------
========================================================= */
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach(item => {

  const header = item.querySelector(".accordion-header");

  header.addEventListener("click", () => {

    accordionItems.forEach(i => {
      if (i !== item) {
        i.classList.remove("active");
      }
    });

    item.classList.toggle("active");

  });

});
/* =========================================================
  ABOUT ACCODINGO SECTION (THIRD SECTION) END------------
========================================================= */





/* =========================================================
   EXPERTISE GALLERY (RESPONSIVE) START-----------
========================================================= */

const track = document.getElementById("expertiseTrack");
const toggleButtons = document.querySelectorAll(".toggle-btn");
const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");

let currentIndex = 0;
let currentType = "units";

const data = {
  units: [
    { img: "Assets/Images/Tall Unit Home.avif", title: "Tall Unit", desc: "Tall units in modular kitchens are floor-to-ceiling cabinets, providing ample storage for appliances like ovens or refrigerators. They’re ideal for those who need more storage space or have high ceilings. " },

    { img: "Assets/Images/Crockery Unit Home.avif", title: "Crockery Unit", desc: "Designed specifically to store and display dishes and glassware, often featuring glass doors to showcase the best pieces. This unit not only organizes your crockery but also adds an aesthetic appeal to your kitchen." },

    { img: "Assets/Images/Wall Unit Home.avif", title: "Wall Unit", desc: "Innovative solutions for corner cabinets, using a system of pivoting and sliding shelves to maximize space and accessibility in hard-to-reach areas. They ensure every inch of your cabinet space is efficiently used." },

    { img: "Assets/Images/Magic Corners Home.avif", title: "Magic Corners Unit", desc: "Innovative solutions for corner cabinets, using a system of pivoting and sliding shelves to maximize space and accessibility in hard-to-reach areas. They ensure every inch of your cabinet space is efficiently used." },

    { img: "Assets/Images/Base Unit Home.avif", title: "Base Unit", desc: "Are the lower cabinets, which can be customized with drawers, shelves, or pull-out baskets for easy access and organization. These units are crucial for storing larger items like pots, pans and small appliances." },
  ],
  materials: [
    { img: "Assets/Images/BWD.avif", title: "BWD Grade Plywood ", desc: "Tested as per IS 303 standards. High water resistance, tested for 3 cycles of 8 hours in 100 degrees. Seamless finish & shutter bending limited to below 4 mm through our meticulous process." },

    { img: "Assets/Images/HDF-HMR.avif", title: "HDF-HMR", desc: "Provides superior strength and high moisture resistant with high density fiber board with > 800 kg/m3 density. Robust load capacity & evenly finished smooth surfaces for perfect finish." },

    { img: "Assets/Images/laminate.avif", title: "Laminate & Acrylic", desc: "Weight uniformity & minimal shutter bending due to 1 mm laminates pasted both at the back and front of the ply. High water resistance & fast bond curing pasted with high moisture-resistant Henkel D3 German glue & imported edge bands." },

    { img: "Assets/Images/PU.avif", title: "PU & Glorious glass", desc: "Made with Emporio PU Paint, Imported formulation from Italy. Provides eat & scratch-resistant. Film hardness on par with automobile paints. Multiple colours availability with over 200+ RAL colour options." }
  ]
};

/* ------------ LOAD IMAGES --------------- */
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

/* -------------- RESPONSIVE SETTINGS ------------------- */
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

/* ------------------ ARROW NAVIGATION --------------------- */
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

/* -------------- TOGGLE BUTTONS ----------------- */
toggleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".toggle-btn.active").classList.remove("active");
    btn.classList.add("active");

    currentType = btn.dataset.type;
    loadImages(currentType);
  });
});

/* --------- LOAD DEFAULT ----------- */
loadImages("units");

/* ------------- RESIZE FIX --------------- */
window.addEventListener("resize", () => {
  updateSlider();
});


/* =========================================================
   EXPERTISE GALLERY (RESPONSIVE) END-----------
========================================================= */


/* =========================================================
   WHY WE CHOOSE WOODKRAFT & SOLUTIONS SECTION'S STARTS----
========================================================= */
const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      const counter = entry.target;
      const target = +counter.getAttribute("data-target");

      const duration = 2000;
      const startTime = performance.now();

      const easeOut = (t) => 1 - Math.pow(1 - t, 3);

      const updateCounter = (currentTime) => {

        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = easeOut(progress);

        const value = Math.floor(easedProgress * target);

        if (target === 500 || target === 100) {
          counter.innerText = value + "+";
        } else {
          counter.innerText = value;
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = (target === 500 || target === 100) ? target + "+" : target;
        }

      };

      requestAnimationFrame(updateCounter);
      observer.unobserve(counter);

    }

  });
}, { threshold: 0.6 });

counters.forEach(counter => {
  observer.observe(counter);
});
/* =========================================================
   WHY WE CHOOSE WOODKRAFT & SOLUTIONS SECTION'S END----
========================================================= */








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
FAQ SECTION START------------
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

/* =========================================================
FAQ SECTION END----------
========================================================= */

