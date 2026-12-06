# Anshika's AI Chat

A ChatGPT-style chat app with threaded conversations and streaming AI responses, built with Next.js and the Vercel AI SDK.

🔗 **Live Demo:** [ai-bot-orcin-two.vercel.app](https://ai-bot-orcin-two.vercel.app/)

> Note: the demo uses the Gemini API free tier, so replies may occasionally be slow when Google's servers are busy.

## Features
- Streaming responses from Google Gemini, shown as they are generated
- Threaded conversations with a thread list sidebar
- Markdown rendering for AI replies
- Clean, animated, responsive UI

## Tech Stack
- Next.js, React, TypeScript
- Vercel AI SDK with Google Gemini
- assistant-ui for the chat interface
- Tailwind CSS, Radix UI, Framer Motion
- Deployed on Vercel

## How It Works
The chat UI sends messages to a server-side API route (`/api/chat`). The route calls Gemini through the Vercel AI SDK and streams the reply back to the browser. The API key stays on the server in an environment variable and is never exposed to the client.

## Getting Started

1. Clone the repo and open the project folder:
```
git clone https://github.com/anshikavarshney09/AI-BOT.git
cd AI-BOT/anshika-bot
```

2. Install dependencies:
```
npm install
```

3. Create a `.env.local` file in the project folder and add your Gemini API key (get one free at aistudio.google.com):
```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

4. Start the dev server:
```
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment
The app is deployed on Vercel. Set `GOOGLE_GENERATIVE_AI_API_KEY` in the project's environment variables.This is the [assistant-ui](https://github.com/Yonom/assistant-ui) starter project.

## Getting Started

First, add your OpenAI API key to `.env.local` file:

```
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
