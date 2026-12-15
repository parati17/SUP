// @ts-nocheck
// =====================================
// PARA MI CAPI ❤️🐝
// =====================================

// =====================================
// NAVEGACIÓN ENTRE PÁGINAS
// =====================================

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  pages.forEach(page => page.classList.remove("active"));

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (pageId === "page7") {
    startFinalAnimation();
  }
}

// =====================================
// REPRODUCTOR DE MÚSICA
// =====================================

const musica = document.getElementById("musica");
const playMusic = document.getElementById("playMusic");
const previousTrack = document.getElementById("previousTrack");
const nextTrack = document.getElementById("nextTrack");
const musicProgress = document.getElementById("musicProgress");
const volumeControl = document.getElementById("volumeControl");
const musicPlayer = document.getElementById("musicPlayer");

const currentTimeLabel = document.getElementById("currentTime");
const durationLabel = document.getElementById("duration");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);

  return `${min}:${String(sec).padStart(2, "0")}`;
}

// Reproducir y pausar música.
playMusic.addEventListener("click", async () => {
  if (musica.paused) {
    try {
      await musica.play();
    } catch (error) {
      playMusic.textContent = "▶";
      console.error("No se pudo reproducir la música:", error);
    }
  } else {
    musica.pause();
  }
});

musica.addEventListener("play", () => {
  playMusic.textContent = "Ⅱ";
});

musica.addEventListener("pause", () => {
  playMusic.textContent = "▶";
});

musica.addEventListener("error", () => {
  playMusic.textContent = "▶";
  console.error("No se pudo cargar el archivo de música.");
});

// Volver al principio.
previousTrack.addEventListener("click", () => {
  musica.currentTime = 0;
});

// Ir al final.
nextTrack.addEventListener("click", () => {
  if (Number.isFinite(musica.duration)) {
    musica.currentTime = musica.duration;
  }
});

musica.addEventListener("timeupdate", () => {
  if (musica.duration) {
    musicProgress.value =
      (musica.currentTime / musica.duration) * 100;
  }

  currentTimeLabel.textContent = formatTime(musica.currentTime);
  durationLabel.textContent = formatTime(musica.duration);
});

musica.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatTime(musica.duration);
});

musica.addEventListener("ended", () => {
  playMusic.textContent = "▶";
  musicProgress.value = 0;
});

musicProgress.addEventListener("input", () => {
  if (musica.duration) {
    musica.currentTime =
      (musicProgress.value / 100) * musica.duration;
  }
});

volumeControl.addEventListener("input", () => {
  musica.volume = Number(volumeControl.value);
});

musica.volume = 1;

// =====================================
// ARRASTRAR EL REPRODUCTOR POR LA PANTALLA
// =====================================

const dragHandle = document.getElementById("dragHandle");

let playerDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let playerStartX = 0;
let playerStartY = 0;
let activePointerId = null;

dragHandle.addEventListener("pointerdown", event => {
  event.preventDefault();

  const rect = musicPlayer.getBoundingClientRect();

  playerDragging = true;
  activePointerId = event.pointerId;

  dragStartX = event.clientX;
  dragStartY = event.clientY;

  playerStartX = rect.left;
  playerStartY = rect.top;

  musicPlayer.style.left = `${rect.left}px`;
  musicPlayer.style.top = `${rect.top}px`;
  musicPlayer.style.right = "auto";
  musicPlayer.style.bottom = "auto";

  musicPlayer.classList.add("dragging");

  dragHandle.setPointerCapture(event.pointerId);
});

dragHandle.addEventListener("pointermove", event => {
  if (!playerDragging || event.pointerId !== activePointerId) return;

  const deltaX = event.clientX - dragStartX;
  const deltaY = event.clientY - dragStartY;

  const maxX = window.innerWidth - musicPlayer.offsetWidth;
  const maxY = window.innerHeight - musicPlayer.offsetHeight;

  const newX = Math.max(0, Math.min(maxX, playerStartX + deltaX));
  const newY = Math.max(0, Math.min(maxY, playerStartY + deltaY));

  musicPlayer.style.left = `${newX}px`;
  musicPlayer.style.top = `${newY}px`;
});

function stopDragging(event) {
  if (activePointerId !== null && event &&
      event.pointerId !== activePointerId) {
    return;
  }

  playerDragging = false;
  activePointerId = null;
  musicPlayer.classList.remove("dragging");
}

dragHandle.addEventListener("pointerup", stopDragging);
dragHandle.addEventListener("pointercancel", stopDragging);
dragHandle.addEventListener("lostpointercapture", stopDragging);

// Mantener el reproductor dentro de la pantalla al cambiar el tamaño.
window.addEventListener("resize", () => {
  if (!musicPlayer.style.left || !musicPlayer.style.top) return;

  const rect = musicPlayer.getBoundingClientRect();

  const maxX = window.innerWidth - musicPlayer.offsetWidth;
  const maxY = window.innerHeight - musicPlayer.offsetHeight;

  musicPlayer.style.left =
    `${Math.max(0, Math.min(maxX, rect.left))}px`;

  musicPlayer.style.top =
    `${Math.max(0, Math.min(maxY, rect.top))}px`;
});

