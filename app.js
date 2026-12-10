/**
 * 21 Days of Prayer — Application Script
 *
 * CONFIGURATION:
 * Update ASSET_BASE_URL below to point to your local image folder or CDN URL.
 * Expected files at ASSET_BASE_URL:
 *   - background.jpg
 *   - card-01.jpg through card-26.jpg
 */
const CONFIG = {
  // [INSERT YOUR FOLDER/CDN URL HERE] (e.g. "./assets" or "https://cdn.example.com/21-dop")
  ASSET_BASE_URL: "./assets",
  BACKGROUND_IMAGE: "background.jpg",

  // Optional: set a specific year (e.g. 2027) so dates before Jan 4 of that year
  // show "hasn't started yet" and dates after Jan 24 of that year show "has ended".
  // Leave as null for year-agnostic mode (Jan 1–3: before, Jan 4–24: active, Jan 25–Dec 31: ended).
  CAMPAIGN_YEAR: 2027,
};

/**
 * Full 21-Day Prayer Campaign Schedule (Jan 4 – Jan 24)
 * Maps every calendar day to its daily card and any paired campaign/special card.
 */
const CAMPAIGN_DAYS = [
  {
    day: 1,
    month: 1,
    dateNum: 4,
    dateLabel: "January 4",
    shortDate: "Jan 4",
    cards: [
      {
        kind: "daily",
        cardNumber: 2,
        filename: "card-02.jpg",
        badge: "Day 1 · Daily Prayer",
        title: "Belt of Truth",
        scripture: "Ephesians 6:10-20",
        prompt: "Ask for the TRUTH of God's Word to guide you today.",
      },
    ],
  },
  {
    day: 2,
    month: 1,
    dateNum: 5,
    dateLabel: "January 5",
    shortDate: "Jan 5",
    cards: [
      {
        kind: "daily",
        cardNumber: 3,
        filename: "card-03.jpg",
        badge: "Day 2 · Daily Prayer",
        title: "Breastplate of Righteousness",
        scripture: "Ephesians 6:10-20",
        prompt: "Appeal for God's righteousness to be on display in your life.",
      },
    ],
  },
  {
    day: 3,
    month: 1,
    dateNum: 6,
    dateLabel: "January 6",
    shortDate: "Jan 6",
    cards: [
      {
        kind: "daily",
        cardNumber: 4,
        filename: "card-04.jpg",
        badge: "Day 3 · Daily Prayer",
        title: "Shoes of Readiness",
        scripture: "Ephesians 6:10-20",
        prompt: "Pray for God to remind you of HIS peace that comes from the Gospel.",
      },
    ],
  },
  {
    day: 4,
    month: 1,
    dateNum: 7,
    dateLabel: "January 7",
    shortDate: "Jan 7",
    cards: [
      {
        kind: "daily",
        cardNumber: 5,
        filename: "card-05.jpg",
        badge: "Day 4 · Daily Prayer",
        title: "Shield of Faith",
        scripture: "Ephesians 6:10-20",
        prompt: "Request God's help in breaking free of lies the enemy whispers to you.",
      },
      {
        kind: "special",
        cardNumber: 6,
        filename: "card-06.jpg",
        badge: "Special Focus · Hope Can't Wait",
        campaignName: "Hope Can't Wait",
        title: "Hope Can't Wait",
        points: [
          "Pray for God to open doors to minister to people in need in our community.",
          "Pray for the Lord to stir generosity in the people of Concord.",
          "Pray for Gospel conversations weekly at the Hope Center.",
        ],
      },
    ],
  },
  {
    day: 5,
    month: 1,
    dateNum: 8,
    dateLabel: "January 8",
    shortDate: "Jan 8",
    cards: [
      {
        kind: "daily",
        cardNumber: 7,
        filename: "card-07.jpg",
        badge: "Day 5 · Daily Prayer",
        title: "Helmet of Salvation",
        scripture: "Ephesians 6:10-20",
        prompt: "Petition for confidence to walk in every aspect of my salvation.",
      },
    ],
  },
  {
    day: 6,
    month: 1,
    dateNum: 9,
    dateLabel: "January 9",
    shortDate: "Jan 9",
    cards: [
      {
        kind: "daily",
        cardNumber: 8,
        filename: "card-08.jpg",
        badge: "Day 6 · Daily Prayer",
        title: "Sword of the Spirit",
        scripture: "Ephesians 6:10-20",
        prompt: "Ask the Lord for His truth to prevail as you fight battles in your mind.",
      },
    ],
  },
  {
    day: 7,
    month: 1,
    dateNum: 10,
    dateLabel: "January 10",
    shortDate: "Jan 10",
    cards: [
      {
        kind: "daily",
        cardNumber: 9,
        filename: "card-09.jpg",
        badge: "Day 7 · Daily Prayer",
        title: "Proclaim the Kingdom",
        scripture: "Colossians 3:12-17",
        prompt: "Seek the Lord in how to create a home where Christ is reflected.",
      },
    ],
  },
  {
    day: 8,
    month: 1,
    dateNum: 11,
    dateLabel: "January 11",
    shortDate: "Jan 11",
    cards: [
      {
        kind: "daily",
        cardNumber: 10,
        filename: "card-10.jpg",
        badge: "Day 8 · Daily Prayer",
        title: "Love",
        scripture: "Galatians 5:22-24",
        prompt: "Appeal for God's Spirit to demonstrate love today to someone that is difficult to love.",
      },
      {
        kind: "special",
        cardNumber: 11,
        filename: "card-11.jpg",
        badge: "Special Focus · Revival at Concord",
        campaignName: "Revival at Concord",
        title: "Revival at Concord",
        points: [
          "Pray for REPENTANCE and REVIVAL in YOUR LIFE.",
          "Pray for true SALVATIONS and testimonies of BAPTISM every week at Concord.",
          "Pray for DEEP and LONG-LASTING REVIVAL in our CHURCH FAMILY.",
        ],
      },
    ],
  },
  {
    day: 9,
    month: 1,
    dateNum: 12,
    dateLabel: "January 12",
    shortDate: "Jan 12",
    cards: [
      {
        kind: "daily",
        cardNumber: 12,
        filename: "card-12.jpg",
        badge: "Day 9 · Daily Prayer",
        title: "Joy",
        scripture: "John 15:9-11",
        prompt: "Ask for time today to abide in God's love and experience His joy in your waiting.",
      },
    ],
  },
  {
    day: 10,
    month: 1,
    dateNum: 13,
    dateLabel: "January 13",
    shortDate: "Jan 13",
    cards: [
      {
        kind: "daily",
        cardNumber: 13,
        filename: "card-13.jpg",
        badge: "Day 10 · Daily Prayer",
        title: "Peace",
        scripture: "Isaiah 26:3",
        prompt: "Pray for God's peace to conquer your anxiety and fear.",
      },
    ],
  },
  {
    day: 11,
    month: 1,
    dateNum: 14,
    dateLabel: "January 14",
    shortDate: "Jan 14",
    cards: [
      {
        kind: "daily",
        cardNumber: 14,
        filename: "card-14.jpg",
        badge: "Day 11 · Daily Prayer",
        title: "Patience",
        scripture: "1 Corinthians 15:58",
        prompt: "Seek an opportunity to share the Gospel this week with a friend and wait patiently for it to take root in them.",
      },
    ],
  },
  {
    day: 12,
    month: 1,
    dateNum: 15,
    dateLabel: "January 15",
    shortDate: "Jan 15",
    cards: [
      {
        kind: "daily",
        cardNumber: 15,
        filename: "card-15.jpg",
        badge: "Day 12 · Daily Prayer",
        title: "Kindness",
        scripture: "Titus 3:3-7",
        prompt: "Ask the Lord to bring one person to mind that you can pour kindness on.",
      },
    ],
  },
  {
    day: 13,
    month: 1,
    dateNum: 16,
    dateLabel: "January 16",
    shortDate: "Jan 16",
    cards: [
      {
        kind: "daily",
        cardNumber: 17,
        filename: "card-17.jpg",
        badge: "Day 13 · Daily Prayer",
        title: "Goodness",
        scripture: "Matthew 5:16",
        prompt: "Pray for an awareness of God's goodness toward you.",
      },
      {
        kind: "special",
        cardNumber: 16,
        filename: "card-16.jpg",
        badge: "Special Focus · Scotland Church Plant",
        campaignName: "Scotland Church Plant",
        title: "Scotland Church Plant",
        points: [
          "Pray for a CHURCH PLANTER and 2 FAMILIES to be SENT to SCOTLAND.",
          "Pray for a SECURED 3 YEARS worth of FINANCES for the PLANTERS.",
          "Pray for a CHURCH LOCATION and MINISTRY EFFECTIVENESS in SCOTLAND.",
        ],
      },
    ],
  },
  {
    day: 14,
    month: 1,
    dateNum: 17,
    dateLabel: "January 17",
    shortDate: "Jan 17",
    cards: [
      {
        kind: "daily",
        cardNumber: 18,
        filename: "card-18.jpg",
        badge: "Day 14 · Daily Prayer",
        title: "Proclaim the Kingdom",
        scripture: "Acts 2:42",
        prompt: "Pray that Concord will be genuine believers committed to meeting spiritual and physical needs through our church.",
      },
    ],
  },
  {
    day: 15,
    month: 1,
    dateNum: 18,
    dateLabel: "January 18",
    shortDate: "Jan 18",
    cards: [
      {
        kind: "daily",
        cardNumber: 19,
        filename: "card-19.jpg",
        badge: "Day 15 · Daily Prayer",
        title: "Faithfulness",
        scripture: "Galatians 6:9-10",
        prompt: "Seek the Lord's help in staying faithful in doing good for others.",
      },
    ],
  },
  {
    day: 16,
    month: 1,
    dateNum: 19,
    dateLabel: "January 19",
    shortDate: "Jan 19",
    cards: [
      {
        kind: "daily",
        cardNumber: 20,
        filename: "card-20.jpg",
        badge: "Day 16 · Daily Prayer",
        title: "Gentleness",
        scripture: "1 Peter 3:14-17",
        prompt: "Ask for the fruit of gentleness when defending the faith and sharing the Gospel with the lost.",
      },
    ],
  },
  {
    day: 17,
    month: 1,
    dateNum: 20,
    dateLabel: "January 20",
    shortDate: "Jan 20",
    cards: [
      {
        kind: "daily",
        cardNumber: 22,
        filename: "card-22.jpg",
        badge: "Day 17 · Daily Prayer",
        title: "Self-Control",
        scripture: "Proverbs 25:28",
        prompt: "Seek the Lord for self-control over areas in your life that would leave you vulnerable to the enemy.",
      },
      {
        kind: "special",
        cardNumber: 21,
        filename: "card-21.jpg",
        badge: "Special Focus · Easter at Concord",
        campaignName: "Easter at Concord",
        title: "Easter at Concord",
        points: [
          "Pray for Concord to UNIQUELY REACH people in our community through our GRILL WALKS.",
          "Pray for us to see GENUINE SALVATIONS in SERVICES (Palm Sunday, Good Friday and Easter Sunday).",
          "Pray for a MOMENTUM of MINISTRY to flow out of Easter and through the Spring.",
        ],
      },
    ],
  },
  {
    day: 18,
    month: 1,
    dateNum: 21,
    dateLabel: "January 21",
    shortDate: "Jan 21",
    cards: [
      {
        kind: "daily",
        cardNumber: 23,
        filename: "card-23.jpg",
        badge: "Day 18 · Daily Prayer",
        title: "Reach Others",
        scripture: "1 John 3:18",
        prompt: "Petition the Lord for ways to love others today through action.",
      },
    ],
  },
  {
    day: 19,
    month: 1,
    dateNum: 22,
    dateLabel: "January 22",
    shortDate: "Jan 22",
    cards: [
      {
        kind: "daily",
        cardNumber: 24,
        filename: "card-24.jpg",
        badge: "Day 19 · Daily Prayer",
        title: "Grow in Community",
        scripture: "Hebrews 10:23-25",
        prompt: "Ask for clarity in ways to stir others up to love and good works.",
      },
    ],
  },
  {
    day: 20,
    month: 1,
    dateNum: 23,
    dateLabel: "January 23",
    shortDate: "Jan 23",
    cards: [
      {
        kind: "daily",
        cardNumber: 25,
        filename: "card-25.jpg",
        badge: "Day 20 · Daily Prayer",
        title: "Serve Christ",
        scripture: "Colossians 3:23-24",
        prompt: "Ask God to open your eyes to an area to serve in.",
      },
    ],
  },
  {
    day: 21,
    month: 1,
    dateNum: 24,
    dateLabel: "January 24",
    shortDate: "Jan 24",
    cards: [
      {
        kind: "daily",
        cardNumber: 26,
        filename: "card-26.jpg",
        badge: "Day 21 · Daily Prayer",
        title: "Proclaim the Kingdom",
        scripture: "Romans 10:13-15",
        prompt: "Ask God for a heart of surrender to go wherever the Lord is calling you this year in missions with Concord.",
      },
    ],
  },
];

