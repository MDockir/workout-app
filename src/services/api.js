export async function getExercises() {
  const response = await fetch("https://wger.de/api/v2/exercise/?language=2");

  const data = await response.json();

  return data.results;
}
