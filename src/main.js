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
}