/**
 * Official ESV Scripture Passages (English Standard Version)
 * Short passages (1-3 verses) display in full; longer passages (4+ verses)
 * show a 3-line preview with a "Read Full Passage" toggle above the prayer prompt.
 */
const ESV_PASSAGES = {
  "Ephesians 6:10-20": {
    long: true,
    verses: [
      { num: 10, text: "Finally, be strong in the Lord and in the strength of his might." },
      { num: 11, text: "Put on the whole armor of God, that you may be able to stand against the schemes of the devil." },
      { num: 12, text: "For we do not wrestle against flesh and blood, but against the rulers, against the authorities, against the cosmic powers over this present darkness, against the spiritual forces of evil in the heavenly places." },
      { num: 13, text: "Therefore take up the whole armor of God, that you may be able to withstand in the evil day, and having done all, to stand firm." },
      { num: 14, text: "Stand therefore, having fastened on the belt of truth, and having put on the breastplate of righteousness," },
      { num: 15, text: "and, as shoes for your feet, having put on the readiness given by the gospel of peace." },
      { num: 16, text: "In all circumstances take up the shield of faith, with which you can extinguish all the flaming darts of the evil one;" },
      { num: 17, text: "and take the helmet of salvation, and the sword of the Spirit, which is the word of God," },
      { num: 18, text: "praying at all times in the Spirit, with all prayer and supplication. To that end, keep alert with all perseverance, making supplication for all the saints," },
      { num: 19, text: "and also for me, that words may be given to me in opening my mouth boldly to proclaim the mystery of the gospel," },
      { num: 20, text: "for which I am an ambassador in chains, that I may declare it boldly, as I ought to speak." },
    ],
  },
  "Colossians 3:12-17": {
    long: true,
    verses: [
      { num: 12, text: "Put on then, as God's chosen ones, holy and beloved, compassionate hearts, kindness, humility, meekness, and patience," },
      { num: 13, text: "bearing with one another and, if one has a complaint against another, forgiving each other; as the Lord has forgiven you, so you also must forgive." },
      { num: 14, text: "And above all these put on love, which binds everything together in perfect harmony." },
      { num: 15, text: "And let the peace of Christ rule in your hearts, to which indeed you were called in one body. And be thankful." },
      { num: 16, text: "Let the word of Christ dwell in you richly, teaching and admonishing one another in all wisdom, singing psalms and hymns and spiritual songs, with thankfulness in your hearts to God." },
      { num: 17, text: "And whatever you do, in word or deed, do everything in the name of the Lord Jesus, giving thanks to God the Father through him." },
    ],
  },
  "Galatians 5:22-24": {
    long: false,
    verses: [
      { num: 22, text: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness," },
      { num: 23, text: "gentleness, self-control; against such things there is no law." },
      { num: 24, text: "And those who belong to Christ Jesus have crucified the flesh with its passions and desires." },
    ],
  },
  "John 15:9-11": {
    long: false,
    verses: [
      { num: 9, text: "As the Father has loved me, so have I loved you. Abide in my love." },
      { num: 10, text: "If you keep my commandments, you will abide in my love, just as I have kept my Father's commandments and abide in his love." },
      { num: 11, text: "These things I have spoken to you, that my joy may be in you, and that your joy may be full." },
    ],
  },
  "Isaiah 26:3": {
    long: false,
    verses: [
      { num: 3, text: "You keep him in perfect peace whose mind is stayed on you, because he trusts in you." },
    ],
  },
  "1 Corinthians 15:58": {
    long: false,
    verses: [
      { num: 58, text: "Therefore, my beloved brothers, be steadfast, immovable, always abounding in the work of the Lord, knowing that in the Lord your labor is not in vain." },
    ],
  },
  "Titus 3:3-7": {
    long: true,
    verses: [
      { num: 3, text: "For we ourselves were once foolish, disobedient, led astray, slaves to various passions and pleasures, passing our days in malice and envy, hated by others and hating one another." },
      { num: 4, text: "But when the goodness and loving kindness of God our Savior appeared," },
      { num: 5, text: "he saved us, not because of works done by us in righteousness, but according to his own mercy, by the washing of regeneration and renewal of the Holy Spirit," },
      { num: 6, text: "whom he poured out on us richly through Jesus Christ our Savior," },
      { num: 7, text: "so that being justified by his grace we might become heirs according to the hope of eternal life." },
    ],
  },
  "Matthew 5:16": {
    long: false,
    verses: [
      { num: 16, text: "In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven." },
    ],
  },
  "Acts 2:42": {
    long: false,
    verses: [
      { num: 42, text: "And they devoted themselves to the apostles' teaching and the fellowship, to the breaking of bread and the prayers." },
    ],
  },
  "Galatians 6:9-10": {
    long: false,
    verses: [
      { num: 9, text: "And let us not grow weary of doing good, for in due season we will reap, if we do not give up." },
      { num: 10, text: "So then, as we have opportunity, let us do good to everyone, and especially to those who are of the household of faith." },
    ],
  },
  "1 Peter 3:14-17": {
    long: true,
    verses: [
      { num: 14, text: "But even if you should suffer for righteousness' sake, you will be blessed. Have no fear of them, nor be troubled," },
      { num: 15, text: "but in your hearts honor Christ the Lord as holy, always being prepared to make a defense to anyone who asks you for a reason for the hope that is in you; yet do it with gentleness and respect," },
      { num: 16, text: "having a good conscience, so that, when you are slandered, those who revile your good behavior in Christ may be put to shame." },
      { num: 17, text: "For it is better to suffer for doing good, if that should be God's will, than for doing evil." },
    ],
  },
  "Proverbs 25:28": {
    long: false,
    verses: [
      { num: 28, text: "A man without self-control is like a city broken into and left without walls." },
    ],
  },
  "1 John 3:18": {
    long: false,
    verses: [
      { num: 18, text: "Little children, let us not love in word or talk but in deed and in truth." },
    ],
  },
  "Hebrews 10:23-25": {
    long: false,
    verses: [
      { num: 23, text: "Let us hold fast the confession of our hope without wavering, for he who promised is faithful." },
      { num: 24, text: "And let us consider how to stir up one another to love and good works," },
      { num: 25, text: "not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near." },
    ],
  },
  "Colossians 3:23-24": {
    long: false,
    verses: [
      { num: 23, text: "Whatever you do, work heartily, as for the Lord and not for men," },
      { num: 24, text: "knowing that from the Lord you will receive the inheritance as your reward. You are serving the Lord Christ." },
    ],
  },
  "Romans 10:13-15": {
    long: false,
    verses: [
      { num: 13, text: "For \"everyone who calls on the name of the Lord will be saved.\"" },
      { num: 14, text: "How then will they call on him in whom they have not believed? And how are they to believe in him of whom they have never heard? And how are they to hear without someone preaching?" },
      { num: 15, text: "And how are they to preach unless they are sent? As it is written, \"How beautiful are the feet of those who preach the good news!\"" },
    ],
  },
};

/* ==========================================================================
   Helpers & State
   ========================================================================== */
const state = {
  todayStatus: null, // { status: "before" | "active" | "after", dayIndex: number | null }
  currentDayIndex: null, // 0..20 when viewing a day, null when on holding screen
};

const els = {
  pageBgImg: document.getElementById("page-bg-img"),
  todayBtn: document.getElementById("today-btn"),
  daySelect: document.getElementById("day-select"),
  progressFill: document.getElementById("campaign-progress-fill"),
  holdingView: document.getElementById("holding-view"),
  holdingBadge: document.getElementById("holding-badge"),
  holdingTitle: document.getElementById("holding-title"),
  holdingMessage: document.getElementById("holding-message"),
  holdingSubtext: document.getElementById("holding-subtext"),
  browseCampaignBtn: document.getElementById("browse-campaign-btn"),
  dayView: document.getElementById("day-view"),
  dayDateLabel: document.getElementById("day-date-label"),
  dayNumberLabel: document.getElementById("day-number-label"),
  dualDayNote: document.getElementById("dual-day-note"),
  cardsContainer: document.getElementById("cards-container"),
  prevBtn: document.getElementById("prev-btn"),
  prevBtnSub: document.getElementById("prev-btn-sub"),
  nextBtn: document.getElementById("next-btn"),
  nextBtnSub: document.getElementById("next-btn-sub"),
  navPosition: document.getElementById("nav-position"),
};

function buildAssetUrl(filename) {
  const base = (CONFIG.ASSET_BASE_URL || "").replace(/\/+$/, "");
  return base ? `${base}/${filename}` : filename;
}

function padCardNumber(num) {
  return String(num).padStart(2, "0");
}

/**
 * Determine the effective "today" date.
 * Supports optional `?date=YYYY-MM-DD` query parameter for testing.
 */
function getEffectiveToday() {
  const params = new URLSearchParams(window.location.search);
  const dateParam = params.get("date");

  if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    const [y, m, d] = dateParam.split("-").map(Number);
    const parsed = new Date(y, m - 1, d);
    if (!Number.isNaN(parsed.getTime()) && parsed.getMonth() === m - 1 && parsed.getDate() === d) {
      return parsed;
    }
  }

  return new Date();
}

