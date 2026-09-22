import * as THREE from "three";

// ===== COMPLETE FUNCTIONAL PORTFOLIO JAVASCRIPT =====

// Global Variables
let isDarkMode = false;
let typingSpeed = 50;
let currentTypingIndex = 0;

// Typing texts for the hero section
const typingTexts = [
  "Full Stack Developer",
  "Software Engineer",
  "Backend Specialist",
  "Problem Solver",
  "Tech Enthusiast",
  "AI-ML Enthusiast",
  "Devops Enthusiast",
];

// ===== INITIALIZATION =====
document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ Portfolio loaded successfully");
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  setupMobileMenu();
  setupSmoothScrolling();
  setupTypingAnimation();
  setupScrollAnimations();
  setup3DInteractions();
  setupProjectFilters();
  setupStatsCounter();
  setupContactForm();
  setupIntroVideoSequence();
  setupThemeSelector();
  setupBioToggle();
  setupNavbarScroll();
  setupPortfolioWorld();
  setupCertificationModals();
  setupCertificationShuffle();
  setupAchievementExpansion();
  setupBudgetCurrency();
  setupServiceFormSubmission();
  setupSkillShuffle();
  setupFillFormButtons();
}

// ===== SKILL SHUFFLE - Randomize skill order every 4 seconds =====
function setupSkillShuffle() {
  const skillCategories = document.querySelectorAll(".skill-category");
  
  if (skillCategories.length === 0) return;
  
  // Store original skill items for each category
  const categoryData = [];
  
  skillCategories.forEach((category, catIndex) => {
    const grid = category.querySelector(".skills-grid");
    if (!grid) return;
    
    const items = Array.from(grid.querySelectorAll(".skill-item"));
    if (items.length < 2) return;
    
    categoryData.push({
      grid: grid,
      items: items,
      catIndex: catIndex
    });
  });
  
  if (categoryData.length === 0) return;
  
  // Shuffle function
  function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
  
  // Shuffle all categories every 4 seconds
  setInterval(() => {
    categoryData.forEach((data) => {
      const shuffled = shuffleArray(data.items);
      
      // Animate out
      data.items.forEach((item, i) => {
        item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
        item.style.opacity = "0";
        item.style.transform = "translateY(10px) scale(0.9)";
      });
      
      // After fade out, reorder and fade in
      setTimeout(() => {
        // Clear grid
        data.grid.innerHTML = "";
        
        // Append shuffled items
        shuffled.forEach((item) => {
          data.grid.appendChild(item);
        });
        
        // Fade in
        shuffled.forEach((item, i) => {
          setTimeout(() => {
            item.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            item.style.opacity = "1";
            item.style.transform = "translateY(0) scale(1)";
          }, i * 30);
        });
        
        // Update items reference
        data.items = shuffled;
      }, 350);
    });
  }, 4000);
}

