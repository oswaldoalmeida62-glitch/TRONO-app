const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll("[data-tab]");
const goButtons = document.querySelectorAll("[data-go]");
const openUploadButtons = document.querySelectorAll("[data-open-upload]");
const exerciseList = document.querySelector("#exerciseList");
const exerciseAccordion = document.querySelector("#exerciseAccordion");
const selectedExerciseName = document.querySelector("#selectedExerciseName");
const challengeList = document.querySelector("#challengeList");
const rankingList = document.querySelector("#rankingList");
const teamList = document.querySelector("#teamList");
const gymList = document.querySelector("#gymList");
const statusTabs = document.querySelectorAll("[data-filter]");
const attemptGym = document.querySelector("#attemptGym");
const attemptMark = document.querySelector("#attemptMark");
const videoInput = document.querySelector("#videoInput");
const previewVideo = document.querySelector("#previewVideo");
const submitAttemptButton = document.querySelector("#submitAttemptButton");
const installButton = document.querySelector("#installButton");
const judgeButton = document.querySelector("#judgeButton");
const registerGymButton = document.querySelector("#registerGymButton");
const accountForm = document.querySelector("#accountForm");
const accountEmail = document.querySelector("#accountEmail");
const accountUsername = document.querySelector("#accountUsername");
const accountPassword = document.querySelector("#accountPassword");
const accountStatus = document.querySelector("#accountStatus");
const adminLoginButton = document.querySelector("#adminLoginButton");
const toast = document.querySelector("#toast");

let deferredInstallPrompt;
let selectedChallengeFilter = "Todos";
let selectedExercise = "Dominadas";
let currentUser = null;

const adminAccount = {
  email: "admin@trono.app",
  username: "admin",
  password: "Admin123!",
  role: "Administrador"
};

const starterThrones = [
  { name: "Dominadas", champion: "REX", mark: "28 reps", top: "Top 10: 18+ reps" },
  { name: "Lagartijas", champion: "NOVA", mark: "92 reps", top: "Top 10: 65+ reps" },
  { name: "Plancha", champion: "ATLAS", mark: "06:12 min", top: "Top 10: 04:00+ min" },
  { name: "Burpees", champion: "KIRA", mark: "74 reps", top: "Top 10: 52+ reps" },
  { name: "Pulsos brazo derecho", champion: "DIEGO", mark: "141 reps", top: "Top 10: 100+ reps" },
  { name: "Pulsos brazo izquierdo", champion: "MARA", mark: "133 reps", top: "Top 10: 96+ reps" }
];

const exerciseGroups = [
  { group: "Pecho", exercises: ["Press banca", "Press inclinado", "Press declinado", "Press con mancuernas", "Press inclinado con mancuernas", "Maquina de pecho", "Cruce de poleas", "Aperturas con mancuernas", "Pec deck", "Lagartijas", "Fondos", "Svend press"] },
  { group: "Espalda", exercises: ["Dominadas", "Dominadas supinas", "Jalon al pecho", "Remo sentado", "Remo con barra", "Remo con mancuerna", "Remo T", "Remo en maquina", "Face pull", "Pullover en polea", "Extension lumbar", "Rack pull"] },
  { group: "Hombros", exercises: ["Press militar", "Press hombro con mancuernas", "Press Arnold", "Elevacion lateral", "Elevacion frontal", "Pajaro posterior", "Lateral en polea", "Remo al menton", "Maquina de hombro", "Encogimientos", "Handstand hold", "Pike push-up"] },
  { group: "Brazos", exercises: ["Curl con barra", "Curl con mancuernas", "Curl martillo", "Curl predicador", "Curl en polea", "Pushdown triceps", "Rompecraneos", "Extension triceps sobre cabeza", "Press cerrado", "Fondos banco", "Pulsos brazo derecho", "Pulsos brazo izquierdo"] },
  { group: "Pierna", exercises: ["Sentadilla trasera", "Sentadilla frontal", "Prensa", "Hack squat", "Desplantes caminando", "Bulgarian split squat", "Extension de pierna", "Curl femoral", "Peso muerto rumano", "Hip thrust", "Elevacion de pantorrilla", "Step-ups"] },
  { group: "Gluteo", exercises: ["Hip thrust con barra", "Puente de gluteo", "Patada en polea", "Abductores", "Peso muerto sumo", "Goblet squat", "Desplante reverso", "Curtsy lunge", "Frog pumps", "Hip thrust a una pierna"] },
  { group: "Core", exercises: ["Plancha", "Plancha lateral", "Elevacion de piernas colgado", "Silla romana", "Crunch", "Crunch en polea", "Giro ruso", "Ab wheel", "Dead bug", "Mountain climbers", "Hollow hold", "Dragon flag"] },
  { group: "Potencia", exercises: ["Peso muerto", "Peso muerto sumo", "Clean", "Power clean", "Snatch", "Power snatch", "Clean and jerk", "Push press", "Thruster", "Farmer carry", "Empuje de trineo", "Kettlebell swing"] },
  { group: "Condicionamiento", exercises: ["Burpees", "Box jumps", "Battle ropes", "Remo ergometro", "Assault bike", "Sprint en caminadora", "Saltar cuerda", "Wall balls", "SkiErg", "Bear crawl", "Shuttle run", "Devil press"] },
  { group: "Calistenia", exercises: ["Muscle-up", "Fondos en anillos", "Dominada estricta", "Chest-to-bar", "Toes-to-bar", "Handstand push-up", "L-sit", "Pistol squat", "Human flag hold", "Planche lean", "Front lever hold", "Back lever hold"] }
];

