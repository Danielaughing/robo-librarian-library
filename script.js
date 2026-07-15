const WEIGHTS = {
  core: 40,
  lenses: 22,
  disciplines: 16,
  goals: 12,
  moods: 7,
  shelf: 3
};

const UNCERTAINTY_THRESHOLD = 3;
const STORAGE_KEY = "roboLibrarianLatestProfile";


const OFFLINE_BOOKS = [
  {
    "id": "B001",
    "title": "Do Androids Dream of Electric Sheep?",
    "author": "Philip K. Dick",
    "shelf": "Human-Machine Coexistence",
    "humanQuestion": "Can a machine become human, or only imitate humanity?",
    "robotComment": "This novel is ideal for discussing androids, empathy, human identity, and future ethics.",
    "image": "images/book-ai.svg",
    "link": "https://en.wikipedia.org/wiki/Do_Androids_Dream_of_Electric_Sheep%3F",
    "layers": {
      "core": [
        "artificial-intelligence",
        "robotics",
        "human-machine",
        "consciousness"
      ],
      "lenses": [
        "ethics",
        "identity",
        "meaning"
      ],
      "disciplines": [
        "literature",
        "digital-humanities"
      ],
      "goals": [
        "humanistic-reflection",
        "presentation-example"
      ],
      "moods": [
        "uncertain",
        "solitary"
      ]
    }
  },
  {
    "id": "B002",
    "title": "The Quest for Artificial Intelligence",
    "author": "Nils J. Nilsson",
    "shelf": "Artificial Intelligence and Futures",
    "humanQuestion": "How did artificial intelligence become a field of knowledge?",
    "robotComment": "A useful historical map for readers who want to understand AI as both technology and cultural idea.",
    "image": "images/book-ai.svg",
    "link": "https://en.wikipedia.org/wiki/Artificial_intelligence",
    "layers": {
      "core": [
        "artificial-intelligence",
        "automation",
        "robotics"
      ],
      "lenses": [
        "control",
        "meaning"
      ],
      "disciplines": [
        "mathematics",
        "mechanical-engineering"
      ],
      "goals": [
        "technical-overview",
        "science-foundation",
        "practical-inspiration"
      ],
      "moods": [
        "curious",
        "hopeful"
      ]
    }
  },
  {
    "id": "B003",
    "title": "Homo Deus",
    "author": "Yuval Noah Harari",
    "shelf": "Artificial Intelligence and Futures",
    "humanQuestion": "How might future technologies redefine human life?",
    "robotComment": "This book connects future technology with historical narratives about humans, data, and power.",
    "image": "images/book-future.svg",
    "link": "https://en.wikipedia.org/wiki/Homo_Deus:_A_Brief_History_of_Tomorrow",
    "layers": {
      "core": [
        "artificial-intelligence",
        "life",
        "society",
        "consciousness"
      ],
      "lenses": [
        "freedom",
        "control",
        "meaning"
      ],
      "disciplines": [
        "digital-humanities",
        "social-science",
        "biology"
      ],
      "goals": [
        "humanistic-reflection",
        "social-critique",
        "interdisciplinary-exploration"
      ],
      "moods": [
        "curious",
        "critical"
      ]
    }
  },
  {
    "id": "B004",
    "title": "Cybernetics",
    "author": "Norbert Wiener",
    "shelf": "Artificial Intelligence and Futures",
    "humanQuestion": "How can feedback systems explain machines, animals, and communication?",
    "robotComment": "An important bridge between automation, control systems, and the logic of recommendation.",
    "image": "images/book-future.svg",
    "link": "https://en.wikipedia.org/wiki/Cybernetics:_Or_Control_and_Communication_in_the_Animal_and_the_Machine",
    "layers": {
      "core": [
        "automation",
        "robotics",
        "society"
      ],
      "lenses": [
        "control",
        "ethics"
      ],
      "disciplines": [
        "mechanical-engineering",
        "mathematics"
      ],
      "goals": [
        "technical-overview",
        "science-foundation",
        "practical-inspiration"
      ],
      "moods": [
        "curious",
        "critical"
      ]
    }
  },
  {
    "id": "B005",
    "title": "What Is Life?",
    "author": "Erwin Schrodinger",
    "shelf": "Life and Consciousness",
    "humanQuestion": "Can life be understood through physics and information?",
    "robotComment": "This text turns scientific explanation into a deeper question about the meaning of life.",
    "image": "images/book-bio.svg",
    "link": "https://en.wikipedia.org/wiki/What_Is_Life%3F",
    "layers": {
      "core": [
        "life",
        "biology",
        "consciousness"
      ],
      "lenses": [
        "meaning",
        "identity"
      ],
      "disciplines": [
        "biology",
        "mathematics"
      ],
      "goals": [
        "science-foundation",
        "humanistic-reflection",
        "practical-inspiration"
      ],
      "moods": [
        "curious",
        "hopeful"
      ]
    }
  },
  {
    "id": "B006",
    "title": "The Selfish Gene",
    "author": "Richard Dawkins",
    "shelf": "Life and Consciousness",
    "humanQuestion": "How does evolution shape behavior and social life?",
    "robotComment": "A strong option for connecting biological theory with broader explanations of human behavior.",
    "image": "images/book-bio.svg",
    "link": "https://en.wikipedia.org/wiki/The_Selfish_Gene",
    "layers": {
      "core": [
        "life",
        "biology",
        "evolution",
        "society"
      ],
      "lenses": [
        "identity",
        "control"
      ],
      "disciplines": [
        "biology",
        "social-science"
      ],
      "goals": [
        "science-foundation",
        "presentation-example"
      ],
      "moods": [
        "curious",
        "critical"
      ]
    }
  },
  {
    "id": "B007",
    "title": "Consciousness Explained",
    "author": "Daniel C. Dennett",
    "shelf": "Life and Consciousness",
    "humanQuestion": "Is consciousness mysterious experience or explainable information processing?",
    "robotComment": "This book helps move the consciousness question between philosophy, cognitive science, and computation.",
    "image": "images/book-consciousness.svg",
    "link": "https://en.wikipedia.org/wiki/Consciousness_Explained",
    "layers": {
      "core": [
        "consciousness",
        "life",
        "artificial-intelligence"
      ],
      "lenses": [
        "identity",
        "meaning"
      ],
      "disciplines": [
        "biology",
        "digital-humanities"
      ],
      "goals": [
        "science-foundation",
        "humanistic-reflection",
        "interdisciplinary-exploration"
      ],
      "moods": [
        "curious",
        "uncertain"
      ]
    }
  },
  {
    "id": "B008",
    "title": "Sapiens",
    "author": "Yuval Noah Harari",
    "shelf": "Human Questions",
    "humanQuestion": "How did humans become a storytelling species?",
    "robotComment": "A broad bridge from biological evolution to civilization, language, and shared imagination.",
    "image": "images/book-human.svg",
    "link": "https://en.wikipedia.org/wiki/Sapiens:_A_Brief_History_of_Humankind",
    "layers": {
      "core": [
        "life",
        "evolution",
        "society"
      ],
      "lenses": [
        "memory",
        "meaning",
        "identity"
      ],
      "disciplines": [
        "social-science",
        "biology",
        "digital-humanities"
      ],
      "goals": [
        "humanistic-reflection",
        "presentation-example"
      ],
      "moods": [
        "curious",
        "critical"
      ]
    }
  },
  {
    "id": "B009",
    "title": "Beast and Man",
    "author": "Mary Midgley",
    "shelf": "Human-Machine Coexistence",
    "humanQuestion": "What remains distinctive about being human?",
    "robotComment": "This book turns the technical question of machine similarity into a question about human nature.",
    "image": "images/book-consciousness.svg",
    "link": "https://en.wikipedia.org/wiki/Human_nature",
    "layers": {
      "core": [
        "human-machine",
        "life",
        "consciousness"
      ],
      "lenses": [
        "identity",
        "ethics",
        "meaning"
      ],
      "disciplines": [
        "biology",
        "literature"
      ],
      "goals": [
        "humanistic-reflection",
        "science-foundation",
        "interdisciplinary-exploration"
      ],
      "moods": [
        "curious",
        "uncertain"
      ]
    }
  },
  {
    "id": "B010",
    "title": "The Robot's Rebellion",
    "author": "Keith E. Stanovich",
    "shelf": "Human-Machine Coexistence",
    "humanQuestion": "Can humans resist genetic, cognitive, and algorithmic control?",
    "robotComment": "It uses the robot metaphor to discuss rationality, freedom, and the architecture of the mind.",
    "image": "images/book-ai.svg",
    "link": "https://en.wikipedia.org/wiki/The_Robot%27s_Rebellion",
    "layers": {
      "core": [
        "robotics",
        "consciousness",
        "human-machine"
      ],
      "lenses": [
        "freedom",
        "control",
        "identity"
      ],
      "disciplines": [
        "mathematics",
        "biology"
      ],
      "goals": [
        "technical-overview",
        "humanistic-reflection",
        "practical-inspiration"
      ],
      "moods": [
        "critical",
        "hopeful"
      ]
    }
  },
  {
    "id": "B011",
    "title": "The Stranger",
    "author": "Albert Camus",
    "shelf": "Human Questions",
    "humanQuestion": "How does a person face the self in an absurd world?",
    "robotComment": "A concise literary route into loneliness, alienation, and existential meaning.",
    "image": "images/book-human.svg",
    "link": "https://en.wikipedia.org/wiki/The_Stranger_(Camus_novel)",
    "layers": {
      "core": [
        "loneliness",
        "society",
        "consciousness"
      ],
      "lenses": [
        "freedom",
        "meaning",
        "identity"
      ],
      "disciplines": [
        "literature",
        "digital-humanities"
      ],
      "goals": [
        "humanistic-reflection",
        "presentation-example",
        "interdisciplinary-exploration"
      ],
      "moods": [
        "solitary",
        "uncertain"
      ]
    }
  },
  {
    "id": "B012",
    "title": "One Hundred Years of Solitude",
    "author": "Gabriel Garcia Marquez",
    "shelf": "Human Questions",
    "humanQuestion": "How can family memory become a historical metaphor?",
    "robotComment": "Useful for reading memory, community, repetition, and loneliness as cultural data.",
    "image": "images/book-human.svg",
    "link": "https://en.wikipedia.org/wiki/One_Hundred_Years_of_Solitude",
    "layers": {
      "core": [
        "loneliness",
        "society",
        "life"
      ],
      "lenses": [
        "memory",
        "meaning",
        "identity"
      ],
      "disciplines": [
        "literature",
        "social-science"
      ],
      "goals": [
        "humanistic-reflection",
        "presentation-example"
      ],
      "moods": [
        "solitary",
        "curious"
      ]
    }
  },
  {
    "id": "B013",
    "title": "From the Soil",
    "author": "Fei Xiaotong",
    "shelf": "Human Questions",
    "humanQuestion": "How do social relations shape everyday life?",
    "robotComment": "This book grounds humanistic questions in real social structures and relational patterns.",
    "image": "images/book-human.svg",
    "link": "https://en.wikipedia.org/wiki/Fei_Xiaotong",
    "layers": {
      "core": [
        "society",
        "life",
        "loneliness"
      ],
      "lenses": [
        "identity",
        "memory",
        "control"
      ],
      "disciplines": [
        "social-science",
        "digital-humanities"
      ],
      "goals": [
        "social-critique",
        "presentation-example"
      ],
      "moods": [
        "critical",
        "curious"
      ]
    }
  },
  {
    "id": "B014",
    "title": "Nineteen Eighty-Four",
    "author": "George Orwell",
    "shelf": "Artificial Intelligence and Futures",
    "humanQuestion": "How do technology, language, and power transform freedom?",
    "robotComment": "A strong path for discussing surveillance, information systems, and political imagination.",
    "image": "images/book-future.svg",
    "link": "https://en.wikipedia.org/wiki/Nineteen_Eighty-Four",
    "layers": {
      "core": [
        "society",
        "automation",
        "artificial-intelligence"
      ],
      "lenses": [
        "control",
        "freedom",
        "ethics"
      ],
      "disciplines": [
        "literature",
        "social-science"
      ],
      "goals": [
        "social-critique",
        "humanistic-reflection"
      ],
      "moods": [
        "critical",
        "uncertain"
      ]
    }
  }
];