// ===== THREE.JS INTERACTIVE PORTFOLIO WORLD =====
function setupPortfolioWorld() {
  const map = document.getElementById("worldMap");
  const canvas = document.getElementById("worldCanvas");
  const prompt = document.getElementById("worldPrompt");
  if (!map || !canvas || !prompt) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x071525);
  scene.fog = new THREE.Fog(0x071525, 18, 48);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    prompt.textContent = "3D is unavailable on this device. Use the navigation above to explore.";
    map.classList.add("world-no-webgl");
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene.add(new THREE.HemisphereLight(0x9ce9ff, 0x102133, 2.2));
  const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
  keyLight.position.set(5, 12, 7);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), new THREE.MeshStandardMaterial({ color: 0x102b3e, metalness: 0.25, roughness: 0.72 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  const grid = new THREE.GridHelper(36, 36, 0x256b78, 0x1b4055);
  grid.position.y = 0.015;
  scene.add(grid);

  const worldRooms = [
    { key: "achievements", label: "Achievements", target: "achievements", position: [-10, -7], color: 0xf59e0b, icon: "★" },
    { key: "certifications", label: "Certificates", target: "certifications", position: [10, -7], color: 0x62d7d0, icon: "◆" },
    { key: "skills", label: "Skills", target: "skills", position: [-10, 7], color: 0x60a5fa, icon: "✦" },
    { key: "projects", label: "Projects", target: "projects", position: [10, 7], color: 0xf472b6, icon: "▣" },
  ];

  function makeLabel(text, color) {
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 512; labelCanvas.height = 128;
    const context = labelCanvas.getContext("2d");
    context.fillStyle = "rgba(7, 21, 37, 0.88)";
    if (context.roundRect) context.roundRect(4, 4, 504, 120, 22);
    else context.rect(4, 4, 504, 120);
    context.fill();
    context.fillStyle = `#${color.toString(16).padStart(6, "0")}`;
    context.font = "700 38px sans-serif";
    context.textAlign = "center";
    context.fillText(text, 256, 78);
    const texture = new THREE.CanvasTexture(labelCanvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
    sprite.scale.set(3.8, 0.95, 1);
    sprite.position.y = 2.65;
    return sprite;
  }

  const roomMeshes = [];
  worldRooms.forEach((room) => {
    const group = new THREE.Group();
    group.position.set(room.position[0], 0, room.position[1]);
    group.userData = room;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.25, 2.45, 0.45, 8), new THREE.MeshStandardMaterial({ color: room.color, emissive: room.color, emissiveIntensity: 0.2, metalness: 0.55, roughness: 0.3 }));
    base.castShadow = true;
    group.add(base);
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 1), new THREE.MeshStandardMaterial({ color: room.color, emissive: room.color, emissiveIntensity: 0.55, metalness: 0.25, roughness: 0.22 }));
    beacon.position.y = 1.5;
    beacon.castShadow = true;
    group.add(beacon);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.055, 10, 48), new THREE.MeshBasicMaterial({ color: room.color, transparent: true, opacity: 0.85 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.6;
    group.add(ring, makeLabel(`${room.icon}  ${room.label}`, room.color));
    scene.add(group);
    roomMeshes.push({ room, group, beacon, ring });
  });

  const avatar = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 1.1, 6, 12), new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x123f9a, emissiveIntensity: 0.25, roughness: 0.3 }));
  body.position.y = 1;
  body.castShadow = true;
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 10), new THREE.MeshStandardMaterial({ color: 0xbdfcff, emissive: 0x62d7d0, emissiveIntensity: 0.8, metalness: 0.5, roughness: 0.15 }));
  visor.scale.set(1, 0.65, 0.55); visor.position.set(0, 1.28, -0.42);
  avatar.add(body, visor);
  avatar.position.set(0, 0, 0);
  scene.add(avatar);

  const keys = new Set();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let nearbyRoom = null;
  let lastTime = performance.now();
  const enterRoom = (room) => { const target = document.getElementById(room.target); if (target) target.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const updateNearby = () => {
    let closest = null; let distance = Infinity;
    roomMeshes.forEach((item) => { const currentDistance = avatar.position.distanceTo(item.group.position); item.group.scale.lerp(new THREE.Vector3(currentDistance < 4.2 ? 1.16 : 1, currentDistance < 4.2 ? 1.16 : 1, currentDistance < 4.2 ? 1.16 : 1), 0.12); if (currentDistance < distance) { closest = item; distance = currentDistance; } });
    nearbyRoom = distance < 4.2 ? closest : null;
    prompt.textContent = nearbyRoom ? `${nearbyRoom.room.label} nearby - press E or click to explore` : "Click the world, then use WASD to move";
  };
  const move = (direction) => { keys.add(direction); setTimeout(() => keys.delete(direction), 140); };
  const handleKey = (event, active) => { const direction = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" }[event.key]; if (direction) { event.preventDefault(); active ? keys.add(direction) : keys.delete(direction); } if (active && event.key.toLowerCase() === "e" && nearbyRoom) enterRoom(nearbyRoom.room); };
  window.addEventListener("keydown", (event) => handleKey(event, true));
  window.addEventListener("keyup", (event) => handleKey(event, false));
  document.querySelectorAll("[data-world-direction]").forEach((button) => button.addEventListener("pointerdown", () => move(button.dataset.worldDirection)));
  map.addEventListener("click", (event) => { const rect = canvas.getBoundingClientRect(); pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1; pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1; raycaster.setFromCamera(pointer, camera); const hit = raycaster.intersectObjects(roomMeshes.map((item) => item.beacon), false)[0]; if (hit) enterRoom(roomMeshes.find((item) => item.beacon === hit.object).room); map.focus(); });

  function resize() { const width = map.clientWidth; const height = map.clientHeight; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); }
  function animate(now) {
    const delta = Math.min((now - lastTime) / 1000, 0.05); lastTime = now;
    const velocity = 5.5 * delta;
    if (keys.has("up")) avatar.position.z -= velocity; if (keys.has("down")) avatar.position.z += velocity; if (keys.has("left")) avatar.position.x -= velocity; if (keys.has("right")) avatar.position.x += velocity;
    avatar.position.x = THREE.MathUtils.clamp(avatar.position.x, -15, 15); avatar.position.z = THREE.MathUtils.clamp(avatar.position.z, -13, 13);
    if (keys.size) { body.rotation.z = Math.sin(now * 0.018) * 0.05; avatar.rotation.y = keys.has("left") ? Math.PI / 2 : keys.has("right") ? -Math.PI / 2 : avatar.rotation.y; }
    roomMeshes.forEach(({ beacon, ring }, index) => { if (!reducedMotion) { beacon.rotation.y += delta * (0.7 + index * 0.08); ring.rotation.z += delta * 0.6; beacon.position.y = 1.5 + Math.sin(now * 0.002 + index) * 0.18; } });
    const desiredCamera = new THREE.Vector3(avatar.position.x, 11, avatar.position.z + 14); camera.position.lerp(desiredCamera, 0.08); camera.lookAt(avatar.position.x, 0, avatar.position.z);
    updateNearby(); renderer.render(scene, camera); requestAnimationFrame(animate);
  }
  resize(); window.addEventListener("resize", resize); requestAnimationFrame(animate);
}

