const STORAGE_KEY = "pocket-relics-binder-save";
const BONUS_MILESTONES = [4, 8, 12, 18, 24, 30];

const rarityMeta = {
  common: {
    name: "Common",
    className: "is-common",
    hint: "Open any pack. Commons are your steady binder builders and appear in every set.",
    description: "Reliable pulls that fill pages fast.",
    duplicateValue: 4,
  },
  rare: {
    name: "Rare",
    className: "is-rare",
    hint: "Rare cards show up most often in Neon Drift and Prism Parade packs.",
    description: "Flashier cuts with cleaner odds.",
    duplicateValue: 9,
  },
  legendary: {
    name: "Legendary",
    className: "is-legendary",
    hint: "Aim for the bonus slot in Ember Crown and Prism Parade for your best Legendary shot.",
    description: "Big-stage art with strong pull energy.",
    duplicateValue: 18,
  },
  secret: {
    name: "Secret",
    className: "is-secret",
    hint: "Secret cards are hidden in the bonus slot, especially inside Eclipse Archive packs.",
    description: "Hidden foil variants with sharp color bursts.",
    duplicateValue: 32,
  },
  og: {
    name: "OG",
    className: "is-og",
    hint: "OG relics are the oldest chase. Even Eclipse Archive only gives a tiny chance.",
    description: "The super rare legacy chase tier.",
    duplicateValue: 60,
  },
};

const packs = [
  {
    id: "neon-drift",
    name: "Neon Drift",
    series: "Street Sparks",
    cost: 120,
    description:
      "Fast, colorful starter packs that flood your binder with Commons and a healthy Rare lane.",
    hint: "Best pack to stack starter pages and chase more Rare pulls.",
    badges: [
      { label: "5 cards", detail: "Four steady slots plus one boosted slot." },
      { label: "Rare tilt", detail: "Higher Rare odds than the base shop pack." },
    ],
    weights: { common: 62, rare: 28, legendary: 8, secret: 1.95, og: 0.05 },
    bonusWeights: { common: 28, rare: 49, legendary: 18, secret: 4.85, og: 0.15 },
  },
  {
    id: "ember-crown",
    name: "Ember Crown",
    series: "Champion Vault",
    cost: 170,
    description:
      "A hotter premium pack with bigger Legendary heat and enough Rare shine to feel like a win.",
    hint: "The safest route if you want a steady Legendary climb.",
    badges: [
      { label: "Legendary path", detail: "The boosted slot leans heavily toward Legendary cards." },
      { label: "5 cards", detail: "A balanced mix with stronger premium rates." },
    ],
    weights: { common: 50, rare: 31, legendary: 15, secret: 3.9, og: 0.1 },
    bonusWeights: { common: 20, rare: 37, legendary: 31, secret: 11.65, og: 0.35 },
  },
  {
    id: "prism-parade",
    name: "Prism Parade",
    series: "Festival Set",
    cost: 220,
    description:
      "A confetti-bright mixed chase pack where Rare, Legendary, and Secret all stay live.",
    hint: "Great all-around chase pack when you want surprises from every upper tier.",
    badges: [
      { label: "Balanced chase", detail: "Good spread across Rare, Legendary, and Secret." },
      { label: "Secret lane", detail: "Better Secret odds than starter packs." },
    ],
    weights: { common: 42, rare: 32, legendary: 17, secret: 8.8, og: 0.2 },
    bonusWeights: { common: 12, rare: 33, legendary: 29, secret: 25.3, og: 0.7 },
  },
  {
    id: "eclipse-archive",
    name: "Eclipse Archive",
    series: "Time Capsule",
    cost: 320,
    description:
      "The prestige pack. Fewer freebies, sharper chase rates, and your clearest doorway to OG relics.",
    hint: "Best odds for Secret and OG pulls, but it costs a real stack of coins.",
    badges: [
      { label: "OG chase", detail: "The best pack in the shop for legacy-tier OG relics." },
      { label: "Secret burst", detail: "The boosted slot can spike into Secret fast." },
    ],
    weights: { common: 29, rare: 32, legendary: 22, secret: 16.5, og: 0.5 },
    bonusWeights: { common: 0, rare: 28, legendary: 35, secret: 35.5, og: 1.5 },
  },
];

