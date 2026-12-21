window.INDEV_CONFIG = window.INDEV_CONFIG || {
  // Confirm this mailbox exists or change it before launch.
  contactEmail: "hello@indevtech.co.za"
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const email = window.INDEV_CONFIG.contactEmail;
  const emailLink = document.getElementById("contact-email");
  const note = document.getElementById("contact-note");
  if (emailLink && email) {
    emailLink.href = `mailto:${email}?subject=${encodeURIComponent("Project enquiry for Indev Technologies")}`;
    if (note) note.textContent = `Email: ${email}`;
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Interactive 3-photo team gallery
  const teamPhotos = [
    {
      src: "assets/portrait-studio.jpg",
      alt: "Bayanda Prince Ntuli — Studio portrait"
    },
    {
      src: "assets/portrait-terrace.jpg",
      alt: "Bayanda Prince Ntuli — Outdoor portrait"
    },
    {
      src: "assets/portrait-event.jpg",
      alt: "Bayanda Prince Ntuli — Event portrait"
    }
  ];

  const galleryContainer = document.querySelector("[data-gallery]");
  const activePhotoEl = document.getElementById("team-active-photo");
  const modalPhotoEl = document.querySelector(".resume-person img");
  const counterEl = document.getElementById("gallery-counter");
  const dotEls = Array.from(document.querySelectorAll(".gallery-dot"));
  const prevBtn = document.querySelector(".gallery-prev");
  const nextBtn = document.querySelector(".gallery-next");

  let currentPhotoIndex = 0;

  function renderTeamPhoto(index) {
    currentPhotoIndex = (index + teamPhotos.length) % teamPhotos.length;
    const item = teamPhotos[currentPhotoIndex];

    if (galleryContainer) {
      galleryContainer.classList.add("is-fading");
    }

    window.setTimeout(() => {
      if (activePhotoEl) {
        activePhotoEl.src = item.src;
        activePhotoEl.alt = item.alt;
      }
      if (modalPhotoEl) {
        modalPhotoEl.src = item.src;
        modalPhotoEl.alt = item.alt;
      }
      if (counterEl) {
        counterEl.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(teamPhotos.length).padStart(2, "0")}`;
      }
      dotEls.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentPhotoIndex);
      });
      if (galleryContainer) {
        galleryContainer.classList.remove("is-fading");
      }
    }, 110);
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderTeamPhoto(currentPhotoIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderTeamPhoto(currentPhotoIndex + 1));
  }

  dotEls.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIdx = Number(dot.dataset.index);
      if (!Number.isNaN(targetIdx)) {
        renderTeamPhoto(targetIdx);
      }
    });
  });

  // Profile & CV modal controls
  const resumeModal = document.getElementById("resume-modal");
  const openResumeBtn = document.getElementById("open-resume");
  const closeResumeBtn = document.getElementById("close-resume");

  if (resumeModal && openResumeBtn && closeResumeBtn) {
    openResumeBtn.addEventListener("click", () => resumeModal.showModal());
    closeResumeBtn.addEventListener("click", () => resumeModal.close());
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) resumeModal.close();
    });
  }
});
document.addEventListener('DOMContentLoaded',()=>{
 const videos=document.querySelectorAll('#films video');
 videos.forEach(v=>v.onplay=()=>videos.forEach(other=>{if(other!==v)other.pause()}));
 if(Date.now()>=Date.parse('2027-01-01T00:00:00+02:00')){
 document.querySelectorAll('.season').forEach(e=>e.remove());
 document.querySelector('.offer').style.display='block';
 }
});