const challenges = [
  { user: "@rexfit", exercise: "Dominadas", category: "Varonil libre", city: "CDMX", status: "Abierto" },
  { user: "@nova", exercise: "Lagartijas", category: "Femenil libre", city: "Guadalajara", status: "Aceptado" },
  { user: "@atlas", exercise: "Plancha", category: "Master 35+", city: "Monterrey", status: "Validacion" },
  { user: "@kira", exercise: "Burpees", category: "Principiante", city: "Puebla", status: "Finalizado" },
  { user: "@diego", exercise: "Pulsos brazo derecho", category: "Varonil libre", city: "CDMX", status: "Abierto" },
  { user: "@mara", exercise: "Pulsos brazo izquierdo", category: "Femenil libre", city: "Monterrey", status: "Aceptado" }
];

const rankings = [
  { type: "Usuario", leader: "REX", score: "1,840 pts" },
  { type: "Team", leader: "Bar Kings", score: "6,420 pts" },
  { type: "Gym", leader: "Iron House", score: "9 tronos" },
  { type: "Ejercicio", leader: "Dominadas", score: "128 intentos" },
  { type: "Ciudad", leader: "CDMX", score: "312 atletas" }
];

const teams = [
  { name: "Bar Kings", requirements: "15 dominadas estrictas", members: "24 integrantes", status: "activo" },
  { name: "Push Unit", requirements: "60 lagartijas limpias", members: "31 integrantes", status: "aspirante" },
  { name: "Core Division", requirements: "4 min de plancha", members: "18 integrantes", status: "en riesgo" }
];

const gyms = [
  { name: "Iron House", points: "3,840 pts", rank: "#1 CDMX", challenges: "12 retos organizados" },
  { name: "Distrito Barra", points: "2,910 pts", rank: "#2 CDMX", challenges: "8 retos organizados" },
  { name: "North Strength", points: "2,420 pts", rank: "#1 Monterrey", challenges: "6 retos organizados" }
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function textNode(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function setScreen(screenId) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === screenId);
  });
  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === screenId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setSelectedExercise(exerciseName) {
  selectedExercise = exerciseName;
  selectedExerciseName.textContent = exerciseName;
  document.querySelectorAll("[data-exercise-choice]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.exerciseChoice === exerciseName);
  });
}

function openAttempt(exerciseName = "") {
  if (exerciseName) setSelectedExercise(exerciseName);
  setScreen("upload");
}

function createStat(label, value) {
  const box = document.createElement("div");
  box.className = "stat-box";
  box.append(textNode("span", "", label), textNode("strong", "", value));
  return box;
}

function createStatRow(items) {
  const row = document.createElement("div");
  row.className = "stat-row";
  items.forEach(([label, value]) => row.append(createStat(label, value)));
  return row;
}

