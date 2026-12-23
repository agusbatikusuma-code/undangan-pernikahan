
/* =========================================
   AGUS BATI & AYU MULYANI
   WEDDING INVITATION JAVASCRIPT
========================================= */


/* =========================================
   1. WEDDING DATA
========================================= */

const wedding = {
  bride: "Agus Bati",
  groom: "Ayu Mulyani",

  dateISO: "2026-12-20T09:00:00+08:00",

  bank: "1234567890",
  bankName: "I Wayan Agus Bati Kusuma",

  mapsUrl: "https://maps.google.com/?q=lokasi+acara+pernikahan"
};


/* =========================================
   2. ELEMENT SELECTOR
========================================= */

const $ = (id) => document.getElementById(id);


/* =========================================
   3. GUEST NAME FROM URL
========================================= */

const params = new URLSearchParams(window.location.search);

const guest = params.get("to");

if ($("guestName")) {
  $("guestName").textContent = guest
    ? decodeURIComponent(guest.replace(/\+/g, " "))
    : "Tamu Undangan";
}


/* =========================================
   4. OPEN INVITATION
========================================= */

document.body.classList.add("locked");

const openButton = $("openInvitation");
const opening = $("opening");
const invitation = $("invitation");

if (openButton) {
  openButton.addEventListener("click", async () => {

    opening.classList.add("closing");

    document.body.classList.remove("locked");

    invitation.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    // Play music after user interaction
    const music = $("weddingMusic");

    if (music) {
      try {
        await music.play();

        $("musicToggle")?.classList.add("playing");

      } catch (error) {
        console.log("Musik belum dapat diputar:", error);
      }
    }

    setTimeout(() => {
      opening.style.display = "none";
    }, 750);

  });
}


/* =========================================
   5. OPENING SLIDESHOW
========================================= */

function startSlideshow(slideSelector, dotSelector = null) {

  const slides = document.querySelectorAll(slideSelector);
  const dots = dotSelector
    ? document.querySelectorAll(dotSelector)
    : [];

  if (!slides.length) return;

  let current = 0;

  function showSlide(index) {

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    current = index;
  }

  function nextSlide() {
    const next = (current + 1) % slides.length;
    showSlide(next);
  }

  setInterval(nextSlide, 5000);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

}

startSlideshow(".opening-slide");

startSlideshow(
  ".hero-slide",
  "#heroDots button"
);


/* =========================================
   6. COUNTDOWN
========================================= */

function updateCountdown() {

  const weddingDate = new Date(wedding.dateISO).getTime();
  const now = Date.now();

  const difference = weddingDate - now;

  if (difference <= 0) {

    if ($("countdown")) {
      $("countdown").innerHTML = `
        <div class="countdown-finished">
          <strong>HARI BAHAGIA</strong>
          <span>TERIMA KASIH TELAH MENJADI BAGIAN DARI KISAH KAMI</span>
        </div>
      `;
    }

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  if ($("days")) $("days").textContent = String(days).padStart(2, "0");

  if ($("hours")) $("hours").textContent = String(hours).padStart(2, "0");

  if ($("minutes")) $("minutes").textContent = String(minutes).padStart(2, "0");

  if ($("seconds")) $("seconds").textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================================
   7. MOBILE NAVIGATION
========================================= */

const menuToggle = $("menuToggle");
const navLinks = $("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });

  });

}


/* =========================================
   8. GALLERY LIGHTBOX
========================================= */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = $("lightbox");
const lightboxImage = $("lightboxImage");
const lightboxClose = $("lightboxClose");

galleryItems.forEach(item => {

  item.addEventListener("click", () => {

    const fullImage = item.dataset.full;

    if (!fullImage || !lightbox || !lightboxImage) return;

    lightboxImage.src = fullImage;

    lightbox.classList.remove("hidden");

    document.body.classList.add("locked");

  });

});

function closeLightbox() {

  if (!lightbox) return;

  lightbox.classList.add("hidden");

  document.body.classList.remove("locked");

  if (lightboxImage) {
    lightboxImage.src = "";
  }

}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {

  lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

}

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeLightbox();
  }

});


/* =========================================
   9. COPY BANK ACCOUNT
========================================= */

const copyButton = $("copyAccount");

if (copyButton) {

  copyButton.addEventListener("click", async () => {

    try {

      await navigator.clipboard.writeText(wedding.bank);

      copyButton.textContent = "COPIED ✓";

      setTimeout(() => {
        copyButton.textContent = "COPY ACCOUNT NUMBER";
      }, 2000);

    } catch (error) {

      alert("Nomor rekening: " + wedding.bank);

    }

  });

}


/* =========================================
   10. WEDDING MUSIC
========================================= */

const music = $("weddingMusic");
const musicToggle = $("musicToggle");

if (music && musicToggle) {

  musicToggle.addEventListener("click", async () => {

    if (music.paused) {

      try {

        await music.play();

        musicToggle.classList.add("playing");

      } catch (error) {

        alert("Musik belum dapat diputar. Periksa file musik.");

      }

    } else {

      music.pause();

      musicToggle.classList.remove("playing");

    }

  });

  music.addEventListener("pause", () => {
    musicToggle.classList.remove("playing");
  });

  music.addEventListener("play", () => {
    musicToggle.classList.add("playing");
  });

}


/* =========================================
   11. RSVP LOCAL STORAGE
========================================= */

const rsvpForm = $("rsvpForm");
const wishesContainer = $("wishes");

function getWishes() {

  try {

    return JSON.parse(
      localStorage.getItem("weddingWishes") || "[]"
    );

  } catch (error) {

    return [];

  }

}

function saveWishes(wishes) {

  localStorage.setItem(
    "weddingWishes",
    JSON.stringify(wishes)
  );

}

function renderWishes() {

  if (!wishesContainer) return;

  const wishes = getWishes();

  wishesContainer.innerHTML = "";

  wishes.slice().reverse().forEach(wish => {

    const item = document.createElement("div");

    item.className = "wish-item";

    const name = document.createElement("strong");
    name.textContent = wish.name;

    const attendance = document.createElement("small");
    attendance.textContent =
      " • " + wish.attendance + " • " + wish.guests + " orang";

    const message = document.createElement("p");
    message.textContent = wish.message || "Terima kasih atas undangannya.";

    item.appendChild(name);
    item.appendChild(attendance);
    item.appendChild(message);

    wishesContainer.appendChild(item);

  });

}

renderWishes();

if (rsvpForm) {

  rsvpForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const formData = new FormData(rsvpForm);

    const wish = {

      name: String(formData.get("name") || "").trim(),

      attendance: String(
        formData.get("attendance") || ""
      ),

      guests: String(
        formData.get("guests") || "1"
      ),

      message: String(
        formData.get("message") || ""
      ).trim(),

      createdAt: new Date().toISOString()

    };

    if (!wish.name || !wish.attendance) {

      alert("Mohon lengkapi nama dan konfirmasi kehadiran.");

      return;

    }

    const wishes = getWishes();

    wishes.push(wish);

    saveWishes(wishes);

    renderWishes();

    rsvpForm.reset();

    alert("Terima kasih! Ucapan berhasil disimpan.");

  });

}


/* =========================================
   12. CONSOLE INFORMATION
========================================= */

console.log(
  "%cAgus Bati & Ayu Mulyani",
  "color:#b99a6b;font-size:20px;font-family:serif;"
);

console.log("Wedding Invitation Website Loaded.");
