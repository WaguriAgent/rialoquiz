const STORAGE_KEY = "rialoQuizProfile";
const TOTAL_QUESTIONS = 20;

const questions = [
  {
    prompt: "Spell Rialo",
    options: [
      "Rialo",
      "Realo",
      "Railo",
      "RialORCA"
    ],
    answer: 0
  },
  {
    prompt: "According to the text, what was Bitcoin's main contribution to the digital world?",
    options: ["Programmable trust", "Digital scarcity", "Fast transactions", "Real-world connectivity"],
    answer: 1
  },
  {
    prompt: "What did Ethereum introduce to the blockchain space?",
    options: ["Infinite scalability", "Real-world data integration", "Programmable trust", "Sub-second latency"],
    answer: 2
  },
  {
    prompt: "Why do most new users quit Web3 apps, according to Rialo?",
    options: [
      "Lack of aesthetic appeal",
      "Too much decentralization",
      "Clunky, slow, and disconnected user experiences",
      "Over-reliance on Web2 services"
    ],
    answer: 2
  },
  {
    prompt: "Rialo aims to bring what kind of convergence to blockchain, similar to the smartphone's evolution?",
    options: [
      "Financial and gaming convergence",
      "Social media and e-commerce convergence",
      "GPS, cameras, and internet connectivity embedded into one device",
      "Desktop and mobile application convergence"
    ],
    answer: 2
  },
  {
    prompt: "What is a key problem Rialo identifies with today's blockchains regarding real-world interaction?",
    options: [
      "They are too expensive to run",
      "They have too many validators",
      "They exist as islands, blind to real-world events",
      "They are too centralized"
    ],
    answer: 2
  },
  {
    prompt: "Rialo believes that for Web3 to break through to regular people, it MUST come to where?",
    options: [
      "Dedicated crypto exchanges",
      "Metaverse platforms",
      "Web2, where the real world lives and users onboard",
      "Hardware wallets"
    ],
    answer: 2
  },
  {
    prompt: "Which of these is NOT listed as a user problem addressed by Rialo?",
    options: [
      "Interop Woes (switching networks, bridges)",
      "Wallets as Bottlenecks",
      "Limited access to early token sales",
      "Abandoning Social Identity"
    ],
    answer: 2
  },
  {
    prompt: "What is a common user problem related to transaction fees in current Web3?",
    options: [
      "They are always fixed and predictable.",
      "They can spike outrageously on a dime, with sandwich attacks.",
      "They are only paid in stablecoins.",
      "They are too low to incentivize miners."
    ],
    answer: 1
  },
  {
    prompt: "What security feature is mentioned as a \"necessity long overdue\" in Web3 by Rialo?",
    options: [
      "Hardware-based encryption",
      "Multi-signature wallets",
      "Decentralized identity verification",
      "2FA (Two-Factor Authentication)"
    ],
    answer: 3
  },
  {
    prompt: "For developers, what do they often spend 90% of their time on instead of business logic?",
    options: [
      "Marketing and community building",
      "Auditing smart contracts",
      "Wrestling with third-party integrations and brittle off-chain services",
      "Optimizing consensus algorithms"
    ],
    answer: 2
  },
  {
    prompt: "What problem do developers face regarding data access and latency in existing blockchains?",
    options: [
      "Data is too centralized.",
      "Data crawls through endless layers, taking seconds or longer to reach users.",
      "Data is too expensive to store on-chain.",
      "Data is only available in specific geographical regions."
    ],
    answer: 1
  },
  {
    prompt: "What is the \"Oracle Tax\" problem developers face?",
    options: [
      "Having to pay taxes on oracle-generated revenue.",
      "Oracles requiring payment in fiat currency.",
      "Oracle services charging thousands daily for custom feeds and potential bad debt on failures.",
      "Oracles being too slow to update."
    ],
    answer: 2
  },
  {
    prompt: "Rialo argues that \"performance theater\" in blockchain has led to developers obsessively chasing what?",
    options: [
      "User adoption metrics",
      "Security vulnerabilities",
      "Vanity metrics like TPS (Transactions Per Second)",
      "Decentralization scores"
    ],
    answer: 2
  },
  {
    prompt: "Which of these is a capability of Rialo under \"Real World Data\"?",
    options: [
      "Only allowing static data.",
      "Pulling live data anywhere with a one-liner HTTPS call in smart contracts.",
      "Limiting data access to specific oracles.",
      "Only supporting off-chain data."
    ],
    answer: 1
  },
  {
    prompt: "How does Rialo address \"Real World Identity\"?",
    options: [
      "By requiring new, unique crypto IDs only.",
      "By only accepting government-issued IDs.",
      "By using email, SMS, or social accounts as Web3 passports, and leveraging credit scores for loans.",
      "By making all identities anonymous."
    ],
    answer: 2
  },
  {
    prompt: "What is meant by \"Real World Speed\" on Rialo?",
    options: [
      "200ms finality latency.",
      "The same speed as traditional Web2 apps.",
      "True sub-second e2e latency for users.",
      "Faster transaction processing for developers only."
    ],
    answer: 2
  },
  {
    prompt: "Rialo's \"Real World Programmability\" introduces what to smart contracts?",
    options: [
      "Only basic arithmetic operations.",
      "Limited scripting languages.",
      "Future/Promise/.await, event-driven logic, randomness, and the ability to sleep, loop, and resume.",
      "Only Solidity compatibility."
    ],
    answer: 2
  },
  {
    prompt: "What does \"Real World Usability\" on Rialo aim to bring back?",
    options: [
      "Complex command-line interfaces.",
      "Exclusive Web3-only tools.",
      "Familiar experiences such as 2FA, scheduled transactions, and social logins.",
      "Advanced cryptographic techniques for all users."
    ],
    answer: 2
  },
  {
    prompt: "What does Rialo aim for regarding \"Real World Applications\"?",
    options: [
      "Building only speculative DeFi projects.",
      "Focusing solely on NFT art.",
      "Building apps that people use every day, beyond speculation.",
      "Limiting applications to enterprise solutions."
    ],
    answer: 2
  }
];

