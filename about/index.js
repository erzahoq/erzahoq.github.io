const identity = document.getElementById("identity");

for (const badge of identity.children) {
  const tooltip = badge.querySelector(".tip");
  const show = () => tooltip.showPopover({ source: badge });
  const hide = () => tooltip.hidePopover();

  badge.addEventListener("mouseover", show);
  badge.addEventListener("mouseout", hide);
  badge.addEventListener("focus", show);
  badge.addEventListener("blur", hide);
}

const pageButtons = document.querySelectorAll(".page-tabs button");
const pagePanels = document.querySelectorAll(".about-panel");
const tabSlider = document.querySelector(".tab-slider");

function positionSlider() {
  const selected = document.querySelector(".page-tabs button[aria-pressed='true']");
  tabSlider.style.left = `${selected.offsetLeft}px`;
  tabSlider.style.width = `${selected.offsetWidth}px`;
}

for (const button of pageButtons) {
  button.addEventListener("click", () => {
    for (const otherButton of pageButtons) {
      otherButton.setAttribute("aria-pressed", String(otherButton === button));
    }

    for (const panel of pagePanels) {
      panel.hidden = panel.id !== button.dataset.page;
    }

    if (button.dataset.page !== "games") closeGameDetails();
    positionSlider();
  });
}

positionSlider();
void tabSlider.offsetWidth;
tabSlider.classList.add("is-ready");

const tabResizeObserver = new ResizeObserver(positionSlider);
tabResizeObserver.observe(document.querySelector(".page-tabs"));

document.getElementById("age").textContent = Math.floor((Date.now() - 1220450400000) / 31556952000);

const timeFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Vancouver",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Vancouver",
  weekday: "long",
});

function updateTime() {
  const now = new Date();
  document.getElementById("local-time-time").textContent = timeFormat.format(now);
  document.getElementById("local-time-date").textContent = dateFormat.format(now);
}

updateTime();
setInterval(updateTime, 1000);