const cardPool = [
  { id: "sprout-fox", name: "Sprout Fox", vibe: "A leaf-tail scout that darts through rooftop gardens.", series: "Street Sparks", rarity: "common" },
  { id: "gale-guppy", name: "Gale Guppy", vibe: "A sky-swimming guppy that rides storm drains like rapids.", series: "Street Sparks", rarity: "common" },
  { id: "tin-mole", name: "Tin Mole", vibe: "A tunnel digger wearing polished scrap armor.", series: "Street Sparks", rarity: "common" },
  { id: "cinder-mouse", name: "Cinder Mouse", vibe: "Tiny paws, bright sparks, and a runaway engine heart.", series: "Champion Vault", rarity: "common" },
  { id: "moss-byte", name: "Moss Byte", vibe: "A cube-backed crawler that stores maps in mossy tiles.", series: "Festival Set", rarity: "common" },
  { id: "ripple-fawn", name: "Ripple Fawn", vibe: "Its antlers hum when the tide shifts at dusk.", series: "Festival Set", rarity: "common" },
  { id: "lumen-pup", name: "Lumen Pup", vibe: "A neon trail follows wherever it bolts.", series: "Street Sparks", rarity: "common" },
  { id: "amber-toad", name: "Amber Toad", vibe: "A slow hopper with glowing ember freckles.", series: "Champion Vault", rarity: "common" },

  { id: "volt-jaguar", name: "Volt Jaguar", vibe: "A sprinting cat whose mane pops like marquee lights.", series: "Street Sparks", rarity: "rare" },
  { id: "reef-stag", name: "Reef Stag", vibe: "A coral-horn guardian that patrols flooded ruins.", series: "Festival Set", rarity: "rare" },
  { id: "mirror-kite", name: "Mirror Kite", vibe: "Its wings flash back whatever light hits them.", series: "Festival Set", rarity: "rare" },
  { id: "gear-hare", name: "Gear Hare", vibe: "Clockwork legs and impossible launch speed.", series: "Champion Vault", rarity: "rare" },
  { id: "pulse-mamba", name: "Pulse Mamba", vibe: "A coiled circuit serpent that strikes in clean arcs.", series: "Street Sparks", rarity: "rare" },
  { id: "frost-heron", name: "Frost Heron", vibe: "A silent glider with icy ribbon feathers.", series: "Time Capsule", rarity: "rare" },
  { id: "glow-boar", name: "Glow Boar", vibe: "Tusks of polished crystal and a stage-diver charge.", series: "Champion Vault", rarity: "rare" },

  { id: "solflare-lion", name: "Solflare Lion", vibe: "Arena-born and surrounded by a living halo of sparks.", series: "Champion Vault", rarity: "legendary" },
  { id: "tidal-drake", name: "Tidal Drake", vibe: "An ocean ribbon dragon that curls around stadium lights.", series: "Festival Set", rarity: "legendary" },
  { id: "iron-owl-king", name: "Iron Owl King", vibe: "Old steel feathers, sharp eyes, and total calm.", series: "Time Capsule", rarity: "legendary" },
  { id: "nova-rhino", name: "Nova Rhino", vibe: "Charges so hard the air bends around its horn.", series: "Street Sparks", rarity: "legendary" },
  { id: "mythic-linx", name: "Mythic Linx", vibe: "A stealth hunter wrapped in aurora-static fur.", series: "Champion Vault", rarity: "legendary" },

  { id: "velvet-eclipse", name: "Velvet Eclipse", vibe: "A hidden hologram form that shows a second creature in the foil.", series: "Time Capsule", rarity: "secret" },
  { id: "rose-specter", name: "Rose Specter", vibe: "Petal smoke trails behind every step.", series: "Festival Set", rarity: "secret" },
  { id: "chrome-comet", name: "Chrome Comet", vibe: "A silver blur that leaves a star map in its wake.", series: "Street Sparks", rarity: "secret" },
  { id: "halo-gorgon", name: "Halo Gorgon", vibe: "Each scale glows with a locked-away arena memory.", series: "Champion Vault", rarity: "secret" },

  { id: "first-flare", name: "First Flare", vibe: "An ancient holo with edges that shimmer like a sunrise print.", series: "Time Capsule", rarity: "og" },
  { id: "oakbound-titan", name: "Oakbound Titan", vibe: "A legacy giant from the earliest binder legends.", series: "Time Capsule", rarity: "og" },
  { id: "zero-wave", name: "Zero Wave", vibe: "A ghostly prototype card whispered about by old collectors.", series: "Time Capsule", rarity: "og" },
];

const totalCards = cardPool.length;