/**
 * Evaluate whether a date falls before Jan 4, inside Jan 4–24, or after Jan 24.
 */
function resolveCampaignStatus(date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1; // 1-12
  const dayOfMonth = date.getDate(); // 1-31

  if (typeof CONFIG.CAMPAIGN_YEAR === "number") {
    const current = new Date(year, month - 1, dayOfMonth);
    const start = new Date(CONFIG.CAMPAIGN_YEAR, 0, 4);
    const end = new Date(CONFIG.CAMPAIGN_YEAR, 0, 24);

    if (current < start) {
      return { status: "before", dayIndex: null };
    }
    if (current > end) {
      return { status: "after", dayIndex: null };
    }
    return { status: "active", dayIndex: dayOfMonth - 4 };
  }

  // Year-agnostic calendar check
  if (month === 1 && dayOfMonth < 4) {
    return { status: "before", dayIndex: null };
  }
  if (month === 1 && dayOfMonth >= 4 && dayOfMonth <= 24) {
    return { status: "active", dayIndex: dayOfMonth - 4 };
  }
  return { status: "after", dayIndex: null };
}

/**
 * Load full-page background.jpg safely without broken image indicators.
 */
function loadBackgroundImage() {
  const src = buildAssetUrl(CONFIG.BACKGROUND_IMAGE);
  const loader = new Image();
  loader.onload = () => {
    if (loader.naturalWidth > 0) {
      els.pageBgImg.src = src;
      els.pageBgImg.classList.add("is-loaded");
    }
  };
  loader.onerror = () => {
    // Keep CSS gradient fallback silently
  };
  loader.src = src;
}