// =====================================
// PÁGINA 1: REGALO
// =====================================

const openGift = document.getElementById("openGift");
const giftCode = document.getElementById("giftCode");
const gift = document.getElementById("gift");
const codeError = document.getElementById("codeError");

function checkGiftCode() {
  const code = giftCode.value.trim();

  if (code === "170826") {
    codeError.textContent = "";
    gift.classList.add("opened");

    openGift.disabled = true;
    openGift.textContent = "Abriendo...";

    setTimeout(() => {
      showPage("page2");
      openGift.disabled = false;
      openGift.textContent = "Abrir regalo";
    }, 1100);

  } else {
    codeError.textContent = "Código incorrecto. Intenta de nuevo 🐝";
    giftCode.value = "";
    giftCode.focus();
  }
}

openGift.addEventListener("click", checkGiftCode);

giftCode.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    checkGiftCode();
  }
});

// =====================================
// PÁGINA 2: CARTA
// =====================================

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const noError = document.getElementById("noError");
const cryBee = document.getElementById("cryBee");

yesButton.addEventListener("click", () => {
  showPage("page3");
});

noButton.addEventListener("click", () => {
  noError.textContent = "¡ERROR! Intenta de nuevo.";
  cryBee.hidden = false;

  setTimeout(() => {
    noError.textContent = "";
    cryBee.hidden = true;
  }, 2500);
});

// =====================================
// BOTONES SIGUIENTES
// =====================================

document.querySelectorAll(".next-button").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.next);
  });
});

// =====================================
// PÁGINA 5: PREGUNTAS
// =====================================

const questions = [
  "¿Mi novia es la chica más hermosa del mundo?",
  "¿Me encanta escuchar tu voz?",
  "¿Tus ojitos son mi debilidad?",
  "¿Tú eres la más celosa?",
  "¿Me encanta cuando me cuentas tus cosas?",
  "¿Me haces sonreír incluso en mis peores días?",
  "¿Me gusta hacerte reír?",
  "¿Me encanta recibir tus mensajes?",
  "¿Me gusta ir a comer contigo?",
  "¿Podría pasar horas hablando contigo?",
  "¿Me encanta tu forma de ser?",
  "¿Eres mi persona favorita?",
  "¿Me gusta molestarte solo para hacerte reír?",
  "¿Quiero seguir creando recuerdos contigo?",
  "¿Volvería a elegirte si pudiera comenzar nuestra historia otra vez?",
  "¿Me enamoraría de ti una y mil veces?",
  "¿Te amo muchísimo?",
  "¿Eres mi bebé?"
];

const correctAnswers = Array(18).fill(true);

let currentQuestion = 0;

const quizQuestion = document.getElementById("quizQuestion");
const quizCount = document.getElementById("quizCount");
const quizError = document.getElementById("quizError");
const quizSuccess = document.getElementById("quizSuccess");
const quizBee = document.getElementById("quizBee");
const retryQuestion = document.getElementById("retryQuestion");
const nextQuestion = document.getElementById("nextQuestion");
const answerButtons = document.querySelectorAll(".answer-button");

function loadQuestion() {
  quizQuestion.textContent = questions[currentQuestion];

  quizCount.textContent =
    `Pregunta ${currentQuestion + 1} de ${questions.length}`;

  quizError.textContent = "";
  quizSuccess.textContent = "";
  quizBee.hidden = true;

  retryQuestion.hidden = true;
  nextQuestion.hidden = true;

  answerButtons.forEach(button => {
    button.hidden = false;
    button.disabled = false;
  });
}

function answerQuestion(answer) {
  const correct = correctAnswers[currentQuestion];

  if (answer !== correct) {
    quizError.textContent = "¡ERROR! Intenta de nuevo.";
    quizBee.hidden = false;

    answerButtons.forEach(button => {
      button.disabled = true;
    });

    retryQuestion.hidden = false;
    return;
  }

  quizError.textContent = "";
  quizBee.hidden = true;
  quizSuccess.textContent = "¡Correcto! ❤️";

  answerButtons.forEach(button => {
    button.hidden = true;
  });

  nextQuestion.textContent =
    currentQuestion === questions.length - 1
      ? "Terminar juego"
      : "Siguiente pregunta";

  nextQuestion.hidden = false;
}

answerButtons.forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.dataset.answer === "true";
    answerQuestion(answer);
  });
});

retryQuestion.addEventListener("click", () => {
  loadQuestion();
});

nextQuestion.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    currentQuestion = 0;
    loadQuestion();
    showPage("page6");
  }
});

// =====================================
// PÁGINA 6: ABEJITAS
// =====================================

const beePhrases = [
  "No dudes que te amo",
  "No dudes que te elijo todos los días",
  "Porque todo de mí",
  "Ama todo de ti",
  "Amo tus curvas y todos tus contornos",
  "Todas tus perfectas imperfecciones",
  "Dame todo de ti a mí",
  "Te daré todo de mí a ti. Eres mi final y mi comienzo."
];