const dom = {
  startQuizBtn: document.getElementById("startQuizBtn"),
  editProfileHero: document.getElementById("editProfileHero"),
  editProfileBtn: document.getElementById("editProfileBtn"),
  profileDisplay: document.getElementById("profileDisplay"),
  profileName: document.getElementById("profileName"),
  profileHandle: document.getElementById("profileHandle"),
  profileAvatar: document.getElementById("profileAvatar"),
  preQuiz: document.getElementById("preQuiz"),
  preQuizStartBtn: document.getElementById("preQuizStartBtn"),
  countdown: document.getElementById("countdown"),
  countdownText: document.getElementById("countdownText"),
  quizCore: document.getElementById("quizCore"),
  quizResult: document.getElementById("quizResult"),
  questionCounter: document.getElementById("questionCounter"),
  scoreCounter: document.getElementById("scoreCounter"),
  progressFill: document.getElementById("progressFill"),
  timerFill: document.getElementById("timerFill"),
  questionText: document.getElementById("questionText"),
  answers: document.getElementById("answers"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  finalScore: document.getElementById("finalScore"),
  scoreMessage: document.getElementById("scoreMessage"),
  retryQuizBtn: document.getElementById("retryQuizBtn"),
  copyImageBtn: document.getElementById("copyImageBtn"),
  shareToXBtn: document.getElementById("shareToXBtn"),
  profileModal: document.getElementById("profileModal"),
  closeProfileModal: document.getElementById("closeProfileModal"),
  profileForm: document.getElementById("profileForm"),
  nameInput: document.getElementById("nameInput"),
  handleInput: document.getElementById("handleInput"),
  scoreCanvas: document.getElementById("scoreCanvas")
};

let profile = null;
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerIndex = null;
let awaitingReveal = false;
let lastCanvasRender = Promise.resolve();
let questionTimer = null;
let timerInterval = null;
let bonusTime = 0;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function showPanel(panel) {
  [dom.preQuiz, dom.countdown, dom.quizCore, dom.quizResult].forEach((node) => node.classList.remove("active"));
  panel.classList.add("active");
}

function getAvatarUrl(handle) {
  const cleanHandle = handle.replace(/^@/, "");
  const fallback = encodeURIComponent(`https://unavatar.io/${cleanHandle || "guest"}`);
  return `https://unavatar.io/twitter/${cleanHandle}?fallback=${fallback}`;
}

function loadProfileFromStorage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch (error) {
    console.warn("Unable to read stored profile", error);
    return null;
  }
}