/**
 * Populate the jump-to-day dropdown.
 */
function populateDaySelect() {
  els.daySelect.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = "Jump to a day…";
  els.daySelect.appendChild(placeholderOption);

  CAMPAIGN_DAYS.forEach((entry, index) => {
    const dailyCard = entry.cards.find((c) => c.kind === "daily") || entry.cards[0];
    const option = document.createElement("option");
    option.value = String(index);
    const dualMarker = entry.cards.length > 1 ? " ★" : "";
    option.textContent = `${entry.shortDate} · Day ${entry.day}: ${dailyCard.title}${dualMarker}`;
    els.daySelect.appendChild(option);
  });
}

/* ==========================================================================
   Rendering
   ========================================================================== */
function renderHoldingScreen(status) {
  state.currentDayIndex = null;

  els.dayView.hidden = true;
  els.holdingView.hidden = false;
  els.todayBtn.hidden = true;
  els.daySelect.value = "";
  els.progressFill.style.width = status === "after" ? "100%" : "0%";

  if (status === "before") {
    els.holdingBadge.textContent = "January 4–24, 2027";
    els.holdingTitle.textContent = "Join Us in January for 21 Days of Prayer at Concord";
    els.holdingMessage.textContent =
      "Starting January 4, come back each morning for that day's Scripture and prayer focus as we seek God together.";
    els.holdingSubtext.textContent =
      "Want to look ahead? You can preview the daily prayer cards below.";
    els.browseCampaignBtn.textContent = "Preview Day 1";
  } else {
    els.holdingBadge.textContent = "January 4–24, 2027";
    els.holdingTitle.textContent = "21 Days of Prayer Has Concluded";
    els.holdingMessage.textContent =
      "Thank you for praying with our church family from January 4 through January 24.";
    els.holdingSubtext.textContent =
      "All 21 daily prayer cards remain available whenever you want to revisit them.";
    els.browseCampaignBtn.textContent = "Browse the 21 Days";
  }
}