// ===== FILL FORM BUTTONS =====
function setupFillFormButtons() {
  // The Get Started buttons already use openServiceModal which scrolls to contact
  // Now we also add a "Fill Form" button to each freelance card
  const freelanceCards = document.querySelectorAll(".freelance-card");
  
  freelanceCards.forEach((card) => {
    const serviceBtn = card.querySelector(".service-hire-btn");
    if (!serviceBtn) return;
    
    const service = serviceBtn.getAttribute("data-service") || serviceBtn.textContent.trim();
    
    // Add a "Fill Form" button next to Get Started
    const fillFormBtn = document.createElement("button");
    fillFormBtn.className = "service-hire-btn fill-form-btn";
    fillFormBtn.setAttribute("data-service", service);
    fillFormBtn.textContent = "Fill Form";
    fillFormBtn.style.marginTop = "8px";
    fillFormBtn.style.background = "linear-gradient(135deg, #10b981, #059669)";
    fillFormBtn.style.color = "white";
    fillFormBtn.style.border = "none";
    fillFormBtn.style.padding = "10px 20px";
    fillFormBtn.style.borderRadius = "8px";
    fillFormBtn.style.fontWeight = "600";
    fillFormBtn.style.cursor = "pointer";
    fillFormBtn.style.transition = "all 0.3s ease";
    
    fillFormBtn.addEventListener("click", function() {
      openServiceModal(service);
    });
    
    // Insert after the Get Started button
    serviceBtn.parentNode.insertBefore(fillFormBtn, serviceBtn.nextSibling);
  });
}

// Get Started buttons use the onclick="openServiceModal('Service')" attribute
// in the HTML. The openServiceModal function redirects to the contact form
// and pre-selects the service, so we don't add duplicate event listeners.

// ===== GET STARTED BUTTONS =====
function setupGetStartedButtons() {
  // Intentionally empty - handled via openServiceModal onclick
}

function goToContactWithService(service) {
  // Scroll to contact section
  const contactSection = document.getElementById("contact");
  const navbar = document.getElementById("navbar");
  
  if (contactSection) {
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const targetPosition = contactSection.offsetTop - navbarHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
    
    // Pre-fill the subject field with the selected service
    setTimeout(() => {
      const subjectInput = document.getElementById("subject");
      if (subjectInput) {
        subjectInput.value = service;
        subjectInput.style.borderColor = "#2563eb";
        subjectInput.style.boxShadow = "0 0 0 4px rgba(37, 99, 235, 0.1)";
        
        // Highlight the field
        setTimeout(() => {
          subjectInput.style.borderColor = "";
          subjectInput.style.boxShadow = "";
        }, 2000);
      }
      
      // Also pre-fill name/email if available
      const nameInput = document.getElementById("name");
      if (nameInput) {
        nameInput.focus();
      }
    }, 800);
  }
}

// Global function for onclick (for backwards compatibility)
function openServiceModal(service) {
  const modal = document.getElementById("serviceModal");
  const serviceType = document.getElementById("serviceType");
  const title = document.getElementById("serviceModalTitle");
  if (!modal) return;

  if (serviceType) serviceType.value = service;
  if (title) title.textContent = `${service} Quote`;
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
  const firstField = document.getElementById("clientName");
  if (firstField) setTimeout(() => firstField.focus(), 150);
}

// ===== NAVIGATION =====
function setupNavigation() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");

  // Smooth scroll for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");

      // If it's an external/URL link (not an anchor), let the browser navigate normally
      if (!targetId.startsWith("#")) {
        return;
      }

      e.preventDefault();
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = targetSection.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Active nav link on scroll
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });
}

// ===== MOBILE MENU =====
function setupMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking on a link
    const navItems = navMenu.querySelectorAll(".nav-link");
    navItems.forEach((item) => {
      item.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }
}

// ===== SMOOTH SCROLLING =====
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navbar = document.getElementById("navbar");
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ===== TYPING ANIMATION =====
function setupTypingAnimation() {
  const typingElement = document.querySelector(".hero-subtitle");
  if (!typingElement) return;

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 2000;

  function type() {
    const currentText = typingTexts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeDelay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentText.length) {
      typeDelay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % typingTexts.length;
      typeDelay = 500;
    }

    setTimeout(type, typeDelay);
  }

  setTimeout(type, 1000);
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll("section").forEach((section) => {
    observer.observe(section);
  });

  // Observe project cards
  document.querySelectorAll(".project-card").forEach((card) => {
    observer.observe(card);
  });

  // Observe experience items
  document.querySelectorAll(".experience-item").forEach((item) => {
    observer.observe(item);
  });

  // Observe education items
  document.querySelectorAll(".education-item").forEach((item) => {
    observer.observe(item);
  });

  // Observe skill items for animation
  document.querySelectorAll(".skill-item").forEach((item, index) => {
    item.style.transitionDelay = `${index * 50}ms`;
    observer.observe(item);
  });
}

// ===== 3D INTERACTIONS =====
function setup3DInteractions() {
  // Add subtle parallax effect on mouse move
  document.addEventListener("mousemove", function (e) {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;

    // Move floating elements slightly
    const floatingElements = document.querySelectorAll(".floating-element");
    floatingElements.forEach((element, index) => {
      const speed = (index + 1) * 10;
      const x = (mouseX - 0.5) * speed;
      const y = (mouseY - 0.5) * speed;
      element.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
}

// ===== PROJECT FILTERS =====
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter projects
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filter === "all" || category.includes(filter)) {
          card.style.display = "block";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1)";
          }, 50);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.8)";
          setTimeout(() => {
            card.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

// ===== STATS COUNTER =====
function setupStatsCounter() {
  const stats = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const countTo = parseInt(target.getAttribute("data-count"));
          let count = 0;
          const duration = 2000;
          const increment = countTo / (duration / 16);

          function updateCount() {
            count += increment;
            if (count < countTo) {
              target.textContent = Math.ceil(count);
              requestAnimationFrame(updateCount);
            } else {
              target.textContent = countTo + "+";
            }
          }

          updateCount();
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.5 },
  );

  stats.forEach((stat) => observer.observe(stat));
}