function saveProfileToStorage(nextProfile) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
  } catch (error) {
    console.warn("Unable to persist profile", error);
  }
}

function applyProfile(nextProfile) {
  profile = nextProfile;
  dom.profileName.textContent = profile.name;
  dom.profileHandle.textContent = `@${profile.handle}`;
  dom.profileAvatar.alt = `${profile.name}'s avatar`;
  dom.profileAvatar.src = getAvatarUrl(profile.handle);
}

function openProfileModal() {
  dom.profileModal.classList.add("visible");
  dom.nameInput.value = profile?.name ?? "";
  dom.handleInput.value = profile?.handle ?? "";
  dom.nameInput.focus();
}

function closeProfileModal() {
  dom.profileModal.classList.remove("visible");
}

function ensureProfile() {
  if (!profile) {
    openProfileModal();
    return false;
  }
  return true;
}

function updateProgress() {
  const questionNumber = currentQuestionIndex + 1;
  dom.questionCounter.textContent = `Question ${questionNumber} of ${TOTAL_QUESTIONS}`;
  dom.scoreCounter.textContent = `Score: ${score}`;
  const width = (currentQuestionIndex / TOTAL_QUESTIONS) * 100;
  dom.progressFill.style.width = `${width}%`;
}

function renderAnswers(question) {
  dom.answers.innerHTML = "";
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(button, index));
    dom.answers.appendChild(button);
  });
}

function selectAnswer(button, index) {
  if (awaitingReveal) return;
  selectedAnswerIndex = index;
  dom.nextQuestionBtn.disabled = false;
  Array.from(dom.answers.children).forEach((child) => child.classList.remove("selected"));
  button.classList.add("selected");
}

function showQuestion() {
  const question = shuffledQuestions[currentQuestionIndex];
  selectedAnswerIndex = null;
  dom.nextQuestionBtn.disabled = true;
  dom.questionText.textContent = question.prompt;
  renderAnswers(question);
  updateProgress();
  dom.nextQuestionBtn.textContent = currentQuestionIndex === TOTAL_QUESTIONS - 1 ? "Finish" : "Next";
  startQuestionTimer();
}

function revealAnswer() {
  clearInterval(timerInterval);
  clearTimeout(questionTimer);
  const question = shuffledQuestions[currentQuestionIndex];
  const buttons = Array.from(dom.answers.children);
  awaitingReveal = true;

  if (selectedAnswerIndex === question.answer) {
    score += 1;
    bonusTime += 2000; // Add 2 seconds for correct answer
    dom.scoreCounter.textContent = `Score: ${score}`;
  }

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) {
      button.classList.add("correct");
    } else if (index === selectedAnswerIndex) {
      button.classList.add("incorrect");
    }
  });

  setTimeout(() => {
    currentQuestionIndex += 1;
    if (currentQuestionIndex >= TOTAL_QUESTIONS) {
      finishQuiz();
    } else {
      awaitingReveal = false;
      showQuestion();
    }
  }, 600);
}

function startQuiz() {
  if (!ensureProfile()) return;

  showPanel(dom.countdown);
  dom.countdownText.textContent = "Get Ready";

  setTimeout(() => {
    dom.countdownText.textContent = "3";
  }, 1000);

  setTimeout(() => {
    dom.countdownText.textContent = "2";
  }, 2000);

  setTimeout(() => {
    dom.countdownText.textContent = "1";
  }, 3000);

  setTimeout(() => {
    shuffledQuestions = shuffle(questions);
    currentQuestionIndex = 0;
    score = 0;
    awaitingReveal = false;
    dom.progressFill.style.width = "0%";
    dom.scoreCounter.textContent = "Score: 0";
    showPanel(dom.quizCore);
    showQuestion();
  }, 4000);
}