const selectorGroups = [
  {
    id: "core",
    stateKey: "coreConcepts",
    title: "Core Concept",
    container: "coreOptions",
    weight: WEIGHTS.core,
    options: [
      ["artificial-intelligence", "Artificial Intelligence", "Machines that learn, classify, and decide."],
      ["robotics", "Robotics", "Bodies, sensors, automation, and embodied machines."],
      ["automation", "Automation", "Systems that replace, reshape, or redistribute work."],
      ["life", "Life", "Biological organization, survival, and meaning."],
      ["evolution", "Evolution", "Adaptation, inheritance, and change over time."],
      ["consciousness", "Consciousness", "Mind, experience, cognition, and self-awareness."],
      ["human-machine", "Human-Machine Relations", "The boundary between tool, partner, and mirror."],
      ["society", "Society", "Institutions, power, communities, and shared life."],
      ["loneliness", "Loneliness", "Isolation, memory, selfhood, and companionship."]
    ]
  },
  {
    id: "lenses",
    stateKey: "questionLenses",
    title: "Question Lens",
    container: "lensOptions",
    weight: WEIGHTS.lenses,
    options: [
      ["ethics", "Ethics", "Responsibility, harm, care, and moral choice."],
      ["identity", "Identity", "Who humans become when technology changes them."],
      ["freedom", "Freedom", "Agency, possibility, and invisible constraint."],
      ["control", "Control", "Feedback, governance, surveillance, and power."],
      ["memory", "Memory", "Archives, forgetting, repetition, and inheritance."],
      ["meaning", "Meaning", "Why a question matters beyond its answer."]
    ]
  },
  {
    id: "disciplines",
    stateKey: "disciplines",
    title: "Disciplinary Origin",
    container: "disciplineOptions",
    weight: WEIGHTS.disciplines,
    options: [
      ["mechanical-engineering", "Mechanical Engineering", "Machines, structures, automation."],
      ["mathematics", "Mathematics", "Patterns, abstraction, uncertainty."],
      ["biology", "Biology", "Life, adaptation, cognition."],
      ["literature", "Literature", "Narrative, identity, imagination."],
      ["digital-humanities", "Digital Humanities", "Culture, data, computation."],
      ["social-science", "Social Science", "Institutions, behavior, collective life."]
    ]
  },
  {
    id: "goals",
    stateKey: "readingGoals",
    title: "Reading Mission",
    container: "goalOptions",
    weight: WEIGHTS.goals,
    options: [
      ["technical-overview", "Technical Overview", "Explain mechanisms, systems, and foundations."],
      ["humanistic-reflection", "Humanistic Reflection", "Ask what technology reveals about being human."],
      ["science-foundation", "Science Foundation", "Build conceptual grounding in scientific ideas."],
      ["social-critique", "Social Critique", "Reveal power, institutions, and consequences."],
      ["presentation-example", "Presentation Example", "Support a clear classroom explanation."],
      ["interdisciplinary-exploration", "Interdisciplinary Exploration", "Connect fields that usually stay apart."],
      ["practical-inspiration", "Practical Inspiration", "Look for ideas that can guide a project."]
    ]
  },
  {
    id: "moods",
    stateKey: "moodSignals",
    title: "Mood Signal",
    container: "moodOptions",
    weight: WEIGHTS.moods,
    options: [
      ["curious", "Curious", "Allow more unexpected connections."],
      ["uncertain", "Uncertain", "Treat not-knowing as the beginning of a better question."],
      ["hopeful", "Hopeful", "Search for possibilities, not only warnings."],
      ["critical", "Critical", "Question dominant systems and assumptions."],
      ["solitary", "Solitary", "Find books that can accompany a difficult question."]
    ]
  }
];

