// Rule-based theme ideas: picks a style from the mood, then adjusts for budget and colours.
const STYLES = [
  { words: ["romantic", "elegant", "formal", "classy"], name: "Ivory & gold soiree", decorations: "Candles, florals, draped fabric", dress_code: "Formal / cocktail", cake: "Tiered vanilla with edible flowers", music: "Jazz and soft acoustic" },
  { words: ["cozy", "cosy", "calm", "warm"], name: "Cozy fairy-light evening", decorations: "Fairy lights, cushions, jar candles", dress_code: "Smart casual", cake: "Chocolate cake with berries", music: "Acoustic covers" },
  { words: ["fun", "playful", "happy", "bright"], name: "Confetti colour party", decorations: "Balloon arch, streamers, photo corner", dress_code: "Bright colours", cake: "Funfetti layer cake", music: "Pop and dance hits" },
  { words: ["rustic", "natural", "garden", "boho"], name: "Garden picnic gathering", decorations: "Wildflowers, wooden crates, linen", dress_code: "Light and relaxed", cake: "Carrot cake with cream cheese", music: "Folk and indie" },
];
const DEFAULT_STYLE = { name: "Classic celebration", decorations: "Flowers, table runners, string lights", dress_code: "Smart casual", cake: "Butterscotch cake", music: "A mix of guest favourites" };

export function buildIdea({ event_type, budget, mood, setting, colours }) {
  const wanted = mood.trim().toLowerCase();
  const style = STYLES.find((s) => s.words.some((w) => wanted.includes(w))) ?? DEFAULT_STYLE;

  const amount = Number(budget.replace(/[^\d.]/g, ""));
  const limit = budget.includes("$") ? 500 : 20000; // dollars, otherwise rupees
  const isSmall = amount > 0 && amount < limit;

  return {
    title: isSmall ? `DIY ${style.name}` : style.name,
    event_type: event_type.trim(),
    colours: colours.trim(),
    setting: setting.trim(),
    decorations: isSmall ? `Handmade: ${style.decorations.toLowerCase()}` : style.decorations,
    dress_code: style.dress_code,
    cake: style.cake,
    music: style.music,
  };
}