function startQuestionTimer() {
  clearInterval(timerInterval);
  clearTimeout(questionTimer);

  const questionTime = 4000 + bonusTime; // 4 seconds + bonus
  bonusTime = 0; // Reset bonus time
  let timeRemaining = questionTime;
  dom.timerFill.style.width = "100%";
  dom.timerFill.style.transition = "width 0.1s linear";

  timerInterval = setInterval(() => {
    timeRemaining -= 100;
    const width = (timeRemaining / questionTime) * 100;
    dom.timerFill.style.width = `${width}%`;
  }, 100);

  questionTimer = setTimeout(() => {
    clearInterval(timerInterval);
    revealAnswer();
  }, questionTime);
}

function getScoreMessage(totalScore) {
  if (totalScore === TOTAL_QUESTIONS) return "Perfect score. You could ship Rialo features tomorrow.";
  if (totalScore >= 16) return "Elite vibes. Rialo lore lives rent-free in your head.";
  if (totalScore >= 10) return "Solid grasp! A few more reps and you are Rialo fluent.";
  if (totalScore >= 5) return "You are getting there. Revisit the docs and run it back.";
  return "Time to hit the Rialo primer and try again.";
}

function finishQuiz() {
  showPanel(dom.quizResult);
  dom.finalScore.textContent = `${score} / ${TOTAL_QUESTIONS}`;
  dom.scoreMessage.textContent = getScoreMessage(score);
  dom.progressFill.style.width = "100%";
  awaitingReveal = false;
  selectedAnswerIndex = null;
  lastCanvasRender = renderScoreCanvas();
}

function resetQuiz() {
  showPanel(dom.preQuiz);
  dom.progressFill.style.width = "0%";
  dom.scoreCounter.textContent = "Score: 0";
  dom.questionCounter.textContent = `Question 1 of ${TOTAL_QUESTIONS}`;
  dom.answers.innerHTML = "";
  dom.questionText.textContent = "";
}

async function renderScoreCanvas() {
  const canvas = dom.scoreCanvas;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);

  const bgImage = new Image();
  bgImage.src = 'bg.jpeg';

  await new Promise((resolve, reject) => {
    bgImage.onload = resolve;
    bgImage.onerror = reject;
  });

  ctx.drawImage(bgImage, 0, 0, width, height);

  ctx.fillStyle = "rgba(117, 134, 150, 0.2)";
  ctx.fillRect(80, 120, width - 160, height - 240);

  ctx.fillStyle = "rgba(15, 15, 15, 0.9)";
  ctx.fillRect(100, 140, width - 200, height - 280);

  ctx.fillStyle = "#a9ddd3";
  ctx.font = "28px 'Inter'";
  ctx.fillText("Rialo Quiz Score", 130, 190);

  ctx.fillStyle = "#efefef";
  ctx.font = "60px 'Inter'";
  ctx.fillText(`${score} / ${TOTAL_QUESTIONS}`, 130, 280);

  ctx.fillStyle = "#758696";
  ctx.font = "28px 'Inter'";
  ctx.fillText(getScoreMessage(score), 130, 340);

  ctx.fillStyle = "#efefef";
  ctx.font = "24px 'Inter'";
  ctx.fillText(`Player: ${profile.name}`, 130, 420);

  ctx.fillStyle = "#758696";
  ctx.font = "22px 'Inter'";
  ctx.fillText(`Handle: @${profile.handle}`, 130, 460);

  ctx.fillStyle = "#efefef";
  ctx.font = "26px 'Inter'";
  ctx.fillText(new Date().toLocaleDateString(), 130, 520);

  await paintProfileAvatar(ctx);
  await paintBadge(ctx);
}

async function paintProfileAvatar(ctx) {
  try {
    const response = await fetch(getAvatarUrl(profile.handle));
    if (!response.ok) {
      throw new Error('Avatar response not ok');
    }
    const blob = await response.blob();
    const imageURL = URL.createObjectURL(blob);

    return new Promise((resolve) => {
      const image = new Image();
      // No need for crossOrigin here because the blob URL is same-origin
      image.onload = () => {
        const size = 140;
        const x = 940;
        const y = 220;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(image, x, y, size, size);
        ctx.restore();
        URL.revokeObjectURL(imageURL); // Clean up the object URL
        resolve();
      };
      image.onerror = (err) => {
        console.error("Failed to draw avatar from blob:", err);
        URL.revokeObjectURL(imageURL);
        resolve();
      };
      image.src = imageURL;
    });
  } catch (error) {
    console.error("Failed to fetch profile avatar:", error);
  }
}

