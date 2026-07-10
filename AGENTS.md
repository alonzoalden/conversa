# AGENTS.md

## Product

Conversa is a voice-first simulation environment for practicing high-stakes professional conversations.

The initial product focuses on software engineering interviews inside a remote meeting environment.

The live conversation is the core product. Scoring and coaching occur after the conversation.

The long-term direction includes multi-participant professional meeting simulations, but the first MVP remains one user and one AI interviewer.

## Product Promise

> Walk into the room before the real meeting happens.

Conversa should feel like entering a situation, not opening a generic chatbot.

## Source Of Truth

Before making product, architecture, or implementation decisions, read:

- `README.md`
- `docs/product-spec.md`
- `docs/decisions.md`

Read `docs/open-questions.md` only if it exists and the task touches an unresolved decision.

Do not require unrelated historical documents before making a scoped change.

When product behavior or architecture changes:

- Update `docs/product-spec.md` when the durable product definition changes.
- Update `docs/decisions.md` when a consequential decision is made.
- Update `README.md` when setup, commands, environment variables, or working behavior changes.

## Product Priorities

When tradeoffs arise, prioritize:

1. Natural conversational flow
2. Low perceived latency
3. Reliable microphone and audio behavior
4. Consistent participant behavior
5. Realistic conversational pressure
6. Useful post-session coaching
7. Progress tracking
8. Visual polish
9. Additional features

Do not optimize scoring at the expense of the live conversation.

## Competitive Principle

ChatGPT already provides excellent general voice conversation.

Conversa must provide value through:

- Designed situations
- Controlled participant behavior
- Remote-meeting realism
- Repeatable practice
- Evidence-based evaluation
- Targeted retry
- Longitudinal improvement
- Eventual multi-participant simulation

Do not build a generic voice-chat wrapper.

Before adding a feature, identify what simulation, practice, evaluation, or retry behavior it enables.

## MVP Scope

The MVP includes:

- One software engineering interview scenario
- One user
- One AI interviewer
- Three interviewer behavior presets
- Remote meeting room
- Browser microphone input
- Spoken AI output
- Natural multi-turn conversation
- Interruption support
- Transcript capture
- Session completion
- Post-session rubric feedback
- Transcript-based evidence
- One retry focus
- Immediate retry

## Out Of Scope

Do not add these without explicit approval:

- Authentication
- User accounts
- Payments
- Database
- ORM
- Teams or organizations
- Public scenario marketplace
- Resume ingestion
- Job-board integrations
- Phone calling
- Photorealistic AI video
- Lip synchronization
- Emotion detection
- Facial analysis
- Accent scoring
- Body-language scoring
- Production deployment infrastructure
- Fine-tuning
- Complex analytics
- Multi-participant meetings
- Native mobile applications
- User background segmentation

## Required Stack

Frontend:

- React
- Next.js
- TypeScript
- App Router

Backend:

- NestJS
- TypeScript

AI:

- OpenAI Realtime API for live speech interaction
- Current recommended OpenAI structured-output API for post-session evaluation

Transport:

- WebRTC for browser realtime audio when supported by current OpenAI documentation

## Architecture Rules

- Keep the permanent OpenAI API key server-side.
- Keep trusted scenario and persona instructions server-side.
- Validate scenario and persona identifiers.
- Prefer the current documented browser Realtime connection flow.
- Do not proxy every audio frame through NestJS without a demonstrated reason.
- Keep provider model identifiers configurable through environment variables.
- Verify current OpenAI documentation before implementing API schemas or selecting models.
- Do not create a broad multi-provider abstraction for the MVP.
- Keep shared contracts typed and small.
- Do not add infrastructure before it is required.

## Conversation Rules

During a live session:

- Keep the AI participant in character.
- Do not provide coaching.
- Do not expose scores.
- Prefer concise spoken responses.
- Ask one primary question at a time.
- Preserve relevant context across turns.
- Respond naturally to interruptions.
- Tolerate reasonable thinking pauses.
- Avoid constant praise.
- Avoid repeating the user’s answer unnecessarily.
- Make follow-ups depend on what the user actually said.

## Persona Rules

Define participants through:

- Professional role
- Knowledge
- Authority
- Goals
- Concerns
- Communication behavior
- Behavioral triggers

Do not rely only on labels such as difficult, junior, negligent, or interrupter.

Translate those concepts into observable behavior.

Do not derive participant behavior from demographic stereotypes.

## Evaluation Rules

- Evaluate only after the session ends.
- Keep evaluation separate from roleplay.
- Cite transcript evidence.
- Use transparent rubric dimensions.
- Distinguish observation from interpretation.
- Do not equate confidence with correctness.
- Do not reward verbosity by default.
- Do not penalize accents, dialects, speech differences, thoughtful pauses, or transcription errors.
- Do not penalize appropriate clarifying questions.
- Return one concrete primary retry focus.

## Privacy Rules

- Never commit secrets.
- Do not log raw audio.
- Do not persist raw audio by default.
- Do not persist video by default.
- Avoid logging complete transcripts.
- Do not commit real private conversations as fixtures.
- Anonymize research material.
- Make microphone, camera, and transcript behavior understandable to the user.

## Engineering Workflow

- Inspect existing code before choosing a pattern.
- Prefer framework conventions.
- Keep changes small and reviewable.
- Build vertical product slices.
- Avoid unnecessary dependencies.
- Keep domain logic testable.
- Use generators when they match the selected framework and repository structure.
- Run affected tests, type checks, lint checks, and builds when available.
- Report checks that could not be run.
- Preserve unrelated user work.
- Do not refactor unrelated modules.
- Do not delete user work.
- Do not create large architecture changes without updating documentation first.

## Frontend Requirements

- Build the usable product experience, not a marketing landing page.
- Use familiar meeting controls and icons.
- Keep End Session easy to find.
- Make permission, connection, listening, speaking, ending, evaluating, and error states clear.
- Keep participant tiles and controls dimensionally stable.
- Do not copy Zoom branding or exact trade dress.
- Keep camera optional.
- Do not analyze appearance or emotion.
- Verify responsive behavior on desktop and mobile-sized viewports.
- Manually verify microphone and audio behavior in a supported browser.

## Testing Priorities

Prioritize tests for:

- Session-state transitions
- Scenario validation
- Persona composition
- Prompt construction
- Evaluation parsing
- API errors
- Start and end behavior
- Retry behavior

Do not call paid external APIs in routine automated tests.

Use a fake provider boundary for automated tests and perform separate manual Realtime verification.

## Implementation Discipline

The first meaningful milestone is:

> One spoken user turn produces one relevant spoken interviewer response inside the meeting room.

The first complete vertical slice is:

> Briefing → device check → meeting → multi-turn conversation → end → feedback → retry.

Do not build the whole platform before proving this loop.