// ===== CONTACT FORM =====
function setupContactForm() {
  const contactForm = document.getElementById("contactForm");
  const successMessage = document.getElementById("contactSuccessMessage");
  const confirmEmail = document.getElementById("confirmEmail");
  let isSubmitting = false;

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Prevent duplicate submissions
      if (isSubmitting) return;
      isSubmitting = true;

      // Get form values
      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const subjectInput = document.getElementById("subject");
      const messageInput = document.getElementById("message");

      const name = nameInput ? nameInput.value : "";
      const email = emailInput ? emailInput.value : "";
      const subject = subjectInput ? subjectInput.value : "";
      const message = messageInput ? messageInput.value : "";

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let hasError = false;

      if (!name) {
        nameInput.style.borderColor = "#dc2626";
        hasError = true;
      } else {
        nameInput.style.borderColor = "";
      }

      if (!email || !emailRegex.test(email)) {
        emailInput.style.borderColor = "#dc2626";
        hasError = true;
      } else {
        emailInput.style.borderColor = "";
      }

      if (!subject) {
        subjectInput.style.borderColor = "#dc2626";
        hasError = true;
      } else {
        subjectInput.style.borderColor = "";
      }

      if (!message) {
        messageInput.style.borderColor = "#dc2626";
        hasError = true;
      } else {
        messageInput.style.borderColor = "";
      }

      if (hasError) {
        isSubmitting = false;
        return;
      }

      // Simulate form submission
      const submitBtn = contactForm.querySelector(".submit-btn");
      const btnText = submitBtn ? submitBtn.querySelector(".btn-text") : null;
      const originalText = btnText ? btnText.textContent : "Send Message";
      if (btnText) btnText.textContent = "Sending...";
      if (submitBtn) submitBtn.disabled = true;

      setTimeout(() => {
        // Show success popup (not hide the form)
        if (successMessage) {
          successMessage.style.display = "flex";
        }
        if (confirmEmail) {
          confirmEmail.textContent = email;
        }

        // Reset form but keep it visible
        contactForm.reset();
        if (btnText) btnText.textContent = originalText;
        if (submitBtn) submitBtn.disabled = false;
        isSubmitting = false;
      }, 1500);
    });
  }
}

function closeSuccessMessage() {
  const successMessage = document.getElementById("contactSuccessMessage");
  if (successMessage) {
    successMessage.style.display = "none";
  }
}

// ===== INTRO VIDEO SEQUENCE =====
function setupIntroVideoSequence() {
  const introVideo = document.getElementById("introSequentialVideo");
  const prevButton = document.getElementById("prevVideoBtn");
  const nextButton = document.getElementById("nextVideoBtn");
  const videoStepLabel = document.querySelector(".video-step-label");

  if (!introVideo) return;

  const playlist = [
    "/videos/1video_Intro.mp4",
    "/videos/3.1-invideo-veed_fabric.mp4",
    "/videos/3.2-invideo-veed_fabric.mp4",
  ];

  let currentIndex = 0;
  let userStartedPlayback = false;

  // Trim last video to 5 seconds
  introVideo.addEventListener("timeupdate", function () {
    if (currentIndex === playlist.length - 1 && introVideo.currentTime >= 5) {
      introVideo.pause();
      currentIndex = 0;
      introVideo.src = playlist[0];
      introVideo.load();
      userStartedPlayback = false;
      updateNavButtons();
    }
  });

  function updatePlayer() {
    introVideo.src = playlist[currentIndex];
    introVideo.load();
    if (userStartedPlayback) {
      introVideo.play().catch(() => {});
    }
    updateNavButtons();
  }

  function updateNavButtons() {
    if (prevButton) {
      prevButton.disabled = currentIndex === 0;
      prevButton.style.opacity = currentIndex === 0 ? "0.5" : "1";
    }
    if (nextButton) {
      nextButton.disabled = currentIndex === playlist.length - 1;
      nextButton.style.opacity =
        currentIndex === playlist.length - 1 ? "0.5" : "1";
    }
    if (videoStepLabel) {
      videoStepLabel.textContent = `0${currentIndex + 1} of 03`;
    }
  }

  if (prevButton) {
    prevButton.addEventListener("click", function () {
      if (currentIndex > 0) {
        currentIndex--;
        updatePlayer();
      }
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", function () {
      if (currentIndex < playlist.length - 1) {
        currentIndex++;
        updatePlayer();
      }
    });
  }

  introVideo.addEventListener("ended", function () {
    if (currentIndex < playlist.length - 1) {
      currentIndex++;
      updatePlayer();
    } else {
      introVideo.pause();
      currentIndex = 0;
      introVideo.src = playlist[0];
      introVideo.load();
      updateNavButtons();
      userStartedPlayback = false;
    }
  });

  introVideo.addEventListener("play", function () {
    if (!userStartedPlayback) {
      userStartedPlayback = true;
    }
  });

  updatePlayer();
  introVideo.play().catch(() => {});
}

