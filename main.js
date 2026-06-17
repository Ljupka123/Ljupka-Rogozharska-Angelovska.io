window.addEventListener("DOMContentLoaded", () => {

  const year = document.getElementById("current-year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const menuItems = document.querySelectorAll(".menu-item");
  const popupOverlay = document.getElementById("popupOverlay");
  const popupTitle = document.getElementById("popupTitle");
  const popupClose = document.getElementById("popupClose");
  const popupSections = document.querySelectorAll(".popup-section");
  const popupModal = document.querySelector(".popup-modal");
  const mainLogo = document.querySelector(".logo");
  const footerLogo = document.querySelector(".footer-bottom img");
  const toggleBtn = document.querySelector(".toggle");
  
  const headerLightLogo = "img/mainlogo.svg";
  const footerLightLogo = "img/footerlogo.svg";
  const darkLogo = "img/logodark.svg";


  function setActiveMenuItem(section) {
    menuItems.forEach(btn => {
      if (btn.dataset.section === section) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }


  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    if (mainLogo) mainLogo.src = darkLogo;
    if (footerLogo) footerLogo.src = darkLogo;
  } else {
    if (mainLogo) mainLogo.src = headerLightLogo;
    if (footerLogo) footerLogo.src = footerLightLogo;
  }

  function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    
    if (mainLogo) mainLogo.src = isDark ? darkLogo : headerLightLogo;
    if (footerLogo) footerLogo.src = isDark ? darkLogo : footerLightLogo;
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleTheme);
  }


  if (mainLogo) {
    mainLogo.addEventListener("click", () => {
      mainLogo.classList.add("clicked");
      setTimeout(() => mainLogo.classList.remove("clicked"), 600);
      
      closePopup(); 
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveMenuItem("home");
    });
  }

  const sectionTitles = {
    home: { title: "Hello", color: "#FFB6C1" },
    about: { title: "My Story", color: "#B4E7CE" },
    skills: { title: "Tech Stack", color: "#FFDAB9" },
    creations: { title: "Projects", color: "#111111" },
    contact: { title: "Contact", color: "#FFE5B4" }
  };

  const popupThemes = {
    home: "home-theme",
    about: "about-theme",
    skills: "skills-theme",
    creations: "creations-theme",
    contact: "contact-theme"
  };


  function openPopup(section) {
    const data = sectionTitles[section];
    if (!data) return;

    popupTitle.textContent = data.title;
    document.documentElement.style.setProperty("--popup-color", data.color);
    
    popupModal.classList.remove("home-theme", "about-theme", "skills-theme", "creations-theme", "contact-theme");
    popupModal.classList.add(popupThemes[section]);

    popupSections.forEach(sec => sec.classList.remove("active"));
    const active = document.getElementById(`${section}-section`);
    if (active) active.classList.add("active");

    popupOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; 
  }
function closePopup() {
    if (!popupOverlay.classList.contains("active")) return;

    const contactForm = document.getElementById('portfolio-form');
    const submitBtn = document.getElementById('form-submit-button');

    if (contactForm) {
      contactForm.reset(); 

      const formGroups = contactForm.querySelectorAll('.form-group');
      formGroups.forEach(group => {
        group.classList.remove('invalid');
      });


      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = "Send Message";
        submitBtn.style.background = ""; 
      }
    }
  

    popupOverlay.classList.remove("active");
    document.body.style.overflow = ""; 
    popupModal.classList.remove("home-theme", "about-theme", "skills-theme", "creations-theme", "contact-theme");
  }

  menuItems.forEach(item => {
    item.addEventListener("click", function () {
      const section = this.dataset.section;
      setActiveMenuItem(section);

      if (section === "home") {
        closePopup();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      openPopup(section);
    });
  });

  

  const aboutCtaBtn = document.querySelector('.about-btn');
  if (aboutCtaBtn) {
    aboutCtaBtn.addEventListener('click', () => {
      openPopup('contact');
      setActiveMenuItem('contact');
    });
  }


  const footerExploreLinks = document.querySelectorAll('.footer-col button[data-section]');
  footerExploreLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      openPopup(section);
      setActiveMenuItem(section);
    });
  });


  if (popupClose) {
    popupClose.addEventListener("click", (e) => {
      e.preventDefault();
      closePopup();
    });
  }

  popupOverlay?.addEventListener("click", (e) => {
    if (e.target === popupOverlay) closePopup();
  });


  const contactForm = document.getElementById('portfolio-form');
  const submitBtn = document.getElementById('form-submit-button');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');

  function validateInputs() {
    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

  
    const isNameValid = nameVal.length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    const isMessageValid = messageVal.length >= 10;

    
    if (nameVal.length > 0 && !isNameValid) {
      nameInput.parentElement.classList.add('invalid');
    } else {
      nameInput.parentElement.classList.remove('invalid');
    }

    if (emailVal.length > 0 && !isEmailValid) {
      emailInput.parentElement.classList.add('invalid');
    } else {
      emailInput.parentElement.classList.remove('invalid');
    }

    if (messageVal.length > 0 && !isMessageValid) {
      messageInput.parentElement.classList.add('invalid');
    } else {
      messageInput.parentElement.classList.remove('invalid');
    }


    if (isNameValid && isEmailValid && isMessageValid) {
      submitBtn.disabled = false;
    } else {
      submitBtn.disabled = true;
    }
  }

  if (contactForm) {
   
    nameInput.addEventListener('input', validateInputs);
    emailInput.addEventListener('input', validateInputs);
    messageInput.addEventListener('input', validateInputs);

    
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(contactForm);
      submitBtn.innerText = "Sending...";
      submitBtn.disabled = true;

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          submitBtn.innerText = "Message Sent! ✓";
          submitBtn.style.background = "#B4E7CE";
          contactForm.reset();
          validateInputs(); 
          
          setTimeout(() => {
            closePopup();
            submitBtn.innerText = "Send Message";
            submitBtn.style.background = ""; 
          }, 2500);
        } else {
          throw new Error("Failed");
        }
      } catch (err) {
        submitBtn.innerText = "Oops! Try again.";
        submitBtn.disabled = false;
      }
    });
  }


  const caseTemplates = {
    theinnercircle: document.querySelector("#project1-case"),
    siiwithin: document.querySelector("#project2-case"),
    harmonyheights: document.querySelector("#project3-case"),
    jobhive: document.querySelector("#project4-case"),
    budgify: document.querySelector("#project5-case")
  };

  function openCaseStudy(type) {
    const template = caseTemplates[type];
    const caseOverlay = document.getElementById("caseOverlay");
    const caseContent = document.getElementById("caseContent");

    if (!template || !caseContent || !caseOverlay) return;

    caseContent.innerHTML = template.innerHTML;
    caseOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeCaseStudy() {
    const caseOverlay = document.getElementById("caseOverlay");
    const caseContent = document.getElementById("caseContent");

    if (!caseOverlay || !caseOverlay.classList.contains("active")) return;

    caseOverlay.classList.remove("active");
    
    setTimeout(() => {
      caseContent.innerHTML = "";
    }, 300);

    if (!popupOverlay.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".secondary-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation(); 
      const type = btn.dataset.case;
      openCaseStudy(type);
    });
  });


  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closePopup();
      closeCaseStudy();
      
      const lightbox = document.getElementById("imgLightbox");
      if(lightbox) {
          lightbox.classList.remove("active");
          document.body.style.overflow = "";
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("case-close") || e.target.closest(".case-close")) {
      closeCaseStudy();
    }
    if (e.target.id === "caseOverlay") {
      closeCaseStudy();
    }
  });

  const slider = document.getElementById("projectsSlider");
  const nextBtn = document.getElementById("projectsNext");
  const prevBtn = document.getElementById("projectsPrev");

  if (slider && nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      slider.scrollBy({ left: 400, behavior: "smooth" });
    });

    prevBtn.addEventListener("click", () => {
      slider.scrollBy({ left: -400, behavior: "smooth" });
    });
  }


  const lightbox = document.getElementById("imgLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.querySelector(".img-lightbox-close");

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".code-img");

    if (img) {
      lightbox.classList.add("active");
      lightboxImg.src = img.src;
      document.body.style.overflow = "hidden"; 
    }

    if (e.target === closeBtn || e.target === lightbox) {
      lightbox.classList.remove("active");
      lightboxImg.src = "";
     
      if (!popupOverlay.classList.contains("active") && !document.getElementById("caseOverlay").classList.contains("active")) {
        document.body.style.overflow = "";
      }
    }
  });


  const particleContainer = document.querySelector(".particles");
  if (!particleContainer) return;

  const colors = ["#FFB6C1", "#B4E7CE", "#FFDAB9", "#C5B4E3", "#FFE5B4"];
  const particles = [];

  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    const size = 10 + Math.random() * 40;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];

    particleContainer.appendChild(p);
    particles.push({
      el: p, x, y,
      vx: -0.5 + Math.random(),
      vy: -0.5 + Math.random()
    });
  }

  function animateParticles() {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -50) p.x = window.innerWidth + 50;
      if (p.x > window.innerWidth + 50) p.x = -50;
      if (p.y < -50) p.y = window.innerHeight + 50;
      if (p.y > window.innerHeight + 50) p.y = -50;

      p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
    });
    requestAnimationFrame(animateParticles);
  }

  animateParticles();
});