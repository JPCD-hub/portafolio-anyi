import "./style.css";

const images = import.meta.glob("./assets/*.webp", { eager: true, query: "?url", import: "default" });
const image = (name) => images[`./assets/${name}.webp`];
const [logo, fashionEvent, bookOne, bookTwo, bookThree, bookFour, bookFive, runwayOne, runwayTwo, runwayThree, runwayFour, runwayFive, runwaySix, brandOne, brandTwo, brandThree, brandFour, brandFive, brandSix, brandSeven, brandEight, brandNine, brandTen, brandEleven, brandTwelve, brandThirteen, brandFourteen, brandFifteen, brandSixteen, brandSeventeen, brandEighteen, brandNineteen, brandTwenty, brandTwentyOne] = [
  "logo", "fashionEvent", "bookOne", "bookTwo", "bookThree", "bookFour", "bookFive", "runwayOne", "runwayTwo", "runwayThree", "runwayFour", "runwayFive", "runwaySix", "brandOne", "brandTwo", "brandThree", "brandFour", "brandFive", "brandSix", "brandSeven", "brandEight", "brandNine", "brandTen", "brandEleven", "brandTwelve", "brandThirteen", "brandFourteen", "brandFifteen", "brandSixteen", "brandSeventeen", "brandEighteen", "brandNineteen", "brandTwenty", "brandTwentyOne",
].map(image);

const descriptions = [
  "Un look negro con chaqueta de hebillas y botines de punta, de aire urbano y atrevido.",
  "Top de tirantes y pantalón negro de corte amplio, contrastados con sandalias de plataforma en tono nude.",
  "Una silueta negra de líneas sencillas con pantalón amplio y sandalias de plataforma en tono nude.",
  "Chaqueta negra con detalles metálicos sobre un top de tirantes: un retrato de estilo alternativo.",
  "Una silueta negra ajustada con tirantes cruzados y botines de tacón para un look de estudio elegante.",
  "Pasarela de moda en el centro comercial Victoria.",
  "Pasarela de moda en el centro comercial Alcides Arévalo.",
  "Pasarela Fashion X con la agencia ",
  "Evento de moda en la ciudad de Bogotá.",
  "Pasarela Fashion X con la agencia ",
  "Eje Moda 2026.",
  "Traje tejido de inspiración ciberpunk de la marca ",
  "Traje tejido de inspiración ciberpunk de la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Sombreros en colaboración con la marca ",
  "Colaboración con el creador de contenido, videomaker y storyteller visual ",
  "Fotos editoriales con la agencia ",
  "Fotos editoriales con la agencia ",
  "Colaboración en un evento de ",
  "Colaboración de fotografía editorial de maquillaje. Maquilladora: ",
  "Colaboración de fotografía editorial de maquillaje. Maquilladora: ",
  "Evento de modas en ",
  "Colaboración con la marca ",
  "Colaboración con la marca ",
  "Colaboración de bodypaint con la maquilladora ",
  "Colaboración de bodypaint con la maquilladora ",
  "Colaboración de bodypaint con la maquilladora ",
];

const looks = [
  { image: bookOne, category: "book", title: "Book no. 01", meta: "Book / Studio" },
  { image: bookTwo, category: "book", title: "Book no. 02", meta: "Book / Studio" },
  { image: bookThree, category: "book", title: "Book no. 03", meta: "Book / Studio" },
  { image: bookFour, category: "book", title: "Book no. 04", meta: "Book / Studio" },
  { image: bookFive, category: "book", title: "Book no. 05", meta: "Book / Studio" },
  { image: runwayOne, category: "pasarela", title: "Pasarela no. 01", meta: "Pasarela / Live" },
  { image: runwayTwo, category: "pasarela", title: "Pasarela no. 02", meta: "Pasarela / Live" },
  { image: runwayThree, category: "pasarela", title: "Pasarela no. 03", meta: "Pasarela / Live" },
  { image: runwayFour, category: "pasarela", title: "Pasarela no. 04", meta: "Pasarela / Live" },
  { image: runwayFive, category: "pasarela", title: "Pasarela no. 05", meta: "Pasarela / Live" },
  { image: runwaySix, category: "pasarela", title: "Pasarela no. 06", meta: "Pasarela / Live" },
  ...[brandOne, brandTwo, brandThree, brandFour, brandFive, brandSix, brandSeven, brandEight, brandNine, brandTen, brandEleven, brandTwelve, brandThirteen, brandFourteen, brandFifteen, brandSixteen, brandSeventeen, brandEighteen, brandNineteen, brandTwenty, brandTwentyOne].map((image, index) => ({
    image,
    category: "marcas",
    title: `Colaboración no. ${String(index + 1).padStart(2, "0")}`,
    meta: "Marcas y colaboraciones",
  })),
].map((look, index) => ({ ...look, description: descriptions[index] }));

const gallery = document.querySelector("#gallery");
const filters = document.querySelectorAll(".filter");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxMeta = document.querySelector("#lightbox-meta");
const lightboxTitle = document.querySelector("#lightbox-title");
const lightboxDescription = document.querySelector("#lightbox-description");
const lightboxIndex = document.querySelector("#lightbox-index");
const chapterLabel = document.querySelector("#chapter-label");
const readerChapter = document.querySelector("#reader-chapter");
const editorialCursor = document.querySelector("#editorial-cursor");
let visibleLooks = looks;
let activeIndex = 0;
let activeFilter = "book";

const chapters = {
  book: "BOOK",
  pasarela: "PASARELA",
  marcas: "MARCAS Y COLABORACIONES",
};