// ===== THEME SELECTOR =====
function setupThemeSelector() {
  const themeButtons = document.querySelectorAll(".theme-btn");

  themeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const theme = this.getAttribute("data-theme");
      document.body.className = `${theme}-theme`;
      localStorage.setItem("theme", theme);
    });
  });

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    document.body.className = `${savedTheme}-theme`;
  }
}

// ===== BIO TOGGLE =====
function setupBioToggle() {
  const bioToggle = document.getElementById("bioToggle");
  const bioText = document.querySelector(".about-text-container");

  if (bioToggle && bioText) {
    bioToggle.addEventListener("click", function () {
      bioText.classList.toggle("expanded");
      this.textContent = bioText.classList.contains("expanded")
        ? "Show Less"
        : "Show More";
    });
  }
}

// ===== NAVBAR SCROLL =====
function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", function () {
    if (navbar) {
      if (window.pageYOffset > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });
}

// ===== PROJECT MODALS =====
const allProjectsData = {
  project1: {
    title: "Jarvis AI - Voice Assistant",
    description: "Voice AI Desktop Assistant with Gemini API, real-time audio, web search, screen control, and system automation",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["Python", "PyQt6", "Gemini API", "OpenCV", "PyAutoGUI"],
    github: "https://github.com/khanisherigidindla/Jarvis_AI_Agent",
  },
  project2: {
    title: "NexusCRM - CRM System",
    description: "Full-stack CRM with React, TypeScript, Node.js, MongoDB, authentication, payments & analytics",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    github: "https://github.com/khanisherigidindla/Customer_Relationship_Management",
  },
  project3: {
    title: "E-commerce (Java FullStack)",
    description: "Full-stack e-commerce with React, Java Spring Boot, MySQL, JWT authentication & security",
    image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["React", "Spring Boot", "Java", "MySQL", "JWT", "Maven"],
    github: "https://github.com/khanisherigidindla/Ecommerce-Java-FullStack",
  },
  project4: {
    title: "PAYO - QR Payment System",
    description: "Mobile payment system with Flutter, NestJS, PostgreSQL, and BEP-20 blockchain integration",
    image: "/images/payo.svg",
    tech: ["Flutter", "NestJS", "PostgreSQL", "Solidity", "Docker"],
    github: "https://github.com/khanisherigidindla/PAYo--",
  },
  project5: {
    title: "Student Management System",
    description: "Full-stack with Python, Flask, MongoDB, JWT authentication & responsive UI",
    image: "studentmanagement.jpg",
    tech: ["Python", "Flask", "MongoDB", "HTML", "CSS", "JS"],
    github: "https://github.com/khanisherigidindla/Student_Management_System",
  },
  project6: {
    title: "Online Grocery Store",
    description: "React 19, Vite, Tailwind CSS, Axios, Zustand state management grocery platform",
    image: "grocery-store.jpg",
    tech: ["React 19", "Vite", "Tailwind CSS", "Zustand"],
    github: "https://github.com/khanisherigidindla/grocery-store",
  },
  project7: {
    title: "Financial Advice AI Agent",
    description: "AI agent with Phidata, OpenAI, Groq, yfinance, FastAPI for financial analysis",
    image: "https://images.pexels.com/photos/4386366/pexels-photo-4386366.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["Python", "Phidata", "OpenAI", "FastAPI", "yfinance"],
    github: "https://github.com/khanisherigidindla/Financial_Advice_AI_Agent",
  },
  project8: {
    title: "AI Agent (From Scratch)",
    description: "Built an AI agent from ground up using Python, exploring agent architectures",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["Python", "AI/ML"],
    github: "https://github.com/khanisherigidindla/AI_Agent_From_Scratch",
  },
  project9: {
    title: "Blockchain Creation",
    description: "Cryptocurrency blockchain with Node.js, crypto-js, and ECDSA cryptography",
    image: "/images/blockchain.svg",
    tech: ["Node.js", "crypto-js", "Elliptic"],
    github: "https://github.com/khanisherigidindla/Blockchain_Creation",
  },
  project10: {
    title: "Alexa-OpenAI / Jarvis (Tutorial)",
    description: "Voice assistant with OpenAI, LangChain, ElevenLabs, and web integration",
    image: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["Python", "LangChain", "OpenAI", "ElevenLabs"],
    github: "https://github.com/khanisherigidindla/Alexa_OpenAI",
  },
  project11: {
    title: "Production Backend",
    description: "Node.js Express backend with MongoDB, JWT auth, bcrypt, and dotenv configuration",
    image: "https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/khanisherigidindla/Production_Backend",
  },
  project12: {
    title: "todolist (Base44)",
    description: "Feature-rich todo app with React 18, Radix UI, Framer Motion, Three.js, charts & PDF export",
    image: "todolist.jpg",
    tech: ["React 18", "TypeScript", "Radix UI", "Framer Motion", "Three.js"],
    github: "https://github.com/khanisherigidindla/Base44_TodoList",
  },
  project13: {
    title: "Portfolio Website",
    description: "Personal portfolio built with React, TypeScript, Vite, Tailwind CSS & deployed on Vercel",
    image: "/images/portfolio.svg",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    github: "https://github.com/khanisherigidindla/Portfolio",
  },
  project14: {
    title: "Task Management System",
    description: "Full-stack task management application with MERN stack",
    image: "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["React", "Node.js", "MongoDB", "Express.js"],
    github: "https://github.com/khanisherigidindla/Task_management_system-",
  },
  project15: {
    title: "QR Code Generator",
    description: "Full-featured QR code generation API with Node.js, Express & MongoDB",
    image: "qrcode.png",
    tech: ["Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/khanisherigidindla/QRCode-generator",
  },
  project16: {
    title: "Invoice System",
    description: "Simple invoicing application built with vanilla HTML, CSS & JavaScript",
    image: "https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/khanisherigidindla/Invoice_Generation",
  },
  project17: {
    title: "React Projects App",
    description: "React 19 application built with Vite for rapid development",
    image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600",
    tech: ["React 19", "Vite"],
    github: "https://github.com/khanisherigidindla/React_Projects",
  },
  project18: {
    title: "Quiz Management System",
    description: "Comprehensive quiz platform with Python Flask backend and MySQL database",
    image: "/images/quiz.svg",
    tech: ["Python", "Flask", "MySQL", "HTML", "CSS"],
    github: "https://github.com/khanisherigidindla/Quiz_Management_System",
  },
};

function openModal(projectId) {
  const modal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");

  const project = allProjectsData[projectId];
  if (!project || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <div class="modal-project">
      <img src="${project.image}" alt="${project.title}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
      <div class="modal-project-info">
        <h2 style="color: #111827; font-size: 1.6rem; margin-bottom: 12px;">${project.title}</h2>
        <p style="color: #6b7280; line-height: 1.8; margin-bottom: 15px;">${project.description}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px;">
          ${project.tech.map((tech) => `<span class="tech-tag" style="background: rgba(37, 99, 235, 0.1); color: #2563eb; padding: 6px 14px; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${tech}</span>`).join("")}
        </div>
        <a href="${project.github}" target="_blank" rel="noopener" class="btn btn-primary" style="display: inline-flex; align-items: center; gap: 8px; text-decoration: none;">
          <i class="fab fa-github"></i> View on GitHub
        </a>
      </div>
    </div>
  `;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// ===== EXPERIENCE MODAL =====
function openExperienceModal(experienceId) {
  const modal = document.getElementById("experienceModal");
  const modalBody = document.getElementById("experienceModalBody");

  if (!modal || !modalBody) return;

  const experiences = {
    "nmk-software-engineer": {
      title: "Full Stack Engineer",
      company: "NMK Global Incorporate",
      period: "July 2026 – Present",
      description:
        "Working as a Full Stack Engineer, building complete applications from frontend to backend, including databases, APIs, and DevOps practices.",
      responsibilities: [
        "Develop end-to-end software solutions using modern technologies",
        "Design and implement database schemas and backend APIs",
        "Build responsive frontend interfaces with React/TypeScript",
        "Deploy and maintain applications on cloud platforms (AWS)",
        "Collaborate with cross-functional teams on project delivery",
      ],
    },
    "software-trainee": {
      title: "Software Intern",
      company: "Koundinyasa Technology",
      period: "Feb 2026 – May 2026",
      description:
        "Gained practical experience in software development, backend systems, and database design.",
      responsibilities: [
        "Assisted in backend system development and maintenance",
        "Created and optimized database queries and schemas",
        "Participated in code reviews and team standups",
        "Documented technical specifications and APIs",
        "Learned industry best practices for software development",
      ],
    },
    "mern-internship": {
      title: "MERN Stack Intern",
      company: "Brain-O-Vision",
      period: "Dec 23, 2024 – Apr 12, 2025",
      description:
        "Worked as a MERN Stack Developer with MongoDB, Express.js, React, and Node.js.",
      responsibilities: [
        "Built RESTful APIs using Node.js and Express.js",
        "Developed React components with TypeScript",
        "Designed MongoDB database schemas and relationships",
        "Implemented authentication and authorization with JWT",
        "Deployed applications to cloud platforms",
      ],
    },
    "web-development-intern": {
      title: "Web Development Intern",
      company: "Codsoft",
      period: "Aug 25, 2024 – Sep 25, 2024",
      description:
        "Gained hands-on experience in web development technologies and project implementation.",
      responsibilities: [
        "Created responsive websites using HTML, CSS, and JavaScript",
        "Learned modern web development frameworks and tools",
        "Built and deployed multiple web applications",
        "Collaborated with team members on various projects",
        "Gained experience with version control (Git)",
      ],
    },
  };

  const experience = experiences[experienceId];
  if (!experience) return;

  modalBody.innerHTML = `
    <div class="modal-experience">
      <h2 style="color: #2563eb; font-size: 1.8rem; margin-bottom: 8px;">${experience.title}</h2>
      <h3 style="color: #111827; font-size: 1.2rem; margin-bottom: 6px;">${experience.company}</h3>
      <p style="color: #6b7280; margin-bottom: 16px; font-size: 0.9rem;">${experience.period}</p>
      <p style="color: #374151; line-height: 1.8; margin-bottom: 20px;">${experience.description}</p>
      <div style="background: #f0f9ff; padding: 20px; border-radius: 12px; border-left: 4px solid #2563eb;">
        <h4 style="color: #2563eb; font-size: 1rem; margin-bottom: 12px;">Key Responsibilities:</h4>
        <ul style="list-style: none; padding: 0; margin: 0;">
          ${experience.responsibilities.map((resp) => `<li style="padding: 6px 0; color: #374151; font-size: 0.95rem; line-height: 1.6; position: relative; padding-left: 20px;"><span style="position: absolute; left: 0; color: #2563eb;">✓</span>${resp}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeExperienceModal() {
  const modal = document.getElementById("experienceModal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// Close modal when clicking outside or pressing Escape
window.addEventListener("click", function (e) {
  const projectModal = document.getElementById("projectModal");
  const experienceModal = document.getElementById("experienceModal");
  const serviceModal = document.getElementById("serviceModal");

  if (e.target === projectModal) {
    closeModal();
  }
  if (e.target === experienceModal) {
    closeExperienceModal();
  }
  if (e.target === serviceModal) {
    closeServiceModal();
  }
});

// Close on Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
    closeExperienceModal();
    closeServiceModal();
  }
});

// ===== CERTIFICATION MODALS =====
function setupCertificationModals() {
  const certCards = document.querySelectorAll(".cert-card");
  
  const certDetails = {
    0: {
      title: "Python Full Stack Development",
      issuer: "VCUBE Solutions",
      date: "2024",
      description: "Comprehensive training in Python full-stack development covering Python, Django, MySQL, HTML, CSS, JavaScript, React, and TypeScript. Built complete web applications from frontend to backend.",
    },
    1: {
      title: "Software Intern",
      issuer: "Koundinyasatech Tech Pvt ltd",
      date: "2026",
      description: "Completed a software development internship focused on backend systems, database design, and software development best practices.",
    },
    3: {
      title: "Web Developer Intern",
      issuer: "CODSOFT",
      date: "2023",
      description: "Completed a web development internship gaining hands-on experience with HTML, CSS, JavaScript, and modern web development frameworks.",
    },
    4: {
      title: "Cloud Computing",
      issuer: "NTPEL",
      date: "2024",
      description: "Studied cloud computing fundamentals including cloud architecture, virtualization, storage, and deployment models. Explored various cloud service providers.",
    },
    5: {
      title: "Devops with AWS Cloud Workshop",
      issuer: "SVCN",
      date: "2024",
      description: "Hands-on workshop covering DevOps practices with AWS including CI/CD pipelines, containerization with Docker, and cloud deployment strategies.",
    },
    6: {
      title: "AI Workshop",
      issuer: "BE10X",
      date: "2024",
      description: "Intensive workshop on Artificial Intelligence covering machine learning fundamentals, neural networks, and AI applications in software development.",
    },
    7: {
      title: "Java Certification",
      issuer: "Scaler",
      date: "2024",
      description: "Certified in Java programming covering core Java, object-oriented design, collections framework, exception handling, and Spring Boot fundamentals.",
    },
    8: {
      title: "MERN Stack Internship",
      issuer: "Brain-O-Vision",
      date: "2024",
      description: "MERN Stack internship focusing on MongoDB, Express.js, React, and Node.js development. Built full-stack applications with REST APIs and JWT authentication.",
    },
    9: {
      title: "Deep Learning Certifications",
      issuer: "NTPEL",
      date: "2024",
      description: "Advanced certification in Deep Learning covering neural networks, CNN, RNN, and deep learning frameworks for building intelligent applications.",
    },
  };

  certCards.forEach((card) => {
    card.addEventListener("click", function () {
      const certId = this.getAttribute("data-cert");
      const cert = certDetails[certId];
      if (!cert) return;

      // Create or reuse a certification modal
      let certModal = document.getElementById("certModal");
      if (!certModal) {
        certModal = document.createElement("div");
        certModal.className = "modal";
        certModal.id = "certModal";
        certModal.innerHTML = `
          <div class="modal-content">
            <span class="modal-close" onclick="closeCertModal()">&times;</span>
            <div class="modal-body" id="certModalBody"></div>
          </div>
        `;
        document.body.appendChild(certModal);
      }

      const certModalBody = document.getElementById("certModalBody");
      certModalBody.innerHTML = `
        <div style="text-align: center; margin-bottom: 24px;">
          <div style="width: 80px; height: 80px; margin: 0 auto 20px; background: linear-gradient(135deg, #2563eb, #0891b2); border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white; font-size: 32px; box-shadow: 0 15px 35px rgba(37, 99, 235, 0.3);">
            <i class="fas fa-award"></i>
          </div>
          <h2 style="color: #111827; font-size: 1.6rem; margin-bottom: 8px;">${cert.title}</h2>
          <p style="color: #2563eb; font-weight: 600; margin-bottom: 5px;">${cert.issuer}</p>
          <p style="color: #6b7280; font-size: 0.9rem;">${cert.date}</p>
        </div>
        <p style="color: #374151; line-height: 1.8; text-align: center; max-width: 500px; margin: 0 auto;">${cert.description}</p>
      `;

      certModal.style.display = "block";
      document.body.style.overflow = "hidden";
    });
  });
}

function setupCertificationShuffle() {
  const grid = document.querySelector(".cert-orbit-grid");
  if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  setInterval(() => {
    const cards = Array.from(grid.querySelectorAll(".cert-card"));
    if (cards.length < 2) return;
    const firstCard = cards.shift();
    if (!firstCard) return;
    firstCard.classList.add("cert-card-moving");
    grid.appendChild(firstCard);
    requestAnimationFrame(() => firstCard.classList.remove("cert-card-moving"));
  }, 5000);
}

function setupAchievementExpansion() {
  const details = {
    winner: {
      title: "College Coding Competition Winner",
      description: "Won a coding competition conducted at a college, demonstrating problem-solving ability and practical programming skills.",
    },
    "runner-up": {
      title: "Runner-Up in Coding Competition at Another College",
      description: "Participated in a coding competition conducted at another college and secured the Runner-Up position among the competing participants.",
    },
  };
  const cards = document.querySelectorAll(".achievement-card");
  if (!cards.length) return;

  let modal = document.getElementById("achievementModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "achievementModal";
    modal.className = "achievement-modal";
    modal.innerHTML = `<div class="achievement-modal-card" role="dialog" aria-modal="true" aria-labelledby="achievementModalTitle">
      <button class="achievement-modal-close" type="button" aria-label="Close achievement">&times;</button>
      <i class="fas fa-medal achievement-modal-icon"></i>
      <h2 id="achievementModalTitle"></h2><p id="achievementModalDescription"></p>
    </div>`;
    document.body.appendChild(modal);
  }

  const close = () => {
    modal.classList.remove("is-open");
    document.body.style.overflow = "auto";
  };
  cards.forEach((card) => card.addEventListener("click", () => {
    const detail = details[card.dataset.achievement];
    if (!detail) return;
    document.getElementById("achievementModalTitle").textContent = detail.title;
    document.getElementById("achievementModalDescription").textContent = detail.description;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }));
  modal.querySelector(".achievement-modal-close").addEventListener("click", close);
  modal.addEventListener("click", (event) => { if (event.target === modal) close(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
}

function setupBudgetCurrency() {
  const currency = document.getElementById("budgetCurrency");
  const budget = document.getElementById("serviceBudget");
  if (!currency || !budget) return;
  const ranges = {
    USD: [["under-5k", "Under $5,000"], ["5k-10k", "$5,000 - $10,000"], ["10k-25k", "$10,000 - $25,000"], ["25k-50k", "$25,000 - $50,000"], ["50k+", "$50,000+"]],
    INR: [["under-4l", "Under ₹4,00,000"], ["4l-8l", "₹4,00,000 - ₹8,00,000"], ["8l-20l", "₹8,00,000 - ₹20,00,000"], ["20l-40l", "₹20,00,000 - ₹40,00,000"], ["40l+", "₹40,00,000+"]],
  };
  const update = () => {
    budget.innerHTML = '<option value="">Select Range</option>';
    ranges[currency.value].forEach(([value, label]) => budget.add(new Option(label, value)));
  };
  currency.addEventListener("change", update);
  update();
}

function closeCertModal() {
  const certModal = document.getElementById("certModal");
  if (certModal) {
    certModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// ===== SERVICE FORM SUBMISSION =====
function setupServiceFormSubmission() {
  const serviceForm = document.getElementById("serviceForm");
  const serviceModal = document.getElementById("serviceModal");

  if (serviceForm) {
    serviceForm.querySelectorAll("[required]").forEach((field) => field.removeAttribute("required"));
    serviceForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Validate required fields
      const requiredFields = [];
      let hasError = false;

      requiredFields.forEach((fieldId) => {
        const field = document.getElementById(fieldId);
        if (field && !field.value) {
          field.style.borderColor = "#dc2626";
          hasError = true;
        } else if (field) {
          field.style.borderColor = "";
        }
      });

      if (hasError) {
        alert("Please fill in all required fields correctly.");
        return;
      }

      // Show success popup
      const successMessage = document.getElementById("contactSuccessMessage");
      
      if (successMessage) {
        successMessage.style.display = "flex";
      }

      // Reset and close form
      serviceForm.reset();
      if (serviceModal) {
        serviceModal.style.display = "none";
      }
      document.body.style.overflow = "auto";

      // Scroll to contact/success area
      setTimeout(() => {
        const successContent = document.querySelector(".success-content");
        if (successContent) {
          successContent.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    });
  }
}

function closeServiceModal() {
  const modal = document.getElementById("serviceModal");
  if (modal) modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// ===== EXPORT FUNCTIONS TO GLOBAL SCOPE =====
window.showFreelanceInquiry = function() {
  const inquirySection = document.getElementById("freelance-inquiry");
  if (inquirySection) {
    inquirySection.style.display = "block";
    inquirySection.scrollIntoView({ behavior: "smooth" });
  }
};

window.hideFreelanceInquiry = function() {
  const inquirySection = document.getElementById("freelance-inquiry");
  if (inquirySection) {
    inquirySection.style.display = "none";
  }
};

window.openModal = openModal;
window.closeModal = closeModal;
window.openExperienceModal = openExperienceModal;
window.closeExperienceModal = closeExperienceModal;
window.openServiceModal = openServiceModal;
window.closeServiceModal = closeServiceModal;
window.closeSuccessMessage = closeSuccessMessage;
window.closeCertModal = closeCertModal;

console.log("✅ All portfolio functions initialized successfully");