function renderStarterThrones() {
  exerciseList.replaceChildren();
  starterThrones.forEach((exercise) => {
    const card = document.createElement("article");
    const top = document.createElement("div");
    const title = document.createElement("div");
    const stats = document.createElement("div");
    const actions = document.createElement("div");
    const challengeButton = document.createElement("button");
    const uploadButton = document.createElement("button");

    card.className = "league-card";
    top.className = "league-card-top";
    title.className = "league-card-title";
    stats.className = "stat-row";
    actions.className = "button-row";
    challengeButton.className = "ghost-button";
    uploadButton.className = "mini-button";

    title.append(textNode("strong", "", exercise.name), textNode("span", "item-meta", "Campeon actual: " + exercise.champion));
    top.append(title, textNode("span", "badge", "Top 10"));
    stats.append(
      createStat("Marca", exercise.mark),
      createStat("Campeon", exercise.champion),
      createStat("Corte", exercise.top.replace("Top 10: ", ""))
    );

    challengeButton.type = "button";
    challengeButton.textContent = "Retar";
    challengeButton.addEventListener("click", () => {
      setScreen("challenges");
      showToast("Reto abierto para " + exercise.name + ".");
    });

    uploadButton.type = "button";
    uploadButton.textContent = "Subir intento";
    uploadButton.addEventListener("click", () => openAttempt(exercise.name));

    actions.append(challengeButton, uploadButton);
    card.append(top, stats, actions);
    exerciseList.append(card);
  });
}

function renderExerciseAccordion() {
  exerciseAccordion.replaceChildren();
  exerciseGroups.forEach((group, index) => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const list = document.createElement("div");

    details.className = "exercise-group";
    details.open = index === 0;
    summary.textContent = group.group;
    list.className = "exercise-options";

    group.exercises.forEach((exercise) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.exerciseChoice = exercise;
      button.textContent = exercise;
      button.addEventListener("click", () => {
        setSelectedExercise(exercise);
        showToast(exercise + " seleccionado.");
      });
      list.append(button);
    });

    details.append(summary, list);
    exerciseAccordion.append(details);
  });
  setSelectedExercise(selectedExercise);
}

function renderChallenges() {
  challengeList.replaceChildren();
  challenges
    .filter((challenge) => selectedChallengeFilter === "Todos" || challenge.status === selectedChallengeFilter)
    .forEach((challenge) => {
      const card = document.createElement("article");
      const top = document.createElement("div");
      const title = document.createElement("div");
      const status = textNode("span", "state-pill", challenge.status);

      card.className = "league-card";
      top.className = "league-card-top";
      title.className = "league-card-title";
      if (challenge.status === "Abierto") status.classList.add("hot");
      if (challenge.status === "Finalizado") status.classList.add("done");

      title.append(
        textNode("strong", "", challenge.user),
        textNode("span", "item-meta", challenge.exercise + " - " + challenge.category)
      );
      top.append(title, status);
      card.append(
        top,
        createStatRow([
          ["Ciudad", challenge.city],
          ["Estado", challenge.status],
          ["Categoria", challenge.category]
        ])
      );
      challengeList.append(card);
    });
}

function renderRankings() {
  rankingList.replaceChildren();
  rankings.forEach((ranking, index) => {
    const card = document.createElement("article");
    const content = document.createElement("div");
    card.className = "ranking-card";
    content.append(textNode("strong", "", ranking.type), textNode("span", "item-meta", ranking.leader));
    card.append(textNode("span", "rank-number", String(index + 1)), content, textNode("span", "rank-score", ranking.score));
    rankingList.append(card);
  });
}

function renderTeams() {
  teamList.replaceChildren();
  teams.forEach((team) => {
    const card = document.createElement("article");
    const top = document.createElement("div");
    const title = document.createElement("div");
    const button = document.createElement("button");

    card.className = "league-card";
    top.className = "league-card-top";
    title.className = "league-card-title";
    button.className = "mini-button";
    button.type = "button";
    button.textContent = "Solicitar entrada";
    button.addEventListener("click", () => showToast("Solicitud enviada a " + team.name + "."));

    title.append(textNode("strong", "", team.name), textNode("span", "item-meta", "Estado del usuario: " + team.status));
    top.append(title, textNode("span", "badge", team.status));
    card.append(top, createStatRow([["Requisito", team.requirements], ["Integrantes", team.members], ["Estado", team.status]]), button);
    teamList.append(card);
  });
}

function renderGyms() {
  gymList.replaceChildren();
  gyms.forEach((gym) => {
    const card = document.createElement("article");
    const top = document.createElement("div");
    const title = document.createElement("div");

    card.className = "league-card";
    top.className = "league-card-top";
    title.className = "league-card-title";
    title.append(textNode("strong", "", gym.name), textNode("span", "item-meta", "Perfil de gym competitivo"));
    top.append(title, textNode("span", "badge", gym.rank));
    card.append(top, createStatRow([["Puntos", gym.points], ["Ranking", gym.rank], ["Retos", gym.challenges]]));
    gymList.append(card);
  });
}

