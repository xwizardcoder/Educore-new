import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function POST(req) {
  try {
    const { description } = await req.json();

    if (!description) {
      return Response.json(
        { error: "Description required" },
        { status: 400 }
      );
    }

    const prompt = `
Generate 5 multiple choice questions from this course:

"${description}"

Rules:
- 5 questions
- Each question must have 4 options
- Provide correct answer
- Return ONLY valid JSON

Format:
[
  {
    "question": "string",
    "options": ["A", "B", "C", "D"],
    "answer": "correct option"
  }
]
`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const text = response.text;

    const cleaned = text.replace(/```json|```/g, "").trim();

    let quiz;

    try {
      quiz = JSON.parse(cleaned);
    } catch {
      return Response.json(
        { error: "AI returned invalid JSON" },
        { status: 500 }
      );
    }

    return Response.json({ quiz });

  } catch (err) {
    console.error(err);

    return Response.json(
      { error: "Failed to generate quiz" },
      { status: 500 }
    );
  }
}