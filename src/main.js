import './js/header';
import photos from './js/hero-img';

const heroImg = document.getElementById('heroImg');

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const slides = shuffle(photos);
let current = 0;

function showPhoto() {
  const { src, alt } = slides[current];
  heroImg.src = src;
  heroImg.alt = alt;
}

showPhoto();

setInterval(() => {
  current = (current + 1) % slides.length;
  showPhoto();
}, 3600000);


document.querySelectorAll(".article-img").forEach((img) => {
  const matches = photos.filter((p) => p.keywords?.includes(img.dataset.keyword));
  if (matches.length === 0) return;

  const photo = matches[Math.floor(Math.random() * matches.length)];
  img.src = photo.src;
  img.alt = photo.alt || photo.name;
});

const abtImg = document.querySelector('.about-img');
const abtPhoto = photos.find((photo) => photo.keywords?.includes(abtImg.dataset.keyword));

if (abtPhoto) {
  abtImg.src = abtPhoto.src;
  abtImg.alt = abtPhoto.alt || abtPhoto.name;
};

function renderProjects() {
  const grid = document.querySelector(".project-grid");

  if (!grid) return;

  const matches = shuffle(
    photos.filter((p) =>
      p.keywords?.includes(grid.dataset.keyword)
    )
  );

  if (matches.length === 0) return;

  grid.innerHTML = "";

  matches.forEach((photo) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const img = document.createElement("img");
    img.className = "card-img";
    img.src = photo.src;
    img.alt = photo.alt || photo.name || "Lumen-Tech project";
    img.loading = "lazy";
    img.decoding = "async";

    const overlay = document.createElement("span");
    overlay.className = "card-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const content = document.createElement("div");
    content.className = "card-content";

    const category = document.createElement("span");
    category.className = "card-category";
    category.textContent = photo.category || "";
    category.hidden = !photo.category;

    const name = document.createElement("p");
    name.className = "card-name";
    name.textContent = photo.name || "Project";

    content.append(category, name);
    card.append(img, overlay, content);

    grid.append(card);
  });
}

renderProjects();