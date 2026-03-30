import OpenAI from "openai";

const parseJson = (content) => {
  try {
    return JSON.parse(content);
  } catch {
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("AI response was not valid JSON");
    }
    return JSON.parse(jsonMatch[0]);
  }
};

export const callOpenAIForJson = async (prompt) => {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    temperature: 0.3,
    messages: [
      {
        role: "system",
        content:
          "You produce concise, enterprise-grade SDLC outputs and always return strict JSON only."
      },
      { role: "user", content: prompt }
    ],
    response_format: { type: "json_object" }
  });

  return parseJson(response.choices[0].message.content || "{}");
};