const bees = document.querySelectorAll(".bee");
const beeProgress = document.getElementById("beeProgress");
const phraseBox = document.getElementById("phraseBox");
const finishGarden = document.getElementById("finishGarden");

let foundBees = 0;
const foundBeeNumbers = new Set();

bees.forEach(bee => {
  bee.addEventListener("click", () => {
    if (bee.classList.contains("found")) return;

    const beeNumber = Number(bee.dataset.bee);

    bee.classList.add("found");
    foundBeeNumbers.add(beeNumber);
    foundBees = foundBeeNumbers.size;

    beeProgress.textContent =
      `Abejitas encontradas: ${foundBees} de 8`;

    if (foundBees < 8) {
      phraseBox.classList.remove("complete");
      phraseBox.textContent =
        "¡Encontraste una abejita! Sigue buscando las demás. 🐝";
    }

    if (foundBees === 8) {
      const completeMessage = beePhrases.join(". ") + ".";

      phraseBox.textContent = completeMessage;
      phraseBox.classList.add("complete");

      beeProgress.textContent =
        "¡Encontraste las 8 abejitas! 🐝💛";

      finishGarden.hidden = false;
      finishGarden.textContent = "Leer mi último detalle 💛";
    }
  });
});

finishGarden.addEventListener("click", () => {
  showPage("page7");
});

// =====================================
// PÁGINA 7: ABEJITA Y SOBRE
// =====================================

let animationStarted = false;

const envelope = document.getElementById("envelope");
const finalBee = document.getElementById("finalBee");
const videoModal = document.getElementById("videoModal");
const surpriseVideo = document.getElementById("surpriseVideo");
const closeVideo = document.getElementById("closeVideo");
const envelopeHint = document.getElementById("envelopeHint");
const finalMessage = document.getElementById("finalMessage");

function startFinalAnimation() {
  if (animationStarted) return;

  animationStarted = true;

  finalBee.style.animation = "none";
  void finalBee.offsetWidth;

  finalBee.style.animation =
    "beeToEnvelope 4s ease-in-out forwards";

  setTimeout(() => {
    envelopeHint.textContent =
      "¡La abejita te ha traído una sorpresa! Toca el sobre. 💌";

    finalMessage.classList.add("show");
  }, 4000);
}

// =====================================
// ABRIR EL SOBRE Y REPETIR EL VIDEO
// =====================================

envelope.addEventListener("click", async () => {
  envelope.classList.add("open");

  envelopeHint.textContent =
    "¡Aquí tienes tu sorpresa! Puedes tocar el sobre nuevamente cuando quieras. ❤️";

  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;

  videoModal.hidden = false;

  try {
    await surpriseVideo.play();
  } catch (error) {
    console.error("El video necesita reproducirse desde sus controles:", error);
  }
});

// =====================================
// CERRAR VIDEO
// =====================================

function closeSurpriseVideo() {
  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;
  videoModal.hidden = true;
}

closeVideo.addEventListener("click", closeSurpriseVideo);

videoModal.addEventListener("click", event => {
  if (event.target === videoModal) {
    closeSurpriseVideo();
  }
});

// =====================================
// AMPLIAR TODAS LAS FOTOGRAFÍAS
// =====================================

const imageViewer = document.getElementById("imageViewer");
const expandedImage = document.getElementById("expandedImage");
const closeImageViewer = document.getElementById("closeImageViewer");

document.addEventListener("click", event => {
  const photo = event.target.closest("img");

  if (!photo) return;
  if (playerDragging) return;

  expandedImage.src = photo.src;
  expandedImage.alt = photo.alt || "Fotografía ampliada";

  imageViewer.hidden = false;
});

function closeExpandedImage() {
  imageViewer.hidden = true;
  expandedImage.src = "";
}

closeImageViewer.addEventListener("click", closeExpandedImage);

imageViewer.addEventListener("click", event => {
  if (event.target === imageViewer) {
    closeExpandedImage();
  }
});

// =====================================
// VOLVER A INICIAR TODO
// =====================================

const restartButton = document.getElementById("restartButton");

restartButton.addEventListener("click", () => {
  closeSurpriseVideo();
  closeExpandedImage();

  currentQuestion = 0;
  loadQuestion();

  foundBees = 0;
  foundBeeNumbers.clear();

  bees.forEach(bee => {
    bee.classList.remove("found");
  });

  beeProgress.textContent =
    "Abejitas encontradas: 0 de 8";

  phraseBox.classList.remove("complete");

  phraseBox.textContent =
    "Toca las abejitas para descubrir nuestro mensaje. Cuando encuentres las ocho, aparecerá una sorpresa. 💛";

  finishGarden.hidden = true;

  gift.classList.remove("opened");
  giftCode.value = "";
  codeError.textContent = "";

  noError.textContent = "";
  cryBee.hidden = true;

  animationStarted = false;

  envelope.classList.remove("open");
  finalBee.style.animation = "none";
  finalMessage.classList.remove("show");

  envelopeHint.textContent =
    "La abejita tiene una última sorpresa para ti... 💛";

  openGift.disabled = false;
  openGift.textContent = "Abrir regalo";

  showPage("page1");
});

// =====================================
// INICIO
// =====================================

loadQuestion();