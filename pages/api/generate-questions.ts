import type { NextApiRequest, NextApiResponse } from "next";
import { mockQuestions } from "../../data/mock";

interface ResponseData {
    questions?: string[];
    error?: string;
}

/**
 * POST /api/generate-questions
 * Body: { prompt: string }
 * Returns: { questions: string[] }
 *
 * Falls back to mock data when OPENAI_API_KEY is not set.
 */
export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<ResponseData>
) {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST");
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    const { prompt } = req.body ?? {};
    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res.status(400).json({ error: "Prompt is required and must be a non-empty string." });
    }

    // No API key → return realistic mock questions
    if (!process.env.OPENAI_API_KEY) {
        return res.status(200).json({ questions: mockQuestions });
    }

    try {
        const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content:
                            "You are a survey question generator. When given a topic, output exactly 5 clear and concise survey questions in the same language as the topic. Format: one question per line, no numbering, no extra explanation.",
                    },
                    {
                        role: "user",
                        content: prompt.trim(),
                    },
                ],
                temperature: 0.7,
                max_tokens: 512,
            }),
        });

        if (!openaiRes.ok) {
            const errorBody = await openaiRes.text();
            console.error("[generate-questions] OpenAI error:", errorBody);
            return res.status(502).json({ error: "Failed to reach OpenAI API." });
        }

        const json = await openaiRes.json();
        const raw: string = json.choices?.[0]?.message?.content ?? "";

        const questions = raw
            .split("\n")
            .map((line: string) => line.replace(/^\d+[\).\s]+/, "").trim())
            .filter(Boolean)
            .slice(0, 10); // cap at 10 for safety

        return res.status(200).json({ questions });
    } catch (err) {
        console.error("[generate-questions] Unexpected error:", err);
        return res.status(500).json({ error: "An unexpected error occurred. Please try again." });
    }
}