const games = [
  {
    title: "Celeste",
    accent: "#de8baf",
    artwork: "assets/games/celeste.jpg",
    hours: 2800,
    highlightFrame: "celeste",
    flavourText: "funny girl dies of strawberry and gold overdose (sad story)",
    artworkSource: "https://x.com/iloli_i8g/status/1905303044411326636/photo/1",
    thoughts: "this is my favourite game of all time, i started playing late 2022 and have been addicted ever since! it means a lot to me, it helped me make so many friends through it, and i really appreciate the entire community as a whole!",
    highlights: [
      {
        title: "farewell golden",
        image: "assets/screenshots/celeste-fwg.png",
        imageSide: "left",
        alt: "farewell golden!!",
        description: "200h grind but super worth in the end, one of the coolest things ive done in celeste for sure",
        url: "https://www.youtube.com/watch?v=PCrwvYKmxnM",
        linkLabel: "watch the run",
      },
      {
        title: "pinball purgatory clear",
        image: "assets/screenshots/celeste-pumber.png",
        imageSide: "right",
        alt: "pumber stats",
        description: "current hardest map i've cleared.",
        url: "https://www.youtube.com/watch?v=ASdx27WAjRo",
        linkLabel: "clear vid",
      },
    ],
    links: [
      {
        label: "check out my spreadsheet!",
        url: "https://docs.google.com/spreadsheets/d/1-FUgp3V9TatBh6vRNhHXR_9GHo9CfWtqWmUcNJiEKV4/edit?usp=sharing",
      },
    ],
  },
  {
    title: "TETR.IO",
    accent: "#80c9c0",
    artwork: "assets/games/tetrio.jpg",
    hours: 800,
    thoughts: "my current addiction. im around SS in league, although i mostly play quick play. i don’t really enjoy league because it’s stressful and also not rewarding, so i would rather play the other gamemodes.\n\ni’m somewhat proficient in allspin, and i love doing revive runs! i was able to find so many new friends through this game. it also inspired some of my projects!",
    highlights: [
      {
        title: "harbinger :3",
        image: "assets/screenshots/tetrio-harbinger.png",
        imageSide: "left",
        alt: "tetrio achievement",
        description: "rr shiny",
      },
      {
        title: "revive pb",
        image: "assets/screenshots/tetrio-revives.png",
        imageSide: "right",
        alt: "tetrio rank",
        description: "they kept dying for some reason :(",
      },
    ],
  },
  {
    title: "Deltarune",
    accent: "#b1a2e4",
    artwork: "assets/games/deltarune.jpg",
    hours: 100,
    flavourText: "\"Despite everything, it's still you.\"",
    thoughts: "this game means a lot to me, i picked it up around when the pandemic hit and it's been a meaningful part of my life ever since. one of the few games that have really stuck with me, and i can't wait for the next chapters! i’m a big fan of the music in this game and undertale for that matter, and that’s likely what you’ll catch me listening to!",
  },
  {
    title: "Big Walk",
    accent: "#d1bd86",
    artwork: "assets/games/big-walk.jpg",
    hours: 40,
    thoughts: "big walk means a lot to me because of the people i played it with. every time we had a session, it was mainly about the people i was playing with and not the game. and before we started, i barely knew the group, and i'd really wanted a chance to get to know everyone better.\n\nthe most memorable thing was how everyone was looking out for each other, and i was really happy that i felt welcomed and included while playing. i'm so greatful i got to share this experience with them, and even happier that i got to get closer to everyone because of it. <3",
    highlights: [
      {
        title: "hanging out",
        image: "assets/screenshots/bigwalk-1.png",
        imageSide: "right",
      },
      {
        title: "disconnected !!!",
        image: "assets/screenshots/bigwalk-disconnect.png",
        imageSide: "left",
        description: "scary",
      },
    ],
  },
  {
    title: "Hollow Knight",
    accent: "#99b9db",
    artwork: "assets/games/hollowknight.jpg",
    hours: 120,
    thoughts: "this game is cool! im not a hardcore fan but i like watching content on the game and enjoy doing randomisers on the game sometimes. i enjoy fighting most of the bosses and listening to all the music!",
  },
  {
    title: "Phigros",
    accent: "#bdace9",
    artwork: "assets/games/phigros.jpg",
    hours: null,
  },
  {
    title: "Terraria",
    accent: "#a9c39c",
    artwork: "assets/games/terraria.jpg",
    hours: 1400,
  },
  {
    title: "Minecraft",
    accent: "#99c6b2",
    artwork: "assets/games/minecraft.jpg",
    hours: null,
  },
  {
    title: "Balatro",
    accent: "#e59c91",
    artwork: "assets/games/balatro.jpg",
    hours: 650,
  },
];

const library = document.querySelector(".game-library");
const gameDialog = document.getElementById("game-dialog");
const dialogContent = document.querySelector(".game-dialog-content");
const closeButton = document.querySelector(".game-dialog-close");
let selectedCard = null;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function safeURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value, document.baseURI);
    return ["http:", "https:", "file:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function gameArtwork(game) {
  const cover = element("div", "game-artwork");
  cover.style.setProperty("--cover-accent", game.accent);

  const placeholder = element("div", "cover-placeholder");
  placeholder.append(element("span", "cover-name", game.title));
  cover.append(placeholder);

  const src = safeURL(game.artwork);
  if (src) {
    const image = element("img");
    image.alt = `${game.title} artwork`;
    image.loading = "lazy";
    image.addEventListener("error", () => image.remove(), { once: true });
    image.src = src;
    cover.append(image);
  }

  return cover;
}

