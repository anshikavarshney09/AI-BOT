import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({
    model: google("gemini-4-hydrogen"),
    messages: convertToModelMessages(messages),
    maxRetries: 1,
    abortSignal: AbortSignal.timeout(25000),
  });
  return result.toUIMessageStreamResponse({
    onError: (error) => String(error),
  });
}
