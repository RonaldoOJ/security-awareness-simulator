const titleEl = document.getElementById("title");
const descEl = document.getElementById("description");
const optionsEl = document.getElementById("options");
const levelEl = document.getElementById("level");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

function renderScenario(scenario) {
  titleEl.textContent = scenario.title;
  descEl.textContent = scenario.description;
  levelEl.textContent = `Level ${scenario.level}`;
  optionsEl.innerHTML = "";

  scenario.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.text;
    btn.onclick = () => {
      answer(opt.correct);
      updateUI();
    };
    optionsEl.appendChild(btn);
  });
}

function updateUI() {
  const scenario = getNextScenario();
  if (!scenario) {
    titleEl.textContent = "Training Complete";
    descEl.textContent = "Final Score: " + state.score;
    optionsEl.innerHTML = "";
    return;
  }

  renderScenario(scenario);
  scoreEl.textContent = `Score: ${state.score}`;
  progressEl.textContent = `Scenario ${state.index + 1}`;
}
