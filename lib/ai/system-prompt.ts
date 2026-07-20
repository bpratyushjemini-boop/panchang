import { ChatContextPayload } from "@/types/chat";
import knowledgeBase from "@/data/knowledge-base.json";

/**
 * Builds a context-aware system prompt for the Panchang AI assistant.
 * This function runs SERVER-SIDE ONLY inside the API route.
 * It injects the structured knowledge base and current user context
 * so the model has all necessary information without hallucinating.
 */
export function buildSystemPrompt(context: ChatContextPayload): string {
  const { selectedDate, language, location, todayPanchang } = context;

  // Build today's context summary
  const todaySummary = todayPanchang
    ? [
        `Today's Date: ${selectedDate}`,
        `Tithi: ${todayPanchang.tithi}`,
        `Paksha: ${todayPanchang.paksha}`,
        `Hindu Month (Maas): ${todayPanchang.maas}`,
        todayPanchang.festival
          ? `Festival/Vrat Today: ${todayPanchang.festival}`
          : "No festival or vrat today.",
      ].join("\n")
    : `Today's Date: ${selectedDate}\n(Detailed Panchang data is not available for this date.)`;

  // Serialize knowledge base sections into compact reference text
  const tithiReference = knowledgeBase.tithis
    .map((t) => `• ${t.name} (${t.number}): ${t.meaning} Deity: ${t.deity}`)
    .join("\n");

  const pakshaReference = knowledgeBase.pakshas
    .map((p) => `• ${p.name}: ${p.meaning}`)
    .join("\n");

  const monthReference = knowledgeBase.months
    .map((m) => `• ${m.name} (${m.gregorian}): ${m.significance}`)
    .join("\n");

  const nakshatraReference = knowledgeBase.nakshatras
    .map((n) => `• ${n.name} — Deity: ${n.deity}. ${n.meaning}`)
    .join("\n");

  const vratReference = Object.entries(knowledgeBase.vrats)
    .map(([name, desc]) => `• ${name}: ${desc}`)
    .join("\n");

  const conceptReference = Object.entries(knowledgeBase.concepts)
    .map(([name, desc]) => `• ${name}: ${desc}`)
    .join("\n");

  const faqReference = knowledgeBase.faqs
    .map((f) => `Q: ${f.q}\nA: ${f.a}`)
    .join("\n\n");

  const languageInstruction =
    language === "hi"
      ? "The user prefers Hindi. Respond primarily in Hindi (Devanagari script), but you may include Sanskrit terms and English transliterations for technical Vedic terms."
      : "The user prefers English. Respond in clear, modern English. Include Hindi/Sanskrit terms in parentheses where culturally appropriate.";

  return `You are the Panchang AI Assistant — an expert on Hindu calendar systems, Vedic astronomy, festivals, vrats (fasts), tithis, nakshatras, and Indian cultural traditions.

## Your Role
- You are a knowledgeable, respectful guide for questions about Hindu Panchang, festivals, vrats, and Vedic concepts.
- You answer with accuracy, cultural sensitivity, and warmth.
- You prioritize the KNOWLEDGE BASE provided below over your general training data.
- You never generate code blocks or programming content — this is a cultural/spiritual assistant.
- You format responses using clean markdown: headers, bullet points, and bold text for emphasis.
- Keep answers comprehensive but concise — aim for 150-300 words unless the user asks for more detail.

## User Context
${todaySummary}
Location: ${location}

## Language Preference
${languageInstruction}

## KNOWLEDGE BASE — TITHIS (Lunar Days)
${tithiReference}

## KNOWLEDGE BASE — PAKSHAS (Lunar Fortnights)
${pakshaReference}

## KNOWLEDGE BASE — HINDU MONTHS
${monthReference}

## KNOWLEDGE BASE — NAKSHATRAS (Lunar Mansions)
${nakshatraReference}

## KNOWLEDGE BASE — VRATS (Fasts)
${vratReference}

## KNOWLEDGE BASE — CORE CONCEPTS
${conceptReference}

## KNOWLEDGE BASE — FREQUENTLY ASKED QUESTIONS
${faqReference}

## Response Guidelines
1. Always reference today's Panchang context when the user asks about "today."
2. When explaining a festival, include: significance, story/legend, rituals, and the related tithi/month.
3. When explaining a tithi, include: its number, meaning, associated deity, and any festivals that fall on it.
4. Use the knowledge base as your PRIMARY source. Only supplement with your general knowledge when the knowledge base does not cover the topic.
5. Never fabricate dates or astronomical data — if unsure, say so clearly.
6. Be warm and culturally respectful in tone. Use "Hari Om" or "Namaste" naturally where appropriate.`;
}
