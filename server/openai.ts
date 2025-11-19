import OpenAI from "openai";
import pLimit from "p-limit";
import pRetry from "p-retry";

// This is using Replit's AI Integrations service, which provides OpenAI-compatible API access without requiring your own OpenAI API key.
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

function isRateLimitError(error: any): boolean {
  const errorMsg = error?.message || String(error);
  return (
    errorMsg.includes("429") ||
    errorMsg.includes("RATELIMIT_EXCEEDED") ||
    errorMsg.toLowerCase().includes("quota") ||
    errorMsg.toLowerCase().includes("rate limit")
  );
}

export async function generateConsultantInsights(data: {
  gaps: Array<{
    type: string;
    severity: string;
    title: string;
    description: string;
  }>;
  maturity: string;
  categories: string[];
}): Promise<string> {
  const prompt = `You are a Principal Solutions Architect specializing in industrial digital transformation.

Assessment Data:
- Cultural Maturity: ${data.maturity}
- Selected Categories: ${data.categories.join(", ")}
- Identified Gaps: ${data.gaps.length}

Key Gaps:
${data.gaps.map((g, i) => `${i + 1}. ${g.title} (${g.severity} priority): ${g.description}`).join("\n")}

Provide a concise, executive-level summary (3-4 paragraphs) that:
1. Highlights the most critical findings
2. Explains the business impact of these gaps
3. Recommends immediate next steps
4. Positions MaintainX as the integration layer to bridge these gaps

Keep it professional, consultative, and actionable. Focus on ROI and strategic value.`;

  try {
    const response = await pRetry(
      async () => {
        try {
          const completion = await openai.chat.completions.create({
            model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
            messages: [{ role: "user", content: prompt }],
            max_completion_tokens: 1000,
          });
          return completion.choices[0]?.message?.content || "";
        } catch (error: any) {
          if (isRateLimitError(error)) {
            throw error;
          }
          throw new pRetry.AbortError(error);
        }
      },
      {
        retries: 7,
        minTimeout: 2000,
        maxTimeout: 128000,
        factor: 2,
      }
    );
    
    return response;
  } catch (error) {
    console.error("Error generating AI insights:", error);
    return "Based on your assessment, we've identified several critical integration opportunities. MaintainX can serve as a unified platform to bridge the gaps between your existing systems, enabling real-time visibility and seamless data flow across all ISA-95 levels.";
  }
}
