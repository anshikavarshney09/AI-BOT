import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({
    model: google("gemini-3.5-flash-lite"),
    messages: convertToModelMessages(messages),
    maxRetries: 1,
  });
  return result.toUIMessageStreamResponse({
    onError: (error) => String(error),
  });
}