function externalLink(label, url) {
  const href = safeURL(url);
  if (!href) return null;
  const link = element("a", "highlight-link", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createHighlightCard(cardData, gameFrame = "plain") {
  const card = element("article", "highlight-card");

  const imageSrc = safeURL(cardData.image);
  if (imageSrc) {
    card.classList.add("has-image");
    if (cardData.imageSide === "right") card.classList.add("image-right");
    const imageWrap = element("div", "highlight-image");
    if ((cardData.frame || gameFrame) === "celeste") imageWrap.classList.add("frame-celeste");
    const image = element("img");
    image.src = imageSrc;
    image.alt = cardData.alt ?? cardData.title ?? "Game highlight";
    image.loading = "lazy";
    imageWrap.append(image);
    card.append(imageWrap);
  }

  const body = element("div", "highlight-body");

  if (cardData.title) body.append(element("h4", "highlight-title", cardData.title));
  if (cardData.description) body.append(element("p", "highlight-text", cardData.description));

  const link = externalLink(cardData.linkLabel || "Open link", cardData.url);
  if (link) {
    const actions = element("div", "highlight-actions");
    actions.append(link);
    body.append(actions);
  }

  card.append(body);
  return card;
}

function renderGameDetails(game) {
  document.getElementById("game-dialog-title").textContent = game.title;
  const flavour = document.getElementById("game-dialog-flavour");
  flavour.textContent = game.flavourText || "";
  flavour.hidden = !game.flavourText?.trim();
  dialogContent.replaceChildren();

  const summary = element("section", "detail-section game-summary");
  if (game.hours != null) {
    const meta = element("div", "game-meta");
    meta.append(element("span", "meta-pill", `${game.hours} hours played`));
    summary.append(meta);
  }
  summary.append(element("p", "game-thoughts", game.thoughts));
  dialogContent.append(summary);

  if (game.highlights?.length) {
    const section = element("section", "detail-section");
    section.append(element("h3", "", "highlights"));
    const list = element("div", "highlight-list");
    for (const cardData of game.highlights) {
      list.append(createHighlightCard(cardData, game.highlightFrame));
    }
    section.append(list);
    dialogContent.append(section);
  }

  const linkButtons = element("div", "game-link-buttons");
  for (const link of game.links || []) {
    const button = externalLink(link.label, link.url);
    if (button) linkButtons.append(button);
  }
  if (linkButtons.children.length) dialogContent.append(linkButtons);

  const source = externalLink("artwork source ↗", game.artworkSource);
  if (source) {
    const footer = element("footer", "game-source");
    footer.append(source);
    dialogContent.append(footer);
  }
}

function openGameDetails(game, card) {
  renderGameDetails(game);
  selectedCard = card;
  card.classList.add("is-selected");
  card.setAttribute("aria-expanded", "true");
  document.documentElement.classList.add("game-modal-open");
  gameDialog.showModal();
  gameDialog.scrollTop = 0;
}

function closeGameDetails() {
  gameDialog.close();
}

gameDialog.addEventListener("close", () => {
  document.documentElement.classList.remove("game-modal-open");
  if (!selectedCard) return;
  selectedCard.classList.remove("is-selected");
  selectedCard.setAttribute("aria-expanded", "false");
  selectedCard.focus({ preventScroll: true });
  selectedCard = null;
});

for (const game of games) {
  const card = element(game.thoughts ? "button" : "div", "game-card");
  if (game.thoughts) {
    card.type = "button";
    card.setAttribute("aria-label", `View ${game.title} thoughts`);
    card.setAttribute("aria-controls", "game-dialog");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-expanded", "false");
    card.addEventListener("click", () => openGameDetails(game, card));
  }
  card.append(gameArtwork(game), element("span", "game-title", game.title));
  if (game.hours != null) {
    card.append(element("span", "game-hours", `${game.hours} hours played`));
  }
  library.append(card);
}

closeButton.addEventListener("click", closeGameDetails);
gameDialog.addEventListener("click", event => {
  if (event.target !== gameDialog) return;
  const rect = gameDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) closeGameDetails();
});

const preferences = {
  statuses: {
    preferred: {
      label: "preferred",
      color: "#f0a4db",
      icon: "M12 20s-8-4.8-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6.2-8 11-8 11Z",
    },
    okay: {
      label: "okay",
      color: "#c9b8ed",
      icon: "m5 12 4 4L19 6",
    },
    jokingly: {
      label: "jokingly",
      color: "#e6bd79",
      icon: "M9 9h.01M15 9h.01M8 14s1 3 4 3 4-3 4-3M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    },
    close: {
      label: "close friends only",
      color: "#a5b3ff",
      icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M15 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    },
    avoid: {
      label: "avoid",
      color: "#aaa0b7",
      icon: "m8 8 8 8m0-8-8 8M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    },
  },
  sections: [
    {
      title: "names",
      entries: [
        { term: "erz", status: "preferred" },
        { term: "erza", status: "okay" },
        { term: "ezra", status: "avoid" },
      ],
    },
    {
      title: "pronouns",
      entries: [
        { term: "she/her", status: "preferred" },
        { term: "they/them", status: "okay" },
        { term: "he/him", status: "avoid" },
      ],
    },
    {
      title: "honorifics",
      entries: [
        { term: "no honorific", status: "preferred" },
        { term: "Ma’am", status: "jokingly" },
        { term: "Ms.", status: "jokingly" },
        { term: "Madam", status: "avoid" },
        { term: "Mr.", status: "avoid" },
        { term: "Sir", status: "avoid" },
      ],
    },
    {
      title: "person / family descriptions",
      entries: [
        { term: "girl", status: "preferred" },
        { term: "sis", status: "preferred" },
        { term: "bro", status: "close" },
        { term: "dude", status: "close" },
        { term: "lady", status: "okay" },
        { term: "woman", status: "okay" },
        { term: "person", status: "okay" },
      ],
    },
    {
      title: "compliments",
      entries: [
        { term: "pretty", status: "preferred" },
        { term: "cute", status: "preferred" },
        { term: "handsome", status: "avoid" },
        { term: "hot", status: "avoid" },
        { term: "sexy", status: "avoid" },
      ],
    },
    {
      title: "relationship descriptions",
      entries: [
        { term: "friend", status: "preferred" },
        { term: "partner", status: "avoid" },
      ],
    },
  ],
};

function preferenceIcon(path) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const attributes = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.8",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
    focusable: "false",
  };
  for (const [name, value] of Object.entries(attributes)) {
    svg.setAttribute(name, value);
  }
  const shape = document.createElementNS(svg.namespaceURI, "path");
  shape.setAttribute("d", path);
  svg.append(shape);
  return svg;
}

const preferenceLegend = document.querySelector(".preference-legend");
for (const status of Object.values(preferences.statuses)) {
  const item = element("li");
  item.style.color = status.color;
  item.append(preferenceIcon(status.icon), element("span", "", status.label));
  preferenceLegend.append(item);
}
const preferenceSections = document.querySelector(".preference-sections");
preferences.sections.forEach((data, sectionIndex) => {
  const section = element("section", "preference-section");
  const heading = element("h2", "", data.title);
  heading.id = `preference-heading-${sectionIndex}`;
  section.setAttribute("aria-labelledby", heading.id);
  const list = element("ul", "preference-list");
  for (const entry of data.entries) {
    const status = preferences.statuses[entry.status];
    const item = element("li", `preference-entry preference-${entry.status}`);
    item.style.color = status.color;
    item.append(
      preferenceIcon(status.icon),
      element("span", "preference-term", entry.term),
      element("span", "visually-hidden", `, ${status.label}`)
    );
    list.append(item);
  }
  section.append(heading, list);
  preferenceSections.append(section);
});

const projectGrid = document.querySelector("#projects .project-grid");
const projectCardObserver = new ResizeObserver(entries => {
  for (const { target: card } of entries) {
    const height = card.getBoundingClientRect().height;
    if (height > 0) card.style.gridRowEnd = `span ${Math.ceil(height) + 20}`;
  }
});

projectGrid.classList.add("is-masonry");
for (const card of projectGrid.children) {
  projectCardObserver.observe(card);
}