/**
 * Build an individual card element (daily, special campaign, or DOP logo)
 * with a clean placeholder that seamlessly upgrades when the image loads.
 */
function createCardElement(card, dayEntry) {
  const article = document.createElement("article");
  article.className = `prayer-card prayer-card--${card.kind}`;

  // Visual Media Frame (Placeholder shown by default; real image fades in only if valid)
  const media = document.createElement("div");
  media.className = "card-media";

  const placeholder = document.createElement("div");
  placeholder.className = "card-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute(
    "aria-label",
    `Card ${padCardNumber(card.cardNumber)}: Day ${dayEntry.day}, ${dayEntry.dateLabel}, ${card.title}`
  );

  const placeholderTop = document.createElement("div");
  placeholderTop.className = "placeholder-top";

  const cardNumSpan = document.createElement("span");
  cardNumSpan.className = "placeholder-card-num";
  cardNumSpan.textContent = `Card ${padCardNumber(card.cardNumber)}`;

  const dateSpan = document.createElement("span");
  dateSpan.className = "placeholder-date";
  dateSpan.textContent = dayEntry.dateLabel;

  placeholderTop.append(cardNumSpan, dateSpan);

  const placeholderCenter = document.createElement("div");
  placeholderCenter.className = "placeholder-center";

  const daySpan = document.createElement("span");
  daySpan.className = "placeholder-day";
  daySpan.textContent =
    card.kind === "special"
      ? `Day ${dayEntry.day} · Special Campaign`
      : card.kind === "logo"
      ? `Day ${dayEntry.day} · Campaign Logo`
      : `Day ${dayEntry.day} of 21`;

  const placeholderTitle = document.createElement("p");
  placeholderTitle.className = "placeholder-title";
  placeholderTitle.textContent = card.title;

  placeholderCenter.append(daySpan, placeholderTitle);

  const placeholderBottom = document.createElement("div");
  placeholderBottom.className = "placeholder-bottom";

  const kindSpan = document.createElement("span");
  kindSpan.className = "placeholder-kind";
  kindSpan.textContent = "21 Days of Prayer";

  placeholderBottom.appendChild(kindSpan);

  placeholder.append(placeholderTop, placeholderCenter, placeholderBottom);
  media.appendChild(placeholder);

  // Preload card image off-DOM so a broken image icon can never appear
  const imageUrl = buildAssetUrl(card.filename);
  const loader = new Image();
  loader.onload = () => {
    if (loader.naturalWidth > 0 && media.isConnected) {
      const img = document.createElement("img");
      img.className = "card-img";
      img.src = imageUrl;
      img.alt = `${card.displayTitle || card.title}, ${dayEntry.dateLabel} (Day ${dayEntry.day})`;
      media.appendChild(img);
      media.classList.add("has-image");
    }
  };
  loader.onerror = () => {
    // Missing or unreadable image — clean placeholder stays visible
  };
  loader.src = imageUrl;

  // Text Content Panel
  const body = document.createElement("div");
  body.className = "card-body";

  const pill = document.createElement("span");
  pill.className = `pill pill--${card.kind}`;
  pill.textContent = card.badge;
  body.appendChild(pill);

  const heading = document.createElement("h2");
  heading.className = "card-title";
  heading.textContent = card.displayTitle || card.title;
  body.appendChild(heading);

  if (card.scripture) {
    const scripture = document.createElement("p");
    scripture.className = "card-scripture";
    scripture.textContent = `${card.scripture} · ESV`;
    body.appendChild(scripture);

    const passage = ESV_PASSAGES[card.scripture];
    if (passage && Array.isArray(passage.verses) && passage.verses.length > 0) {
      const box = document.createElement("div");
      box.className = passage.long ? "scripture-box is-clamped" : "scripture-box";

      const textP = document.createElement("p");
      textP.className = "scripture-text";
      const showNums = passage.verses.length > 1;

      passage.verses.forEach((v, idx) => {
        if (idx > 0) textP.appendChild(document.createTextNode(" "));
        if (showNums) {
          const sup = document.createElement("sup");
          sup.className = "verse-num";
          sup.textContent = String(v.num);
          textP.appendChild(sup);
        }
        textP.appendChild(document.createTextNode(v.text));
      });

      box.appendChild(textP);

      if (passage.long) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "scripture-toggle";
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.textContent = "Read Full Passage ↓";
        toggleBtn.addEventListener("click", () => {
          const isNowClamped = box.classList.toggle("is-clamped");
          toggleBtn.setAttribute("aria-expanded", String(!isNowClamped));
          toggleBtn.textContent = isNowClamped ? "Read Full Passage ↓" : "Show Less ↑";
        });
        box.appendChild(toggleBtn);
      }

      body.appendChild(box);
    }
  } else if (card.subtitle) {
    const subtitle = document.createElement("p");
    subtitle.className = "card-scripture";
    subtitle.textContent = card.subtitle;
    body.appendChild(subtitle);
  }

  if (card.prompt) {
    if (card.scripture) {
      const promptLabel = document.createElement("p");
      promptLabel.className = "card-prompt-label";
      promptLabel.textContent = "Prayer Focus";
      body.appendChild(promptLabel);
    }
    const prompt = document.createElement("p");
    prompt.className = "card-prompt";
    prompt.textContent = card.prompt;
    body.appendChild(prompt);
  }

  if (Array.isArray(card.points) && card.points.length > 0) {
    const list = document.createElement("ul");
    list.className = "special-points";
    card.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      list.appendChild(li);
    });
    body.appendChild(list);
  }

  article.append(media, body);
  return article;
}