const rarityOrder = ["common", "rare", "legendary", "secret", "og"];
const cardPoolByRarity = rarityOrder.reduce((map, rarity) => {
  map[rarity] = cardPool.filter((card) => card.rarity === rarity);
  return map;
}, {});

const shopGrid = document.querySelector("#shopGrid");
const openGrid = document.querySelector("#openGrid");
const binderGrid = document.querySelector("#binderGrid");
const binderSummary = document.querySelector("#binderSummary");
const rarityGuide = document.querySelector("#rarityGuide");
const eventLog = document.querySelector("#eventLog");
const coinCount = document.querySelector("#coinCount");
const uniqueCount = document.querySelector("#uniqueCount");
const packCount = document.querySelector("#packCount");
const openingLabel = document.querySelector("#openingLabel");
const bonusButton = document.querySelector("#bonusButton");
const shopCardTemplate = document.querySelector("#shopCardTemplate");
const cardTemplate = document.querySelector("#cardTemplate");
const tabButtons = [...document.querySelectorAll("[data-tab-target]")];
const tabPanels = [...document.querySelectorAll(".tab-panel")];

let state = loadState();

function loadState() {
  const fallback = {
    coins: 450,
    packsOpened: 0,
    collection: {},
    log: [
      "Pocket Relics Binder is live. You start with 450 coins and room for every pull.",
    ],
    milestonesClaimed: [],
    lastOpenedPackName: "",
    lastPull: [],
    activeOpening: null,
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    return {
      ...fallback,
      ...JSON.parse(raw),
    };
  } catch (error) {
    console.error("Unable to load save data", error);
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function weightedPick(weightMap) {
  const entries = Object.entries(weightMap);
  const totalWeight = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * totalWeight;

  for (const [rarity, weight] of entries) {
    roll -= weight;
    if (roll <= 0) {
      return rarity;
    }
  }

  return entries[entries.length - 1][0];
}

function drawUniqueCardByRarity(rarity, excludedIds) {
  const pool = cardPoolByRarity[rarity];
  const availableCards = pool.filter((card) => !excludedIds.includes(card.id));
  const source = availableCards.length ? availableCards : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function getOwnedCount(cardId) {
  return state.collection[cardId] || 0;
}

function getUniqueOwned() {
  return Object.values(state.collection).filter((count) => count > 0).length;
}

function getBonusReady() {
  const uniqueOwned = getUniqueOwned();
  const nextMilestone = BONUS_MILESTONES.find(
    (goal) => uniqueOwned >= goal && !state.milestonesClaimed.includes(goal),
  );
  return nextMilestone || null;
}

function addLog(message) {
  state.log = [message, ...state.log].slice(0, 8);
}

function renderRarityGuide() {
  rarityGuide.innerHTML = "";

  rarityOrder.forEach((rarity) => {
    const meta = rarityMeta[rarity];
    const pill = document.createElement("article");
    pill.className = `rarity-pill ${meta.className}`;
    pill.dataset.tooltip = meta.hint;
    pill.innerHTML = `
      <span class="section-kicker">${meta.name}</span>
      <strong>${meta.name}</strong>
      <p>${meta.description}</p>
    `;
    rarityGuide.appendChild(pill);
  });
}

function renderShop() {
  shopGrid.innerHTML = "";

  packs.forEach((pack) => {
    const node = shopCardTemplate.content.firstElementChild.cloneNode(true);
    node.dataset.tooltip = pack.hint;
    node.querySelector(".pack-series").textContent = pack.series;
    node.querySelector(".pack-cost").textContent = `${pack.cost} coins`;
    node.querySelector(".pack-name").textContent = pack.name;
    node.querySelector(".pack-text").textContent = pack.description;

    const badges = node.querySelector(".pack-badges");
    pack.badges.forEach((badge) => {
      const badgeNode = document.createElement("div");
      badgeNode.className = "pack-badge";
      badgeNode.dataset.tooltip = badge.detail;
      badgeNode.innerHTML = `
        <span class="section-kicker">Hover hint</span>
        <strong>${badge.label}</strong>
        <p>${badge.detail}</p>
      `;
      badges.appendChild(badgeNode);
    });

    const button = node.querySelector(".buy-button");
    button.textContent = state.activeOpening ? "Finish Current Opening" : `Buy ${pack.name}`;
    button.disabled = Boolean(state.activeOpening) || state.coins < pack.cost;
    if (button.disabled) {
      button.style.opacity = "0.5";
      button.style.cursor = "not-allowed";
    }
    button.addEventListener("click", () => buyPack(pack.id));

    shopGrid.appendChild(node);
  });
}

function createCardNode(card, countOverride = null, locked = false) {
  const node = cardTemplate.content.firstElementChild.cloneNode(true);
  const meta = rarityMeta[card.rarity];
  const count = countOverride ?? getOwnedCount(card.id);

  node.classList.add(meta.className);
  if (locked) {
    node.classList.add("locked");
  }

  node.dataset.tooltip = locked
    ? `Open more packs to discover ${card.name}.`
    : `${card.name} is in your binder. Duplicate copies convert to ${meta.duplicateValue} coins each.`;

  node.querySelector(".card-rarity").textContent = meta.name;
  node.querySelector(".card-name").textContent = locked ? "Unknown Relic" : card.name;
  node.querySelector(".card-vibe").textContent = locked ? "This slot opens once you pull the card." : card.vibe;
  node.querySelector(".card-series").textContent = card.series;
  node.querySelector(".card-count").textContent = locked ? "--" : `x${count}`;
  node.querySelector(".card-crest").textContent = locked
    ? "?"
    : card.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2);

  return node;
}

function renderBinder() {
  binderGrid.innerHTML = "";
  const uniqueOwned = getUniqueOwned();
  const nextMilestone =
    BONUS_MILESTONES.find((goal) => !state.milestonesClaimed.includes(goal)) || "All set";

  binderSummary.innerHTML = `
    <article class="summary-chip">
      <span class="binder-label">Completion</span>
      <strong>${Math.round((uniqueOwned / totalCards) * 100)}%</strong>
      <p>${uniqueOwned} of ${totalCards} cards collected.</p>
    </article>
    <article class="summary-chip">
      <span class="binder-label">Next Bonus</span>
      <strong>${nextMilestone === "All set" ? "Done" : nextMilestone}</strong>
      <p>${nextMilestone === "All set" ? "Every binder bonus has been claimed." : `Claim coins once you reach ${nextMilestone} unique cards.`}</p>
    </article>
    <article class="summary-chip">
      <span class="binder-label">Duplicate Value</span>
      <strong>Auto</strong>
      <p>Extra pulls instantly convert into fresh coins for the shop.</p>
    </article>
  `;

  rarityOrder.forEach((rarity) => {
    const meta = rarityMeta[rarity];
    const cards = cardPool.filter((card) => card.rarity === rarity);
    const ownedWithinRarity = cards.filter((card) => getOwnedCount(card.id) > 0).length;

    const section = document.createElement("section");
    section.className = "binder-group";
    section.innerHTML = `
      <div class="binder-group-header">
        <div>
          <p class="section-kicker">${meta.name}</p>
          <h3>${meta.name} Page</h3>
        </div>
        <p>${ownedWithinRarity} / ${cards.length} found</p>
      </div>
      <div class="binder-cards"></div>
    `;

    const bucket = section.querySelector(".binder-cards");

    cards.forEach((card) => {
      const owned = getOwnedCount(card.id) > 0;
      bucket.appendChild(createCardNode(card, null, !owned));
    });

    binderGrid.appendChild(section);
  });
}

function renderOpening() {
  openGrid.innerHTML = "";

  if (state.activeOpening) {
    const { packName, cardIds, revealedCount } = state.activeOpening;
    openingLabel.textContent =
      revealedCount >= cardIds.length
        ? `${packName} complete. All five cards are in your binder.`
        : `${packName}: click card ${revealedCount + 1} of ${cardIds.length} to reveal it.`;

    cardIds.forEach((cardId, index) => {
      if (index < revealedCount) {
        const card = cardPool.find((entry) => entry.id === cardId);
        openGrid.appendChild(createCardNode(card));
        return;
      }

      const back = createPackBackNode(index, revealedCount);
      openGrid.appendChild(back);
    });
    return;
  }

  if (!state.lastPull.length) {
    [
      "5-Card Pack",
      "Click",
      "Reveal",
      "Collect",
      "Chase OG",
    ].forEach((label) => {
      const back = document.createElement("article");
      back.className = "card-back large-back";
      back.innerHTML = `<span>${label}</span>`;
      openGrid.appendChild(back);
    });
    openingLabel.textContent = "Pick a pack from the shop to reveal your next run.";
    return;
  }

  openingLabel.textContent = `Last opened: ${state.lastOpenedPackName}. All five cards are saved in your binder.`;
  state.lastPull.forEach((cardId) => {
    const card = cardPool.find((entry) => entry.id === cardId);
    openGrid.appendChild(createCardNode(card));
  });
}

function createPackBackNode(index, revealedCount) {
  const canReveal = index === revealedCount;
  const back = document.createElement("button");
  back.type = "button";
  back.className = `card-back large-back reveal-back${canReveal ? " is-ready" : " is-waiting"}`;
  back.disabled = !canReveal;
  back.dataset.tooltip = canReveal
    ? "Click to reveal this card and add it to your binder."
    : "Reveal the earlier card first.";
  back.innerHTML = `<span>${canReveal ? "Click to Reveal" : `Card ${index + 1}`}</span>`;

  if (canReveal) {
    back.addEventListener("click", revealNextCard);
  }

  return back;
}

function renderLog() {
  eventLog.innerHTML = "";
  state.log.forEach((message) => {
    const item = document.createElement("li");
    item.textContent = message;
    eventLog.appendChild(item);
  });
}

function renderHeaderStats() {
  coinCount.textContent = state.coins;
  uniqueCount.textContent = `${getUniqueOwned()} / ${totalCards}`;
  packCount.textContent = state.packsOpened;
}

function renderBonusButton() {
  const nextBonus = getBonusReady();
  if (nextBonus) {
    bonusButton.disabled = false;
    bonusButton.textContent = `Claim ${nextBonus * 12} Coin Bonus`;
    bonusButton.style.opacity = "1";
    bonusButton.style.cursor = "pointer";
    return;
  }

  bonusButton.disabled = true;
  bonusButton.textContent = "Claim Binder Bonus";
  bonusButton.style.opacity = "0.55";
  bonusButton.style.cursor = "not-allowed";
}

function render() {
  renderHeaderStats();
  renderRarityGuide();
  renderShop();
  renderBinder();
  renderOpening();
  renderLog();
  renderBonusButton();
  saveState();
}

function buyPack(packId) {
  const pack = packs.find((entry) => entry.id === packId);
  if (!pack) return;

  if (state.coins < pack.cost) {
    addLog(`You need ${pack.cost - state.coins} more coins for ${pack.name}.`);
    render();
    return;
  }

  state.coins -= pack.cost;
  state.packsOpened += 1;
  state.lastOpenedPackName = pack.name;
  state.lastPull = [];
  state.activeOpening = {
    packName: pack.name,
    cardIds: [],
    revealedCount: 0,
    duplicateCoins: 0,
    pullSummary: [],
  };
  const pulledIds = [];

  for (let slot = 0; slot < 5; slot += 1) {
    const rarity = weightedPick(slot === 4 ? pack.bonusWeights : pack.weights);
    const card = drawUniqueCardByRarity(rarity, pulledIds);
    state.activeOpening.cardIds.push(card.id);
    pulledIds.push(card.id);
  }

  addLog(`${pack.name} bought. Click all five cards on the opening stage to reveal them.`);

  render();
  document.querySelector(".open-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function revealNextCard() {
  if (!state.activeOpening) return;

  const opening = state.activeOpening;
  const cardId = opening.cardIds[opening.revealedCount];
  const card = cardPool.find((entry) => entry.id === cardId);
  if (!card) return;

  const ownedCount = getOwnedCount(card.id);
  state.collection[card.id] = ownedCount + 1;
  state.lastPull.push(card.id);
  opening.revealedCount += 1;
  opening.pullSummary.push(`${rarityMeta[card.rarity].name}: ${card.name}`);

  if (ownedCount > 0) {
    const duplicateValue = rarityMeta[card.rarity].duplicateValue;
    state.coins += duplicateValue;
    opening.duplicateCoins += duplicateValue;
  }

  if (opening.revealedCount === opening.cardIds.length) {
    const duplicateText = opening.duplicateCoins
      ? ` Duplicates converted into ${opening.duplicateCoins} coins.`
      : "";
    addLog(`${opening.packName} complete: ${opening.pullSummary.join(" | ")}.${duplicateText}`);
    state.activeOpening = null;
  }

  render();
}

function claimBonus() {
  const nextBonus = getBonusReady();
  if (!nextBonus) return;

  const bonusCoins = nextBonus * 12;
  state.coins += bonusCoins;
  state.milestonesClaimed.push(nextBonus);
  addLog(`Binder milestone claimed: ${nextBonus} unique cards earned you ${bonusCoins} coins.`);
  render();
}

function switchTab(targetId) {
  tabButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tabTarget === targetId);
  });

  tabPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === targetId);
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.tabTarget));
});

bonusButton.addEventListener("click", claimBonus);

render();