const xmlLayerMap = {
  core: "coreTags tag",
  lenses: "questionLenses lens",
  disciplines: "disciplines discipline",
  goals: "readingGoals goal",
  moods: "moods mood"
};

const questionTemplates = {
  ethics: "What ethical responsibilities emerge when humans think about {concept}?",
  identity: "How might {concept} transform the way humans understand identity?",
  freedom: "Does {concept} expand human freedom, or quietly limit it?",
  control: "Who controls {concept}, and who is controlled by it?",
  memory: "How does {concept} change what humans remember and forget?",
  meaning: "What does {concept} reveal about the meaning of human existence?"
};

const robotResponses = {
  core: {
    "artificial-intelligence": "AI has entered your question. But technology alone does not determine what the question means.",
    robotics: "Your question has taken a body. Machines are no longer only abstract systems.",
    automation: "Automation detected. I will watch for labor, control, and social consequence.",
    life: "Your question begins with life, where information becomes fragile and embodied.",
    evolution: "Evolution detected. This question may require time, adaptation, and inheritance.",
    consciousness: "Your question begins with consciousness. The archive has become less certain.",
    "human-machine": "The boundary between human and machine is now part of the question.",
    society: "Society detected. No question remains purely individual for long.",
    loneliness: "Loneliness detected. Some questions ask for companionship before answers."
  },
  lenses: {
    ethics: "Ethical lens engaged. I will search for responsibility, not only possibility.",
    identity: "Identity lens engaged. The question now asks what kind of human is being made.",
    freedom: "Freedom lens engaged. I will compare liberation with hidden constraint.",
    control: "Control lens engaged. The archive will look for feedback, power, and surveillance.",
    memory: "Memory lens engaged. The question now touches what is preserved and what is lost.",
    meaning: "Meaning lens engaged. This is no longer only a technical search."
  },
  disciplines: {
    "mechanical-engineering": "Two people may ask the same question, but machines teach one of them to look for structure.",
    mathematics: "Your discipline detects pattern, uncertainty, and proof.",
    biology: "Your discipline asks whether thought can be separated from living bodies.",
    literature: "Your discipline treats every system as a story someone is living inside.",
    "digital-humanities": "Your discipline translates culture into data without forgetting interpretation.",
    "social-science": "Your discipline asks who benefits when a system becomes normal."
  },
  goals: {
    "technical-overview": "I will prioritize books that explain mechanisms, systems, and technical foundations.",
    "humanistic-reflection": "I will search for books that examine what technology reveals about being human.",
    "science-foundation": "I will search for conceptual foundations before moving toward interpretation.",
    "social-critique": "I will prioritize books that reveal power, institutions, and social consequences.",
    "presentation-example": "I will favor books that can become clear examples in a classroom presentation.",
    "interdisciplinary-exploration": "I will allow bridges between fields to matter more than disciplinary purity.",
    "practical-inspiration": "I will look for ideas that can become design choices or project directions."
  },
  moods: {
    curious: "Curiosity detected. I will allow more unexpected connections.",
    uncertain: "Uncertainty is not a failure of knowledge. It may be the beginning of a better question.",
    hopeful: "Hope detected. I will search for possibilities, not only warnings.",
    critical: "Critical mode activated. I will prioritize books that question dominant systems and assumptions.",
    solitary: "Some books do not answer loneliness. They accompany it."
  }
};

