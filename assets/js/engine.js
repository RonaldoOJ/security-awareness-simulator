let state = {
  level: 1,
  score: 0,
  index: 0
};

function getNextScenario() {
  const filtered = scenarios.filter(s => s.level === state.level);
  if (!filtered.length) return null;
  return filtered[state.index % filtered.length];
}

function answer(correct) {
  if (correct) {
    state.score += state.level * 100;
    if (state.level < 5) state.level++;
  } else {
    state.score -= 50;
    if (state.level > 1) state.level--;
  }
  state.index++;
}