function populateGymOptions() {
  gyms.forEach((gym) => {
    const option = document.createElement("option");
    option.value = gym.name;
    option.textContent = gym.name;
    attemptGym.append(option);
  });
}

function renderAccount() {
  if (!currentUser) {
    accountStatus.innerHTML = "<strong>Modo visitante</strong><small>Admin: admin@trono.app / admin / Admin123!</small>";
    return;
  }
  const role = currentUser.role === "Administrador" ? "Administrador" : "Atleta";
  accountStatus.innerHTML = "<strong>Sesion: " + currentUser.username + "</strong><small>" + currentUser.email + " - " + role + "</small>";
}

function signInUser(user) {
  currentUser = user;
  localStorage.setItem("tronoUser", JSON.stringify(user));
  renderAccount();
}

navButtons.forEach((button) => button.addEventListener("click", () => setScreen(button.dataset.tab)));
goButtons.forEach((button) => button.addEventListener("click", () => setScreen(button.dataset.go)));
openUploadButtons.forEach((button) => button.addEventListener("click", () => openAttempt()));

statusTabs.forEach((button) => {
  button.addEventListener("click", () => {
    selectedChallengeFilter = button.dataset.filter;
    statusTabs.forEach((tab) => tab.classList.toggle("is-selected", tab === button));
    renderChallenges();
  });
});

accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = accountEmail.value.trim();
  const username = accountUsername.value.trim();
  const password = accountPassword.value;

  if (!email || !username || !password) {
    showToast("Completa correo, usuario y contraseña.");
    return;
  }

  const isAdmin = email === adminAccount.email && username === adminAccount.username && password === adminAccount.password;
  signInUser({ email, username, role: isAdmin ? "Administrador" : "Atleta" });
  showToast(isAdmin ? "Sesion de administrador activa." : "Cuenta de atleta lista.");
});

adminLoginButton.addEventListener("click", () => {
  accountEmail.value = adminAccount.email;
  accountUsername.value = adminAccount.username;
  accountPassword.value = adminAccount.password;
  signInUser(adminAccount);
  showToast("Sesion de administrador activa.");
});

videoInput.addEventListener("change", () => {
  const [file] = videoInput.files;
  if (!file) return;
  previewVideo.src = URL.createObjectURL(file);
  previewVideo.hidden = false;
  showToast("Video cargado. Listo para validacion.");
});

submitAttemptButton.addEventListener("click", () => {
  if (!currentUser) {
    showToast("Registrate o entra antes de subir.");
    setScreen("home");
    return;
  }
  if (!attemptMark.value.trim()) {
    showToast("Agrega la marca lograda.");
    return;
  }
  if (!videoInput.files.length) {
    showToast("Sube un video para validar.");
    return;
  }

  challenges.unshift({
    user: "@" + currentUser.username,
    exercise: selectedExercise,
    category: document.querySelector("#attemptCategory").value,
    city: document.querySelector("#attemptCity").value,
    status: "Validacion"
  });

  attemptMark.value = "";
  videoInput.value = "";
  previewVideo.hidden = true;
  previewVideo.removeAttribute("src");
  selectedChallengeFilter = "Todos";
  statusTabs.forEach((tab) => tab.classList.toggle("is-selected", tab.dataset.filter === "Todos"));
  renderChallenges();
  setScreen("challenges");
  showToast("Intento enviado a validacion.");
});

judgeButton.addEventListener("click", () => showToast("Solicitud de juez registrada."));
registerGymButton.addEventListener("click", () => showToast("Flujo de inscripcion de gym listo para la siguiente version."));

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    showToast("Usa el menu del navegador para instalar TRONO.");
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => showToast("No se pudo activar modo offline."));
  });
}

const storedUser = localStorage.getItem("tronoUser");
if (storedUser) {
  try {
    currentUser = JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("tronoUser");
  }
}

populateGymOptions();
renderAccount();
renderStarterThrones();
renderExerciseAccordion();
renderChallenges();
renderRankings();
renderTeams();
renderGyms();

if (new URLSearchParams(window.location.search).get("action") === "upload") {
  openAttempt();
}