const archiveQuestions = [
  {
    text: "Can a machine remember something it never experienced?",
    profile: {
      coreConcepts: ["artificial-intelligence", "robotics"],
      questionLenses: ["memory", "identity"],
      disciplines: ["digital-humanities"],
      readingGoals: ["humanistic-reflection"],
      moodSignals: ["uncertain"]
    }
  },
  {
    text: "Does automation free humans from work, or redefine what work means?",
    profile: {
      coreConcepts: ["automation", "society"],
      questionLenses: ["freedom", "control"],
      disciplines: ["mechanical-engineering", "social-science"],
      readingGoals: ["social-critique"],
      moodSignals: ["critical"]
    }
  },
  {
    text: "If consciousness can be simulated, does simulation become life?",
    profile: {
      coreConcepts: ["consciousness", "life", "artificial-intelligence"],
      questionLenses: ["meaning", "identity"],
      disciplines: ["biology", "mathematics"],
      readingGoals: ["science-foundation", "humanistic-reflection"],
      moodSignals: ["curious", "uncertain"]
    }
  },
  {
    text: "Why do humans feel lonely in increasingly connected societies?",
    profile: {
      coreConcepts: ["loneliness", "society"],
      questionLenses: ["meaning", "memory"],
      disciplines: ["literature", "social-science"],
      readingGoals: ["humanistic-reflection"],
      moodSignals: ["solitary"]
    }
  },
  {
    text: "Who is responsible when an algorithm makes a moral decision?",
    profile: {
      coreConcepts: ["artificial-intelligence", "society"],
      questionLenses: ["ethics", "control"],
      disciplines: ["digital-humanities", "mathematics"],
      readingGoals: ["social-critique"],
      moodSignals: ["critical"]
    }
  },
  {
    text: "Can technology preserve memory without changing it?",
    profile: {
      coreConcepts: ["human-machine", "society"],
      questionLenses: ["memory", "meaning"],
      disciplines: ["digital-humanities", "literature"],
      readingGoals: ["interdisciplinary-exploration"],
      moodSignals: ["hopeful", "uncertain"]
    }
  }
];

const userProfile = {
  coreConcepts: [],
  questionLenses: [],
  disciplines: [],
  readingGoals: [],
  moodSignals: [],
  generatedQuestion: "",
  currentStage: 0,
  latestScores: []
};

let allBooks = [];
let previousQuestionProfile = null;
let teamModalTrigger = null;

document.addEventListener("DOMContentLoaded", async () => {
  initializeExperience();
  await loadBooksFromXML();
  restorePreviousProfileNotice();
});

function initializeExperience() {
  renderOptions();
  renderProgressRail();
  renderArchiveWall();
  bindGlobalActions();
  updateQuestionProfile();
  showStage(0);
}

function bindGlobalActions() {
  document.body.addEventListener("click", (event) => {
    const actionTarget = event.target.closest("[data-action]");
    if (!actionTarget) return;

    const action = actionTarget.dataset.action;
    if (action === "next") showStage(userProfile.currentStage + 1);
    if (action === "prev") showStage(userProfile.currentStage - 1);
    if (action === "go-stage") navigateToStage(Number(actionTarget.dataset.stage));
    if (action === "reset") resetExperience();
    if (action === "analyze") enterObservatory();
    if (action === "reveal-results") revealRecommendations();
    if (action === "passport") enterQuestionArchive();
    if (action === "restore-profile") restoreProfileFromStorage();
    if (action === "clear-profile") ignorePreviousProfile();
    if (action === "restore-previous-question") restorePreviousQuestion();
    if (action === "toggle-profile") toggleProfilePanel();
    if (action === "open-team") openTeamModal(actionTarget);
    if (action === "close-team") closeTeamModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !document.getElementById("teamModal").classList.contains("hidden")) {
      closeTeamModal();
    }
  });
}

function openTeamModal(trigger) {
  const modal = document.getElementById("teamModal");
  teamModalTrigger = trigger;
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  trigger.setAttribute("aria-expanded", "true");
  document.body.classList.add("modal-open");
  modal.querySelector(".team-modal-close").focus();
}

