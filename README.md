# Conversa

Conversa is a voice-first simulation environment for practicing high-stakes professional conversations. The initial MVP places a software engineer inside a one-to-one remote interview with an AI participant, then provides evidence-based coaching and a focused retry.

## Stack

- Next.js, React, TypeScript, and the App Router
- NestJS and TypeScript
- OpenAI Realtime API over browser WebRTC
- OpenAI Responses API Structured Outputs for post-session evaluation
- npm workspaces with shared contracts in `packages/contracts`

## Current state

The first vertical slice is implemented: scenario briefing, a microphone and optional self-view check, an original remote meeting room, one technical-decision scenario, three interviewer behavior presets, server-authorized Realtime sessions, interruption-aware turn taking, captions and transcript capture, post-session evidence review, and focused retry. A real voice check requires an OpenAI API key, microphone permission, and a supported browser.

## Requirements

- Node.js 20+
- npm 10+
- An OpenAI API key with Realtime and Responses API access

## Setup

```bash
npm install
cp apps/api/.env.example apps/api/.env
npm run dev
```

Open `http://localhost:3000`. The API runs at `http://localhost:4000`.

## Commands

```bash
npm run dev        # Run the contracts watcher, API, and web application
npm run build      # Build all workspaces
npm run test       # Run automated tests without paid API calls
npm run typecheck  # Check TypeScript across all workspaces
```

## Environment variables

Set these in `apps/api/.env`:

- `OPENAI_API_KEY` — required for live voice and evaluation; server-only
- `OPENAI_REALTIME_MODEL` — optional; defaults to `gpt-realtime-2.1`
- `OPENAI_TRANSCRIPTION_MODEL` — optional; defaults to `gpt-4o-mini-transcribe`
- `OPENAI_REALTIME_VOICE` — optional; defaults to `marin`
- `OPENAI_EVALUATION_MODEL` — optional; defaults to `gpt-5.6`
- `WEB_ORIGIN` — optional; defaults to `http://localhost:3000`
- `PORT` — optional; defaults to `4000`

The browser receives only a short-lived Realtime client secret. Never place `OPENAI_API_KEY` in a `NEXT_PUBLIC_` variable.

## Manual voice check

1. Start both applications and review the scenario briefing.
2. Complete the device check and allow microphone access.
3. Join the room and wait for the interviewer’s spoken opening question.
4. Speak for multiple turns; interrupt one response to verify turn taking.
5. Mute and unmute, then confirm the session timer and participant state remain stable.
6. End while the AI is speaking and confirm audio stops.
7. Confirm review evidence points to transcript moments and retry preserves the scenario and focus.

The full product boundary is in [docs/product-spec.md](docs/product-spec.md). Consequential implementation choices are recorded in [docs/decisions.md](docs/decisions.md).
