export function formatChoices(choices) {
  return choices.map((c, i) => `${String.fromCharCode(65 + i)}) ${c}`).join("\n");
}