function getFinalLevel(score) {
  if (score > 800) return "Advanced";
  if (score > 400) return "Intermediate";
  return "Basic";
}
