import { buildIndexFromText, solve } from "./solver.js";

function requiredNode<T extends Element>(selector: string): T {
  const node = document.querySelector<T>(selector);

  if (!node) {
    throw new Error(`App bootstrap failed: missing node ${selector}`);
  }

  return node;
}

const form = requiredNode<HTMLFormElement>("[data-form]");
const input = requiredNode<HTMLInputElement>("[data-letters]");
const status = requiredNode<HTMLElement>("[data-status]");
const results = requiredNode<HTMLElement>("[data-results]");
const stats = requiredNode<HTMLElement>("[data-stats]");

let indexPromise: Promise<Map<string, string[]>> | null = null;

async function loadIndex(): Promise<Map<string, string[]>> {
  if (!indexPromise) {
    indexPromise = fetch("./data/words.txt")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Dictionary failed to load (${response.status}).`);
        }

        return response.text();
      })
      .then((text) => buildIndexFromText(text));
  }

  return indexPromise;
}

function renderWords(words: string[]) {
  if (words.length === 0) {
    results.innerHTML = '<li class="empty">No matches yet. Try another mix.</li>';
    stats.textContent = "0 matches";
    return;
  }

  results.innerHTML = words
    .map((word) => `<li class="result-pill">${word}</li>`)
    .join("");
  stats.textContent = `${words.length} matches`;
}

async function handleSolve(event?: SubmitEvent) {
  event?.preventDefault();

  const letters = input.value.trim();
  if (!letters) {
    status.textContent = "Enter up to 6 letters to search.";
    renderWords([]);
    return;
  }

  status.textContent = "Loading dictionary...";

  try {
    const index = await loadIndex();
    const words = solve(letters, index);

    status.textContent = words.length
      ? "Matches are sorted longest to shortest."
      : "No matches found for that set of letters.";
    renderWords(words);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong.";
    status.textContent = message;
    renderWords([]);
  }
}

form.addEventListener("submit", (event) => {
  void handleSolve(event);
});

void loadIndex()
  .then(() => {
    status.textContent = "Dictionary ready. Enter letters to solve.";
  })
  .catch((error: unknown) => {
    const message =
      error instanceof Error ? error.message : "Dictionary failed to load.";
    status.textContent = message;
  });