function renderDay(dayIndex) {
  const clamped = Math.max(0, Math.min(CAMPAIGN_DAYS.length - 1, dayIndex));
  state.currentDayIndex = clamped;

  const entry = CAMPAIGN_DAYS[clamped];
  const isDual = entry.cards.length > 1;

  els.holdingView.hidden = true;
  els.dayView.hidden = false;
  els.dayView.classList.toggle("day-view--single", !isDual);
  els.dayView.classList.toggle("day-view--dual", isDual);

  // Header & meta updates
  els.dayDateLabel.textContent = entry.dateLabel;
  els.dayNumberLabel.textContent = `Day ${entry.day} of ${CAMPAIGN_DAYS.length}`;
  els.daySelect.value = String(clamped);

  const progressPct = ((clamped + 1) / CAMPAIGN_DAYS.length) * 100;
  els.progressFill.style.width = `${progressPct}%`;

  // Special dual-card badge in the day header
  const specialCard = entry.cards.find((c) => c.kind === "special");
  const logoCard = entry.cards.find((c) => c.kind === "logo");
  if (specialCard) {
    els.dualDayNote.textContent = `Special Focus · ${specialCard.campaignName}`;
    els.dualDayNote.hidden = false;
  } else if (logoCard) {
    els.dualDayNote.textContent = "Campaign Launch · 2 Cards";
    els.dualDayNote.hidden = false;
  } else {
    els.dualDayNote.hidden = true;
  }

  // Show "Back to Today" button when viewing a different day than today (or return to notice)
  if (state.todayStatus.status === "active") {
    const isToday = clamped === state.todayStatus.dayIndex;
    els.todayBtn.hidden = isToday;
    els.todayBtn.textContent = "Back to Today";
  } else {
    els.todayBtn.hidden = false;
    els.todayBtn.textContent = "Campaign Notice";
  }

  // Render cards cleanly with layout class
  els.cardsContainer.className = `cards-container ${
    isDual ? "cards-container--dual" : "cards-container--single"
  }`;
  els.cardsContainer.innerHTML = "";

  entry.cards.forEach((card) => {
    els.cardsContainer.appendChild(createCardElement(card, entry));
  });

  // Update Prev / Next buttons
  const hasPrev = clamped > 0;
  const hasNext = clamped < CAMPAIGN_DAYS.length - 1;

  els.prevBtn.disabled = !hasPrev;
  els.nextBtn.disabled = !hasNext;

  els.prevBtnSub.textContent = hasPrev
    ? `${CAMPAIGN_DAYS[clamped - 1].shortDate} · Day ${CAMPAIGN_DAYS[clamped - 1].day}`
    : "Start";

  els.nextBtnSub.textContent = hasNext
    ? `${CAMPAIGN_DAYS[clamped + 1].shortDate} · Day ${CAMPAIGN_DAYS[clamped + 1].day}`
    : "End";

  els.navPosition.textContent = `${entry.day} / ${CAMPAIGN_DAYS.length}`;
}