function closeTeamModal() {
  const modal = document.getElementById("teamModal");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
  teamModalTrigger?.setAttribute("aria-expanded", "false");
  document.body.classList.remove("modal-open");
  teamModalTrigger?.focus();
}

function navigateToStage(stage) {
  if (stage === 7) {
    revealRecommendations();
    return;
  }
  if (stage === 6 && getSelectedValues().length > 0) {
    calculateRecommendations();
    renderObservatory();
  }
  showStage(stage);
}

function toggleProfilePanel() {
  const panel = document.querySelector(".profile-panel");
  const toggle = document.querySelector(".profile-toggle");
  const collapsed = panel.classList.toggle("collapsed");
  toggle.setAttribute("aria-expanded", String(!collapsed));
  toggle.querySelector("small").textContent = collapsed ? "Open" : "Hide";
}

function renderOptions() {
  selectorGroups.forEach((group) => {
    const container = document.getElementById(group.container);
    if (!container) return;

    container.innerHTML = group.options.map(([value, label, description]) => `
      <button class="option-button" type="button" data-layer="${group.id}" data-value="${value}" aria-pressed="false">
        <span>${label}</span>
        <small>${description}</small>
      </button>
    `).join("");

    container.addEventListener("click", (event) => {
      const button = event.target.closest(".option-button");
      if (!button) return;
      toggleSelection(group, button.dataset.value);
    });
  });
}

function renderProgressRail() {
  const stages = ["Concept", "Lens", "Discipline", "Goal", "Mood", "Analysis", "Books"];
  document.getElementById("progressRail").innerHTML = stages.map((label, index) => `
    <button type="button" data-action="go-stage" data-stage="${Math.min(index + 1, 7)}">
      <span>${String(index + 1).padStart(2, "0")}</span>${label}
    </button>
  `).join("");
}

function renderArchiveWall() {
  const wall = document.getElementById("archiveQuestions");
  wall.innerHTML = archiveQuestions.map((item, index) => `
    <button type="button" class="archive-question" data-archive-index="${index}">
      ${item.text}
    </button>
  `).join("");

  wall.addEventListener("click", (event) => {
    const button = event.target.closest("[data-archive-index]");
    if (!button) return;
    loadPresetQuestion(archiveQuestions[Number(button.dataset.archiveIndex)]);
  });
}

async function loadBooksFromXML() {
  try {
    const isOfflineFile = window.location.protocol === "file:" || new URLSearchParams(window.location.search).has("offline-test");

    if (isOfflineFile) {
      allBooks = OFFLINE_BOOKS;
    } else {
      try {
        const response = await fetch("books.xml");
        if (!response.ok) throw new Error("The archive returned an invalid response.");
        const xmlText = await response.text();
        allBooks = parseBooksFromXML(xmlText);
      } catch (networkError) {
        allBooks = OFFLINE_BOOKS;
      }
    }

    if (allBooks.length === 0) throw new Error("No book archive is available.");
    const mode = isOfflineFile ? "Offline archive" : "XML archive";
    setRobotDialogue(`${mode} connected. ${allBooks.length} books are ready to reconstruct a question.`);
  } catch (error) {
    setRobotDialogue("ARCHIVE CONNECTION FAILED. The Robo-Librarian could not access the book archive. Please open the project through a local development server and try again.");
    console.error(error);
  }
}

function parseBookNode(node) {
  const layers = {};
  Object.entries(xmlLayerMap).forEach(([layer, selector]) => {
    layers[layer] = Array.from(node.querySelectorAll(selector)).map((item) => item.textContent.trim()).filter(Boolean);
  });

  return {
    id: node.getAttribute("id") || "UNKNOWN",
    title: getText(node, "title") || "Untitled Book",
    author: getText(node, "author") || "Unknown Author",
    shelf: getText(node, "shelf") || "Unclassified Shelf",
    humanQuestion: getText(node, "humanQuestion"),
    robotComment: getText(node, "robotComment") || "No robot interpretation is available for this book.",
    image: getText(node, "image") || "images/book-human.svg",
    link: getText(node, "link") || "#",
    layers
  };
}

function getText(node, selector) {
  const target = node.querySelector(selector);
  return target ? target.textContent.trim() : "";
}

function toggleSelection(group, value) {
  const selected = userProfile[group.stateKey];
  const exists = selected.includes(value);
  userProfile[group.stateKey] = exists ? selected.filter((item) => item !== value) : [...selected, value];
  userProfile.latestScores = [];

  const response = robotResponses[group.id]?.[value];
  if (response && !exists) setRobotDialogue(response);
  updateGeneratedQuestion();
  updateQuestionProfile();
  syncOptionButtons();
  saveProfileToLocalStorage();
}

function updateGeneratedQuestion() {
  const concept = userProfile.coreConcepts[0];
  const lens = userProfile.questionLenses[0];
  const conceptLabel = getOptionLabel("core", concept)?.toLowerCase();
  const template = questionTemplates[lens];

  if (conceptLabel && template) {
    userProfile.generatedQuestion = template.replace("{concept}", conceptLabel);
  } else if (conceptLabel) {
    userProfile.generatedQuestion = `What does ${conceptLabel} ask humans to understand?`;
  } else {
    userProfile.generatedQuestion = "";
  }

  const questionText = userProfile.generatedQuestion || "Select a concept and a lens to generate your question.";
  document.querySelectorAll("#generatedQuestion, #persistentQuestion").forEach((target) => {
    target.textContent = questionText;
  });
}

function updateQuestionProfile() {
  const profileList = document.getElementById("profileList");
  profileList.innerHTML = selectorGroups.map((group) => {
    const values = userProfile[group.stateKey];
    const label = values.length ? values.map((value) => getOptionLabel(group.id, value)).join(", ") : "Awaiting signal";
    return `<div class="${values.length ? "filled" : ""}"><dt>${group.title}</dt><dd>${label}</dd></div>`;
  }).join("");

  document.getElementById("profileId").textContent = `07-${String(getSelectedValues().length * 31 + userProfile.currentStage * 7).padStart(3, "0")}`;
  updateGeneratedQuestion();
  syncOptionButtons();
  updateProgressRail();
}