document.querySelector("#cover-image").src = fashionEvent;
document.querySelector("#cover-image-mobile").srcset = image("fashionEventMobile");
document.querySelector("#footer-logo").src = logo;

function updateFilterCounts() {
  filters.forEach((button) => {
    const count = looks.filter((look) => look.category === button.dataset.filter).length;
    button.querySelector("span").textContent = String(count).padStart(2, "0");
  });
}

function renderGallery(filter) {
  visibleLooks = looks.filter((look) => look.category === filter);
  gallery.innerHTML = visibleLooks
    .map(
      (look, index) => `
        <button class="gallery-card card-${(index % 5) + 1}" type="button" data-index="${index}">
          <span class="gallery-image"><img src="${look.image}" alt="${look.title}, Anyi Gómez" loading="lazy" decoding="async" /></span>
          <span class="gallery-details"><span>${look.title}</span><small>${look.meta}</small></span>
          <span class="gallery-number">${String(index + 1).padStart(2, "0")}</span>
        </button>`,
    )
    .join("");
}

function setActiveFilter(filter) {
  activeFilter = filter;
  document.querySelector("#archivo").dataset.theme = filter;
  filters.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  chapterLabel.textContent = `CAPÍTULO ACTUAL / ${chapters[filter]}`;
  renderGallery(filter);
}

function showLook(index) {
  activeIndex = (index + visibleLooks.length) % visibleLooks.length;
  const look = visibleLooks[activeIndex];
  lightboxImage.getAnimations().forEach((animation) => animation.cancel());
  lightboxImage.src = look.image;
  lightboxImage.alt = `${look.title}, Anyi Gómez`;
  lightboxMeta.textContent = look.meta;
  lightboxTitle.textContent = look.title;
  lightboxDescription.textContent = look.description;
  const instagram = [runwayThree, runwayFive].includes(look.image)
    ? "dyos_models"
    : [brandOne, brandTwo].includes(look.image)
    ? "mara.natha_crochet"
    : [brandThree, brandFour, brandFive, brandSix, brandSeven, brandEight, brandNine].includes(look.image)
      ? "steampunk.togri"
      : [brandSeventeen, brandEighteen].includes(look.image)
        ? "zburger_"
        : look.image === brandSixteen
        ? "el_estudio.cr"
        : look.image === brandTen
        ? "jazzhoussse"
        : null;
  if (instagram) {
    const brandLink = document.createElement("a");
    brandLink.href = `https://www.instagram.com/${instagram}/`;
    brandLink.target = "_blank";
    brandLink.rel = "noopener noreferrer";
    brandLink.textContent = `@${instagram}`;
    lightboxDescription.append(brandLink, ".");
  }
  if ([brandEleven, brandTwelve, brandThirteen, brandFourteen, brandFifteen, brandNineteen, brandTwenty, brandTwentyOne].includes(look.image)) {
    const makeLink = (handle) => {
      const link = document.createElement("a");
      link.href = `https://www.instagram.com/${handle}/`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `@${handle}`;
      return link;
    };
    if (look.image === brandThirteen) {
      lightboxDescription.append(makeLink("unstopworld"), ", con una chaqueta de la diseñadora ", makeLink("wendydahiannarivillas"), ".");
    } else if ([brandNineteen, brandTwenty, brandTwentyOne].includes(look.image)) {
      lightboxDescription.append(makeLink("taty_rojas.ruiz"), " y el fotógrafo ", makeLink("elpandafilms"), ".");
    } else if ([brandFourteen, brandFifteen].includes(look.image)) {
      lightboxDescription.append(makeLink("alee.mua"), " y fotógrafo: ", makeLink("julietafotoart"), ".");
    } else {
      lightboxDescription.append(makeLink("muii_agency"), " y el fotógrafo caleño ", makeLink("nikomondi"), ".");
    }
  }
  lightboxIndex.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(visibleLooks.length).padStart(2, "0")}`;
  readerChapter.textContent = `LOOK / ${chapters[activeFilter]}`;
  if (lightbox.open && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lightboxImage.animate(
      [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 300, easing: "ease-out" },
    );
  }
}

filters.forEach((button) => {
  button.addEventListener("click", () => setActiveFilter(button.dataset.filter));
});

gallery.addEventListener("click", (event) => {
  const card = event.target.closest(".gallery-card");
  if (!card) return;
  showLook(Number(card.dataset.index));
  lightbox.showModal();
});

gallery.addEventListener("pointermove", (event) => {
  if (!event.target.closest(".gallery-card")) {
    editorialCursor.classList.remove("is-visible");
    return;
  }
  editorialCursor.classList.add("is-visible");
  editorialCursor.style.transform = `translate(${event.clientX - 31}px, ${event.clientY - 31}px)`;
});

gallery.addEventListener("pointerleave", () => editorialCursor.classList.remove("is-visible"));

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev").addEventListener("click", () => showLook(activeIndex - 1));
document.querySelector(".lightbox-next").addEventListener("click", () => showLook(activeIndex + 1));

let touchStart = null;
const lightboxFigure = lightbox.querySelector("figure");
lightboxFigure.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1) {
    touchStart = null;
    return;
  }
  touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
lightboxFigure.addEventListener("touchend", (event) => {
  if (!touchStart || event.changedTouches.length !== 1) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showLook(activeIndex + (dx < 0 ? 1 : -1));
}, { passive: true });
lightboxFigure.addEventListener("touchcancel", () => { touchStart = null; });

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showLook(activeIndex - 1);
  if (event.key === "ArrowRight") showLook(activeIndex + 1);
});

updateFilterCounts();
setActiveFilter("book");