/* ==========================================================================
   Navigation & Event Wiring
   ========================================================================== */
function goToPrevDay() {
  if (state.currentDayIndex === null) return;
  if (state.currentDayIndex > 0) {
    renderDay(state.currentDayIndex - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function goToNextDay() {
  if (state.currentDayIndex === null) return;
  if (state.currentDayIndex < CAMPAIGN_DAYS.length - 1) {
    renderDay(state.currentDayIndex + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function bindEvents() {
  els.prevBtn.addEventListener("click", goToPrevDay);
  els.nextBtn.addEventListener("click", goToNextDay);

  els.daySelect.addEventListener("change", (event) => {
    const val = event.target.value;
    if (val !== "") {
      renderDay(Number(val));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  els.browseCampaignBtn.addEventListener("click", () => {
    renderDay(0);
  });

  els.todayBtn.addEventListener("click", () => {
    if (state.todayStatus.status === "active") {
      renderDay(state.todayStatus.dayIndex);
    } else {
      renderHoldingScreen(state.todayStatus.status);
    }
  });

  // Keyboard navigation (Left / Right arrows when not inside a form control)
  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;

    if (event.key === "ArrowLeft") {
      goToPrevDay();
    } else if (event.key === "ArrowRight") {
      goToNextDay();
    }
  });
}

/* ==========================================================================
   Initialization
   ========================================================================== */
function init() {
  loadBackgroundImage();
  populateDaySelect();
  bindEvents();

  const today = getEffectiveToday();
  state.todayStatus = resolveCampaignStatus(today);

  // Optional direct-link override via `?day=1..21`
  const params = new URLSearchParams(window.location.search);
  const dayParam = Number(params.get("day"));
  if (Number.isInteger(dayParam) && dayParam >= 1 && dayParam <= CAMPAIGN_DAYS.length) {
    renderDay(dayParam - 1);
    return;
  }

  // Default behavior: automatically show today's card, or holding screen outside Jan 4–24
  if (state.todayStatus.status === "active") {
    renderDay(state.todayStatus.dayIndex);
  } else {
    renderHoldingScreen(state.todayStatus.status);
  }
}

init();

/* ==========================================================================
   UI Additions: Logo Filename Fallback, Welcome Modal & Share Button
   (Isolated from campaign data, date detection, and CONFIG values above)
   ========================================================================== */
(function initUiAdditions() {
  // 1. Header Logo Fallback (handles spaced local filename if underscore file is not yet renamed)
  const siteLogo = document.getElementById("site-logo");
  if (siteLogo) {
    const applyLogoFallback = () => {
      if (!siteLogo.dataset.fallbackTried) {
        siteLogo.dataset.fallbackTried = "true";
        siteLogo.src = "assets/Concord%20Logo%20Main%20Grey.png";
      }
    };
    if (siteLogo.complete && siteLogo.naturalWidth === 0) {
      applyLogoFallback();
    } else {
      siteLogo.addEventListener("error", applyLogoFallback, { once: true });
    }
  }

  // 2. First-Time Visitor Welcome Modal (localStorage key: "dop_welcomed")
  const WELCOME_STORAGE_KEY = "dop_welcomed";
  const modalOverlay = document.getElementById("welcome-modal-overlay");
  const modalCloseBtn = document.getElementById("welcome-modal-close");
  const modalCtaBtn = document.getElementById("welcome-modal-cta");
  const modalCardImg = document.getElementById("welcome-modal-card-img");
  const modalCardPlaceholder = document.getElementById("welcome-modal-card-placeholder");

  if (modalCardImg && modalCardPlaceholder) {
    const showModalPlaceholder = () => {
      modalCardImg.hidden = true;
      modalCardPlaceholder.hidden = false;
    };
    if (modalCardImg.complete && modalCardImg.naturalWidth === 0) {
      showModalPlaceholder();
    } else {
      modalCardImg.addEventListener("error", showModalPlaceholder, { once: true });
    }
  }

  function hasBeenWelcomed() {
    try {
      return window.localStorage.getItem(WELCOME_STORAGE_KEY) === "true";
    } catch (_err) {
      return false;
    }
  }

  function markWelcomed() {
    try {
      window.localStorage.setItem(WELCOME_STORAGE_KEY, "true");
    } catch (_err) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function openWelcomeModal() {
    if (!modalOverlay) return;
    modalOverlay.hidden = false;
    document.body.classList.add("modal-open");
    const modalCard = modalOverlay.querySelector(".modal-card");
    if (modalCard) {
      modalCard.scrollTop = 0;
      modalCard.focus({ preventScroll: true });
    }
  }

  function dismissWelcomeModal() {
    if (!modalOverlay || modalOverlay.hidden) return;
    modalOverlay.hidden = true;
    document.body.classList.remove("modal-open");
    markWelcomed();
  }

  if (modalOverlay) {
    const forceWelcome = new URLSearchParams(window.location.search).get("welcome") === "1";
    if (forceWelcome || !hasBeenWelcomed()) {
      openWelcomeModal();
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", dismissWelcomeModal);
    }

    if (modalCtaBtn) {
      modalCtaBtn.addEventListener("click", dismissWelcomeModal);
    }

    modalOverlay.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        dismissWelcomeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modalOverlay.hidden) {
        dismissWelcomeModal();
      }
    });
  }

  // 3. Share Button (Web Share API with Clipboard Fallback + 2s Toast)
  const shareBtn = document.getElementById("share-btn");
  const shareToast = document.getElementById("share-toast");
  let toastTimer = null;

  function showShareToast(message) {
    if (!shareToast) return;
    shareToast.textContent = message || "Link copied!";
    shareToast.classList.add("is-visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      shareToast.classList.remove("is-visible");
      toastTimer = null;
    }, 2000);
  }

  async function copyUrlToClipboard(url) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(url);
      return;
    }

    // Legacy fallback when Clipboard API is unavailable
    const tempInput = document.createElement("textarea");
    tempInput.value = url;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  async function handleShareClick() {
    const title = "21 Days of Prayer | Concord";
    const text = "Join Concord for 21 Days of Prayer (January 4–24, 2027).";
    const url = window.location.origin + window.location.pathname;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url });
        showShareToast("Link copied!");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") {
          return;
        }
        // Fall through to clipboard fallback if native share fails
      }
    }

    try {
      await copyUrlToClipboard(url);
      showShareToast("Link copied!");
    } catch (_err) {
      showShareToast("Link copied!");
    }
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", handleShareClick);
  }

  // Facebook Share Button (dynamically targets the active day's static OG page: day/X.html)
  const fbShareBtn = document.getElementById("fb-share-btn");
  if (fbShareBtn) {
    function syncFacebookShareUrl() {
      const baseHref = window.location.origin + window.location.pathname;
      const entry =
        state.currentDayIndex !== null ? CAMPAIGN_DAYS[state.currentDayIndex] : null;
      const targetUrl = entry
        ? new URL(`day/${entry.day}.html`, baseHref).href
        : baseHref;
      fbShareBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(targetUrl)}`;
    }

    syncFacebookShareUrl();

    if (els.dayNumberLabel && typeof MutationObserver === "function") {
      const dayObserver = new MutationObserver(syncFacebookShareUrl);
      dayObserver.observe(els.dayNumberLabel, {
        childList: true,
        characterData: true,
        subtree: true,
      });
    }

    fbShareBtn.addEventListener("click", syncFacebookShareUrl);
  }

  // Instagram Share Button (shares active day's actual card image via native file share on mobile, or downloads on desktop)
  const igShareBtn = document.getElementById("ig-share-btn");
  async function handleInstagramShareClick() {
    const entry =
      state.currentDayIndex !== null ? CAMPAIGN_DAYS[state.currentDayIndex] : null;
    if (!entry) return;

    const dailyCard = entry.cards.find((c) => c.kind === "daily") || entry.cards[0];
    const imageUrl = buildAssetUrl(dailyCard.filename);
    const downloadName = `21-days-of-prayer-day-${entry.day}.jpg`;
    const shareTitle = `Day ${entry.day}: ${dailyCard.title} | 21 Days of Prayer`;

    try {
      const response = await fetch(imageUrl);
      if (response.ok) {
        const blob = await response.blob();
        const file = new File([blob], downloadName, {
          type: blob.type || "image/jpeg",
        });

        if (
          typeof navigator.share === "function" &&
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({
            files: [file],
            title: shareTitle,
          });
          return;
        }

        // Desktop / fallback: save the active day's card image so user can upload to Instagram
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = downloadName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        showShareToast("Card saved! Upload to Instagram");
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") {
        return;
      }
    }

    // Direct anchor download fallback if fetch fails
    const fallbackLink = document.createElement("a");
    fallbackLink.href = imageUrl;
    fallbackLink.download = downloadName;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
    showShareToast("Card saved! Upload to Instagram");
  }

  if (igShareBtn) {
    igShareBtn.addEventListener("click", handleInstagramShareClick);
  }

  // 4. Mobile Touch Swipe Navigation (Left = Next day, Right = Previous day)
  const dayViewEl = document.getElementById("day-view");
  if (dayViewEl) {
    let touchStartX = 0;
    let touchStartY = 0;
    let trackingSwipe = false;

    dayViewEl.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 1) return;
        if (modalOverlay && !modalOverlay.hidden) return;
        const targetTag = event.target && event.target.tagName;
        if (targetTag === "SELECT" || targetTag === "OPTION") return;

        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        trackingSwipe = true;
      },
      { passive: true }
    );

    dayViewEl.addEventListener(
      "touchend",
      (event) => {
        if (!trackingSwipe || event.changedTouches.length !== 1) return;
        trackingSwipe = false;

        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;

        // Require intentional horizontal swipe (at least 55px and clearly more horizontal than vertical)
        if (Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0) {
            goToNextDay();
          } else {
            goToPrevDay();
          }
        }
      },
      { passive: true }
    );
  }

  // 5. Automatic Date Rollover Check (keeps open mobile/desktop tabs synced to today's date)
  function toDateKey(date) {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  }

  let lastKnownDateKey = toDateKey(getEffectiveToday());

  function syncIfDateRolledOver() {
    const nowDate = getEffectiveToday();
    const currentKey = toDateKey(nowDate);
    if (currentKey === lastKnownDateKey) return;

    lastKnownDateKey = currentKey;
    state.todayStatus = resolveCampaignStatus(nowDate);

    if (state.todayStatus.status === "active") {
      renderDay(state.todayStatus.dayIndex);
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      renderHoldingScreen(state.todayStatus.status);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      syncIfDateRolledOver();
    }
  });

  window.addEventListener("pageshow", () => {
    syncIfDateRolledOver();
  });

  // 6. Platform-Aware Maps Link for Church Address (Apple Maps on iOS, Google Maps elsewhere)
  const churchAddressLink = document.getElementById("church-address-link");
  if (churchAddressLink) {
    const isAppleMobile =
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (isAppleMobile) {
      churchAddressLink.href =
        "https://maps.apple.com/?q=Concord+Baptist+Church&address=640+Main+St+%231854,+Clermont,+GA+30527";
    }
  }
})();
