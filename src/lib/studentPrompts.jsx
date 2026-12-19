// Prompts for students' own flashcards, made from key points they have checked.
// The generate-cards server function (supabase/functions/generate-cards/index.ts) has the same
// prompts: keep the two in step.

/** Kept the same in both prompts: what "important in the long run" means. */
const LONG_RUN =
    "Focus on what matters in the long run: the core concepts, definitions, relationships between ideas, and key formulas with when to use them, the things needed to understand later topics. Leave out trivia, one-off numbers, page layout and exact wording.";

export const STUDENT_POINTS_PROMPT = [
    "List the key points of these study notes: the ideas, facts, definitions and formulas a student should still remember long after the exam.",
    LONG_RUN,
    "Leave out minor details and examples unless they are the point. Give at most {max} points, the most important first.",
    "Each point is one short sentence in your own words. Write maths in LaTeX between $ signs.",
    "Reply with the points only, one per line, in this format: <point>...</point>",
    "",
    "Notes:",
    "{notes}"
].join("\n");

/** Cards covering the points: at least one each (`onePerPoint`: exactly one each, in order, for points found missing). */
export function studentCardsPrompt(topic, points, notes, rule, onePerPoint) {
    return [
        onePerPoint ? `Write one flashcard for each key point below, about "${topic}", based only on the notes. Reply with exactly one card per point, in the same order as the points.` : `Write flashcards about "${topic}" that together cover every key point below, based only on the notes. Write at least one card for each point, and two or three when a point has several parts.`,
        "Ask about understanding that lasts: why and how, what a term means, how ideas connect, when a formula applies. Do not ask about trivia or exact wording.",
        "Each card tests one idea. The question makes sense on its own. The answer is short and supported by the notes.",
        "Write maths in LaTeX between $ signs.",
        "Reply with the cards only, in this format: <card><front>question</front><back>answer</back><source>...</source></card>",
        rule,
        "",
        "Key points:",
        ...points.map((p, i)=>`${i + 1}. ${p}`),
        "",
        "Notes:",
        notes
    ].join("\n");
}