async function paintBadge(ctx) {
  const x = 940;
  const y = 420;

  const logo = new Image();
  logo.src = 'rialologo.png';
  await new Promise(resolve => { logo.onload = resolve; });

  const logoWidth = 120;
  const logoHeight = (logo.height / logo.width) * logoWidth;

  // Center the badge area around the original coordinates
  const badgeX = x + (160 - logoWidth) / 2;
  const badgeY = y + (64 - logoHeight) / 2;

  ctx.save();
  ctx.fillStyle = "#e9e3d5";
  drawRoundedRect(ctx, badgeX, badgeY, logoWidth, logoHeight, 8); // Using 8 as radius
  ctx.fill();

  ctx.drawImage(logo, badgeX, badgeY, logoWidth, logoHeight);
  ctx.restore();
}

async function copyScoreImage() {
  await lastCanvasRender;
  const canvas = dom.scoreCanvas;
  if (!navigator.clipboard || !window.ClipboardItem) {
    const link = document.createElement("a");
    link.download = "rialo-quiz-score.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    return;
  }

  canvas.toBlob(async (blob) => {
    if (!blob) return;
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      dom.copyImageBtn.textContent = "Copied!";
      setTimeout(() => {
        dom.copyImageBtn.textContent = "Copy Score Image";
      }, 1600);
    } catch (error) {
      console.warn("Clipboard write failed", error);
      const link = document.createElement("a");
      link.download = "rialo-quiz-score.png";
      link.href = URL.createObjectURL(blob);
      link.click();
    }
  }, "image/png");
}

function shareScoreToX() {
  const tweetText = `I just scored ${score}/${TOTAL_QUESTIONS} on the Rialo Quiz! Test your knowledge: ${window.location.href} `;
  const url = new URL("https://twitter.com/intent/tweet");
  url.searchParams.set("text", tweetText);
  window.open(url.toString(), "_blank", "noopener");
}

function handleProfileSubmit(event) {
  event.preventDefault();
  const name = dom.nameInput.value.trim();
  const handle = dom.handleInput.value.trim().replace(/^@/, "");
  if (!name || !handle) return;

  const nextProfile = { name, handle };
  saveProfileToStorage(nextProfile);
  applyProfile(nextProfile);
  closeProfileModal();
}

dom.profileForm.addEventListener("submit", handleProfileSubmit);
dom.closeProfileModal.addEventListener("click", closeProfileModal);
dom.profileModal.addEventListener("click", (event) => {
  if (event.target === dom.profileModal) {
    closeProfileModal();
  }
});

dom.startQuizBtn.addEventListener("click", startQuiz);
dom.preQuizStartBtn.addEventListener("click", startQuiz);
dom.nextQuestionBtn.addEventListener("click", () => {
  if (selectedAnswerIndex === null || awaitingReveal) return;
  revealAnswer();
});

dom.retryQuizBtn.addEventListener("click", () => {
  resetQuiz();
});

dom.copyImageBtn.addEventListener("click", () => {
  copyScoreImage();
});

dom.shareToXBtn.addEventListener("click", shareScoreToX);

dom.editProfileBtn.addEventListener("click", openProfileModal);
dom.editProfileHero.addEventListener("click", openProfileModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dom.profileModal.classList.contains("visible")) {
    closeProfileModal();
  }

  if (event.key === "Enter" && dom.preQuiz.classList.contains("active")) {
    startQuiz();
  }
});

function bootstrap() {
  const storedProfile = loadProfileFromStorage();
  if (storedProfile) {
    applyProfile(storedProfile);
    closeProfileModal();
  } else {
    openProfileModal();
  }

  showPanel(dom.preQuiz);
  updateProgress();
}

bootstrap();