function syncOptionButtons() {
  document.querySelectorAll(".option-button").forEach((button) => {
    const group = selectorGroups.find((item) => item.id === button.dataset.layer);
    const active = group ? userProfile[group.stateKey].includes(button.dataset.value) : false;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updateProgressRail() {
  document.querySelectorAll(".progress-rail button").forEach((button) => {
    const stage = Number(button.dataset.stage);
    button.classList.toggle("active", stage === userProfile.currentStage);
    button.classList.toggle("complete", stage < userProfile.currentStage);
  });
}

function showStage(stage) {
  const safeStage = Math.max(0, Math.min(8, stage));
  userProfile.currentStage = safeStage;
  document.querySelectorAll(".stage").forEach((section) => {
    section.classList.toggle("active", Number(section.dataset.stage) === safeStage);
  });
  updateQuestionProfile();
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

function enterObservatory() {
  if (getSelectedValues().length === 0) {
    setRobotDialogue("No variables selected. I cannot reconstruct an empty question.");
    showStage(1);
    return;
  }
  calculateRecommendations();
  renderObservatory();
  showStage(6);
}

function calculateRecommendations() {
  userProfile.latestScores = allBooks
    .map((book) => calculateBookScore(book))
    .filter((book) => book.score > 0)
    .sort((a, b) => b.score - a.score);
  return userProfile.latestScores;
}

function calculateBookScore(book) {
  let total = 0;
  const breakdown = [];

  selectorGroups.forEach((group) => {
    const selected = userProfile[group.stateKey];
    const bookValues = book.layers[group.id] || [];
    const matched = selected.filter((item) => bookValues.includes(item));
    const ratio = selected.length ? matched.length / selected.length : 0;
    const contribution = ratio * group.weight;
    total += contribution;
    breakdown.push({
      id: group.id,
      label: group.title,
      max: group.weight,
      selected,
      matched,
      contribution: round(contribution),
      ratio: round(ratio * 100),
      explanation: buildLayerExplanation(group, matched, book)
    });
  });

  const shelf = calculateShelfAffinity(book);
  total += shelf.contribution;
  breakdown.push(shelf);

  return {
    ...book,
    score: Math.min(100, Math.round(total)),
    exactScore: round(total),
    breakdown
  };
}

function calculateShelfAffinity(book) {
  const selected = getSelectedValues();
  const shelfText = book.shelf.toLowerCase();
  const matched = selected.filter((value) => shelfText.includes(value.split("-")[0]));
  const contribution = matched.length ? WEIGHTS.shelf : 0;
  return {
    id: "shelf",
    label: "Shelf Affinity",
    max: WEIGHTS.shelf,
    selected,
    matched,
    contribution,
    ratio: contribution ? 100 : 0,
    explanation: contribution
      ? "The book belongs to a shelf that echoes part of the selected profile."
      : "The shelf does not directly echo the selected profile, but the book may still match other layers."
  };
}

function buildLayerExplanation(group, matched, book) {
  if (matched.length === 0) return `This book does not directly match the selected ${group.title.toLowerCase()} layer.`;
  if (group.id === "moods") return `This book resonates emotionally because it carries ${matched.join(", ")} as a reading signal.`;
  if (group.id === "disciplines") return `This book connects to your disciplinary path through ${matched.join(", ")}.`;
  return `This book matches ${matched.join(", ")} in the ${group.title.toLowerCase()} layer.`;
}

function renderObservatory() {
  const profile = document.getElementById("stabilizedProfile");
  profile.innerHTML = `
    <p><strong>Question:</strong> ${userProfile.generatedQuestion || "A question still forming in the archive."}</p>
    ${selectorGroups.map((group) => `
      <p><strong>${group.title}:</strong> ${formatValues(group.id, userProfile[group.stateKey])}</p>
    `).join("")}
  `;

  const topBook = userProfile.latestScores[0];
  document.getElementById("weightBars").innerHTML = selectorGroups.map((group) => {
    const detail = topBook?.breakdown.find((item) => item.id === group.id);
    const contribution = detail?.contribution || 0;
    const width = group.weight ? (contribution / group.weight) * 100 : 0;
    return `
      <div class="weight-row">
        <div><strong>${group.title}</strong><span>${contribution} / ${group.weight}</span></div>
        <i style="--fill:${width}%"></i>
      </div>
    `;
  }).join("") + `
    <div class="weight-row">
      <div><strong>Shelf Affinity</strong><span>${topBook?.breakdown.find((item) => item.id === "shelf")?.contribution || 0} / ${WEIGHTS.shelf}</span></div>
      <i style="--fill:${topBook?.breakdown.find((item) => item.id === "shelf")?.contribution ? 100 : 0}%"></i>
    </div>
  `;

  const messages = [
    "Scanning conceptual tags...",
    "Comparing disciplinary pathways...",
    "Measuring emotional resonance...",
    "Calculating shelf affinity...",
    "Ranking interpretive pathways...",
    "QUESTION PROFILE STABILIZED"
  ];
  document.getElementById("systemMessages").innerHTML = messages.map((message) => `<p>${message}</p>`).join("");
  setRobotDialogue("I have found several books that resemble the structure of your question.");
}

function revealRecommendations() {
  if (allBooks.length === 0) {
    document.getElementById("results").innerHTML = `<p class="empty-state">The book archive did not initialize. Keep <strong>script.js</strong> beside <strong>index.html</strong>, then reopen the website.</p>`;
    setRobotDialogue("BOOK ARCHIVE NOT CONNECTED. The main script may be incomplete or blocked.");
    showStage(7);
    return;
  }
  if (getSelectedValues().length === 0) {
    document.getElementById("results").innerHTML = `<p class="empty-state">No question profile exists yet. Begin in the Question Chamber and select at least one concept.</p>`;
    setRobotDialogue("No question profile detected. I need at least one human signal before matching books.");
    showStage(7);
    return;
  }
  if (userProfile.latestScores.length === 0) calculateRecommendations();
  renderRecommendationResults();
  showStage(7);
}

function renderRecommendationResults() {
  const books = userProfile.latestScores;
  const results = document.getElementById("results");
  const uncertainty = detectAlgorithmicUncertainty(books);
  renderUncertaintyNotice(uncertainty);

  if (books.length === 0) {
    results.innerHTML = `<p class="empty-state">No matching books yet. Return to the question chamber and add more signals.</p>`;
    return;
  }

  const primaryBooks = uncertainty ? books.slice(0, 2) : books.slice(0, 1);
  const alternatives = books.filter((book) => !primaryBooks.includes(book)).slice(0, 3);
  const serendipity = selectSerendipityBook(books, [...primaryBooks, ...alternatives]);

  results.innerHTML = `
    <section class="result-section primary-response">
      <p class="eyebrow">${uncertainty ? "Primary Responses" : "Primary Response"}</p>
      <h3>${uncertainty ? "Two books respond with similar force" : "The book most directly responding to your question"}</h3>
      <div class="book-results emphasized">${primaryBooks.map((book) => renderBookCard(book, "primary")).join("")}</div>
    </section>
    <section class="result-section">
      <p class="eyebrow">Alternative Pathways</p>
      <h3>Other ways your question could be understood</h3>
      <div class="book-results">${alternatives.map((book) => renderBookCard(book, "alternative")).join("")}</div>
    </section>
    ${serendipity ? `
      <section class="result-section serendipity-section">
        <p class="eyebrow">Serendipity Recommendation</p>
        <h3>An unexpected shelf encounter</h3>
        <p>${serendipity.serendipityReason}</p>
        <div class="book-results">${renderBookCard(serendipity, "serendipity")}</div>
      </section>
    ` : ""}
  `;
}

function renderBookCard(book, type) {
  return `
    <article class="book-card ${type}">
      <img src="${book.image}" alt="${book.title} cover">
      <div class="book-card-main">
        <p class="book-meta">SHELF ${book.id.replace(/\D/g, "").padStart(2, "0")} · ${book.shelf}</p>
        <h4>${book.title}</h4>
        <p class="book-author">${book.author}</p>
        <div class="tag-row">${(book.layers.core || []).map((tag) => `<span>${tag}</span>`).join("")}</div>
        <p class="robot-comment"><strong>Robo-Librarian's Reading:</strong> ${book.robotComment}</p>
        <p class="match">${book.score}% Question Resonance</p>
        <details>
          <summary>Weighted breakdown</summary>
          ${book.breakdown.map((detail) => `
            <p><strong>${detail.label}</strong>: ${detail.contribution} / ${detail.max}. ${detail.explanation}</p>
          `).join("")}
        </details>
        <a href="${book.link}" target="_blank" rel="noopener noreferrer">Open external reference</a>
      </div>
    </article>
  `;
}

function detectAlgorithmicUncertainty(books) {
  if (books.length < 2) return false;
  return Math.abs(books[0].score - books[1].score) <= UNCERTAINTY_THRESHOLD;
}

function renderUncertaintyNotice(isUncertain) {
  const notice = document.getElementById("uncertaintyNotice");
  notice.classList.toggle("hidden", !isUncertain);
  notice.innerHTML = isUncertain ? `
    <strong>Algorithmic Uncertainty Detected</strong>
    <p>Two books respond to your question in different ways. A single ranking may oversimplify your reading need.</p>
  ` : "";
}

function selectSerendipityBook(scoredBooks, excludedBooks) {
  const excluded = new Set(excludedBooks.map((book) => book.id));
  const candidates = scoredBooks.filter((book) => !excluded.has(book.id));
  if (candidates.length === 0) return null;

  const selectedDisciplines = userProfile.disciplines;
  const selectedMoods = userProfile.moodSignals;
  const selectedLenses = userProfile.questionLenses;

  const ranked = candidates
    .map((book) => {
      const disciplineOverlap = selectedDisciplines.filter((item) => book.layers.disciplines.includes(item)).length;
      const moodOverlap = selectedMoods.filter((item) => book.layers.moods.includes(item)).length;
      const lensOverlap = selectedLenses.filter((item) => book.layers.lenses.includes(item)).length;
      const unexpectedBonus = disciplineOverlap === 0 ? 8 : 0;
      return {
        ...book,
        serendipityScore: moodOverlap * 7 + lensOverlap * 6 + unexpectedBonus + book.score * 0.2
      };
    })
    .sort((a, b) => b.serendipityScore - a.serendipityScore);

  return {
    ...ranked[0],
    serendipityReason: "This book is not simply the highest-ranked answer. It creates an unexpected connection through mood, lens, or a different disciplinary pathway."
  };
}

function enterQuestionArchive() {
  renderQuestionPassport();
  saveProfileToLocalStorage();
  showStage(8);
}

function renderQuestionPassport() {
  const card = document.getElementById("passportCard");
  const path = buildRecommendedPath();
  card.innerHTML = `
    <p class="eyebrow">Question Passport</p>
    <h3>The Archive of Unanswered Questions</h3>
    <p><strong>Visitor No.</strong> ${document.getElementById("profileId").textContent}</p>
    <p><strong>Question</strong><br>${userProfile.generatedQuestion || "A question still forming."}</p>
    <p><strong>Disciplinary Origin</strong><br>${formatValues("disciplines", userProfile.disciplines)}</p>
    <p><strong>Reading Mission</strong><br>${formatValues("goals", userProfile.readingGoals)}</p>
    <p><strong>Emotional Signal</strong><br>${formatValues("moods", userProfile.moodSignals)}</p>
    <p><strong>Recommended Path</strong><br>${path}</p>
  `;
  setRobotDialogue("I can calculate which books resemble your question. Only you can decide which question is worth keeping.");
}

function buildRecommendedPath() {
  const concept = formatValues("core", userProfile.coreConcepts).split(", ")[0] || "Question";
  const lens = formatValues("lenses", userProfile.questionLenses).split(", ")[0] || "Interpretation";
  const mood = formatValues("moods", userProfile.moodSignals).split(", ")[0] || "Reflection";
  return `${concept} -> ${lens} -> ${mood} -> Meaning`;
}

function loadPresetQuestion(item) {
  previousQuestionProfile = snapshotProfile();
  resetSelectionsOnly();
  Object.assign(userProfile, {
    ...userProfile,
    ...item.profile,
    generatedQuestion: item.text
  });
  document.querySelectorAll("#generatedQuestion, #persistentQuestion").forEach((target) => {
    target.textContent = item.text;
  });
  updateQuestionProfile();
  calculateRecommendations();
  renderObservatory();
  renderRecommendationResults();
  saveProfileToLocalStorage();
  updateReturnPreviousButton();
  showStage(7);
}

function snapshotProfile() {
  return {
    coreConcepts: [...userProfile.coreConcepts],
    questionLenses: [...userProfile.questionLenses],
    disciplines: [...userProfile.disciplines],
    readingGoals: [...userProfile.readingGoals],
    moodSignals: [...userProfile.moodSignals],
    generatedQuestion: userProfile.generatedQuestion
  };
}

function restorePreviousQuestion() {
  if (!previousQuestionProfile) return;
  const currentQuestion = snapshotProfile();
  resetSelectionsOnly();
  Object.assign(userProfile, previousQuestionProfile);
  previousQuestionProfile = currentQuestion;
  updateQuestionProfile();
  calculateRecommendations();
  renderObservatory();
  renderRecommendationResults();
  saveProfileToLocalStorage();
  updateReturnPreviousButton();
  setRobotDialogue("Previous question restored. Its reading path is active again.");
  showStage(7);
}

function updateReturnPreviousButton() {
  const button = document.getElementById("returnPreviousQuestion");
  if (!button) return;
  button.classList.toggle("hidden", !previousQuestionProfile);
}

function resetExperience() {
  resetSelectionsOnly();
  userProfile.generatedQuestion = "";
  userProfile.latestScores = [];
  previousQuestionProfile = null;
  localStorage.removeItem(STORAGE_KEY);
  updateQuestionProfile();
  document.getElementById("results").innerHTML = "";
  document.getElementById("uncertaintyNotice").classList.add("hidden");
  updateReturnPreviousButton();
  setRobotDialogue("Human visitor detected. Initiating Question Reconstruction Protocol.");
  showStage(0);
}

function resetSelectionsOnly() {
  userProfile.coreConcepts = [];
  userProfile.questionLenses = [];
  userProfile.disciplines = [];
  userProfile.readingGoals = [];
  userProfile.moodSignals = [];
}

function saveProfileToLocalStorage() {
  const stored = {
    coreConcepts: userProfile.coreConcepts,
    questionLenses: userProfile.questionLenses,
    disciplines: userProfile.disciplines,
    readingGoals: userProfile.readingGoals,
    moodSignals: userProfile.moodSignals,
    generatedQuestion: userProfile.generatedQuestion
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
}

function restorePreviousProfileNotice() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const notice = document.getElementById("previousProfileNotice");
  if (!stored || !notice) return;

  notice.classList.remove("hidden");
  notice.innerHTML = `
    <strong>Previous Question Detected</strong>
    <p>The archive found a recent profile on this device.</p>
    <button type="button" class="button secondary" data-action="restore-profile">Continue Previous Question</button>
    <button type="button" class="button secondary" data-action="clear-profile">Ignore</button>
  `;
}

function restoreProfileFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return;
  try {
    const parsed = JSON.parse(stored);
    resetSelectionsOnly();
    Object.assign(userProfile, parsed);
    updateQuestionProfile();
    calculateRecommendations();
    renderObservatory();
    renderRecommendationResults();
    document.getElementById("previousProfileNotice").classList.add("hidden");
    setRobotDialogue("Previous question restored. Its reading paths are ready.");
    showStage(7);
  } catch (error) {
    console.error(error);
  }
}

function parseBooksFromXML(xmlText) {
  const xmlDoc = new DOMParser().parseFromString(xmlText, "application/xml");
  const parserError = xmlDoc.querySelector("parsererror");
  if (parserError) throw new Error("books.xml could not be parsed.");
  return Array.from(xmlDoc.querySelectorAll("book")).map(parseBookNode);
}

function ignorePreviousProfile() {
  localStorage.removeItem(STORAGE_KEY);
  const notice = document.getElementById("previousProfileNotice");
  notice.classList.add("hidden");
  notice.innerHTML = "";
  setRobotDialogue("Previous profile ignored. A new question can begin.");
}

function getSelectedValues() {
  return [
    ...userProfile.coreConcepts,
    ...userProfile.questionLenses,
    ...userProfile.disciplines,
    ...userProfile.readingGoals,
    ...userProfile.moodSignals
  ];
}

function getOptionLabel(groupId, value) {
  if (!value) return "";
  const group = selectorGroups.find((item) => item.id === groupId);
  const option = group?.options.find((item) => item[0] === value);
  return option ? option[1] : value;
}

function formatValues(groupId, values) {
  if (!values || values.length === 0) return "Awaiting signal";
  return values.map((value) => getOptionLabel(groupId, value)).join(", ");
}

function setRobotDialogue(message) {
  const dialogue = document.getElementById("robotDialogue");
  if (dialogue) dialogue.textContent = message;
}

function round(number) {
  return Math.round(number * 10) / 10;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
