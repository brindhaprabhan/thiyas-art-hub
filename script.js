const artPieces = [
  {
    title: "A little colour study",
    category: "drawing",
    label: "Painting",
    description: "A bright abstract still life",
    image: "photo-1549490349-8643362247b5",
  },
  {
    title: "The quiet details",
    category: "drawing",
    label: "Drawing",
    description: "A painting framed in a gallery",
    image: "photo-1579783902614-a3fb3927b6a5",
  },
  {
    title: "Patterns in bloom",
    category: "mandala",
    label: "Mandala",
    description: "An intricate circular pattern",
    image: "photo-1577083552431-6e5fd01aa342",
  },
  {
    title: "A handmade moment",
    category: "handmade",
    label: "Clay work",
    description: "A colourful collection of art materials",
    image: "photo-1513364776144-60967b0f800f",
  },
  {
    title: "Little things, layered",
    category: "handmade",
    label: "Lippan art",
    description: "Warm colour and thoughtful detail",
    image: "photo-1547826039-bfc35e0f1ea8",
  },
  {
    title: "Made for a sunny day",
    category: "drawing",
    label: "Object drawing",
    description: "An expressive still-life painting",
    image: "photo-1493106641515-6b5631de4bb9",
  },
];

const gallery = document.querySelector("#art-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const enquiryForm = document.querySelector("#enquiry-form");
const emailAddress = "brindha0518@gmail.com";

function renderArtPieces(filter = "all") {
  const visiblePieces = artPieces.filter((piece) => filter === "all" || piece.category === filter);

  gallery.replaceChildren(
    ...visiblePieces.map((piece) => {
      const card = document.createElement("article");
      card.className = "art-card";

      const imageFrame = document.createElement("div");
      imageFrame.className = "art-card__image";

      const image = document.createElement("img");
      image.src = `https://images.unsplash.com/${piece.image}?w=760&auto=format&fit=crop&q=80`;
      image.alt = piece.description;
      image.loading = "lazy";
      image.decoding = "async";

      const category = document.createElement("span");
      category.className = "art-card__category";
      category.textContent = piece.label;

      const details = document.createElement("div");
      details.className = "art-card__details";

      const text = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "art-card__title";
      title.textContent = piece.title;

      const type = document.createElement("p");
      type.className = "art-card__type";
      type.textContent = "Sample gallery image";

      const enquire = document.createElement("a");
      enquire.className = "art-card__enquire";
      enquire.href = `mailto:${emailAddress}?subject=${encodeURIComponent(`Enquiry about ${piece.title}`)}`;
      enquire.textContent = "Ask about this ↗";

      text.append(title, type);
      imageFrame.append(image, category);
      details.append(text, enquire);
      card.append(imageFrame, details);
      return card;
    }),
  );
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderArtPieces(button.dataset.filter);
  });
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const formData = new FormData(enquiryForm);
  const subject = `Art enquiry from ${formData.get("name")}`;
  const message = [
    `Hello Brindha,`,
    ``,
    `My name is ${formData.get("name")}.`,
    `You can reply to me at ${formData.get("email")}.`,
    `I'm interested in: ${formData.get("interest")}.`,
    ``,
    `${formData.get("message")}`,
  ].join("\n");

  window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderArtPieces();
