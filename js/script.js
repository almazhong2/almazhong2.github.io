/* =====================================================================
   CONFIG — this is the ONLY place you should need to edit to plug in
   your real links, photos, and videos. Everything below reads from here.
   ===================================================================== */
const CONFIG = {
  domain: "almazhong2.github.io",     // update to almazhong.com once purchased
  linkedin: "https://www.linkedin.com/in/almazhong/",
  github: "https://github.com/almazhong2/portfolio",
  email: "almazhong2@gmail.com",

  aboutPhoto: "assets/images/about.jpg",           // put your photo at this path
  leadershipPhoto: "assets/images/leadership.jpg", // put your soccer photo at this path

  projects: {
    "guitar-hero":     { youtube: "https://youtube.com/shorts/KyVdHTD3_qc?feature=share" },
    "parallel-math":   { image: "assets/images/parallel-math.jpg", github: "https://github.com/almazhong2/portfolio/blob/main/2025-08-cross-product/crossproduct.cu" },
    "krossy-kart":     { youtube: "https://youtu.be/6x8o5hMbqAM" },
    "drink-dispenser": { image: "assets/images/drink-dispenser.jpg", github: "https://github.com/almazhong2/portfolio/tree/main/2026-01-drink-dispenser" }
  }
};

/* ===================== helpers ===================== */
function youtubeEmbedUrl(url){
  if(!url) return null;
  let id = null;
  try{
    const u = new URL(url);
    if(u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if(u.searchParams.get("v")) id = u.searchParams.get("v");
    else if(u.pathname.includes("/embed/")) id = u.pathname.split("/embed/")[1];
    else if(u.pathname.includes("/shorts/")) id = u.pathname.split("/shorts/")[1];
    if(id) id = id.split("?")[0].split("&")[0];
  }catch(e){ /* not a valid URL yet */ }
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

/* ===================== populate content from CONFIG ===================== */
function applyConfig(){
  document.getElementById("domainPill").textContent = CONFIG.domain;
  document.getElementById("copyrightBar").textContent =
    `© 2026 alma zhong. all rights reserved. ${CONFIG.domain}`;

  // about links
  const linkedinEl = document.getElementById("linkLinkedin");
  const githubEl = document.getElementById("linkGithub");
  const emailEl = document.getElementById("linkEmail");
  if(CONFIG.linkedin){ linkedinEl.href = CONFIG.linkedin; } else { linkedinEl.setAttribute("aria-disabled","true"); }
  if(CONFIG.github){ githubEl.href = CONFIG.github; } else { githubEl.setAttribute("aria-disabled","true"); }
  if(CONFIG.email){ emailEl.href = `mailto:${CONFIG.email}`; } else { emailEl.setAttribute("aria-disabled","true"); }

  // photos
  setPhoto("aboutPhoto", "aboutPhotoPlaceholder", CONFIG.aboutPhoto);
  setPhoto("leadershipPhoto", "leadershipPhotoPlaceholder", CONFIG.leadershipPhoto);

  // projects
  document.querySelectorAll(".project-card").forEach(card => {
    const key = card.dataset.project;
    const data = CONFIG.projects[key];
    if(!data) return;

    if(card.dataset.mediaType === "video"){
      const frame = card.querySelector("[data-video-target]");
      const embed = youtubeEmbedUrl(data.youtube);
      if(embed){
        frame.innerHTML = `<iframe src="${embed}" title="${key} demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      }
    } else if(card.dataset.mediaType === "link"){
      const link = card.querySelector("[data-github-target]");
      const img = link.querySelector(".media-img");
      const placeholder = link.querySelector(".media-placeholder");
      if(data.github){ link.href = data.github; }
      if(data.image){
        img.src = data.image;
        img.onload = () => { img.style.display = "block"; placeholder.style.display = "none"; };
        img.onerror = () => { img.style.display = "none"; placeholder.style.display = "flex"; };
      }
    }
  });
}

function setPhoto(imgId, placeholderId, src){
  if(!src) return;
  const img = document.getElementById(imgId);
  const placeholder = document.getElementById(placeholderId);
  img.src = src;
  img.onload = () => { img.style.display = "block"; placeholder.style.display = "none"; };
  img.onerror = () => { img.style.display = "none"; placeholder.style.display = "flex"; };
}

/* ===================== section routing ===================== */
const VALID_SECTIONS = ["home","contact","projects","leadership","skills"];

function showSection(id){
  if(!VALID_SECTIONS.includes(id)) id = "home";
  document.querySelectorAll(".slide").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.body.classList.toggle("not-home", id !== "home");
  document.body.classList.toggle("on-projects", id === "projects");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function goTo(id){
  if(location.hash === `#${id}`){ showSection(id); }
  else { location.hash = id; }
}

window.addEventListener("hashchange", () => {
  const id = location.hash.replace("#","") || "home";
  showSection(id);
});

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-target]");
  if(!el) return;
  e.preventDefault();
  goTo(el.dataset.target);
});

/* ===================== project carousel ===================== */
const ORDER = ["guitar-hero","parallel-math","krossy-kart","drink-dispenser"];
let projectIndex = 0;
const track = document.getElementById("projectTrack");

function renderCarousel(){
  track.style.transform = `translateX(-${projectIndex * 25}%)`;
}
function stepProject(dir){
  projectIndex = (projectIndex + dir + ORDER.length) % ORDER.length;
  renderCarousel();
}
document.getElementById("prevProject").addEventListener("click", () => stepProject(-1));
document.getElementById("nextProject").addEventListener("click", () => stepProject(1));

// jumping to #projects always starts at the first project (guitar hero)
function resetProjectsToStart(){ projectIndex = 0; renderCarousel(); }

/* ===================== init ===================== */
applyConfig();
renderCarousel();
const startId = location.hash.replace("#","") || "home";
showSection(startId);
if(startId === "projects") resetProjectsToStart();

// keep carousel starting at guitar-hero whenever navigated to projects fresh
window.addEventListener("hashchange", () => {
  if(location.hash === "#projects") resetProjectsToStart();
});
