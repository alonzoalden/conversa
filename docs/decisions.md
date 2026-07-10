# Consequential decisions

## Decision 001: Conversa Replaces The Written-Response MVP

Conversa’s first product experience is a live spoken simulation rather than a textarea response evaluator.

Reason: The core skill is real-time professional conversation.

## Decision 002: Interviews Are The Initial Market

The first scenario family focuses on software engineering interviews.

Reason: The problem is personally understood, easy to test, and naturally supports one-to-one simulation.

## Decision 003: The Long-Term Product Is A Meeting Simulator

Conversa may expand into multi-participant professional meeting simulations.

Reason: The remote meeting environment and group dynamics create differentiation beyond general AI voice chat.

## Decision 004: The MVP Remains One-To-One

The first MVP contains one user and one AI interviewer.

Reason: Realtime voice quality, turn-taking, and useful feedback must work before adding multi-participant orchestration.

## Decision 005: Evaluation Happens After The Session

No live scoring or coaching appears during the simulation.

Reason: Live feedback breaks character and weakens realism.

## Decision 006: Next.js And NestJS Are The Required Application Stack

The frontend uses React with Next.js. The backend uses NestJS.

Reason: This is the explicitly selected stack and creates a clear browser/server security boundary.

## Decision 007: Browser Voice Prefers WebRTC

Use the current documented OpenAI browser Realtime approach, preferring WebRTC where supported.

Reason: Low latency and interruption handling are core product requirements.

## Decision 008: The Permanent OpenAI Key Remains Server-Side

NestJS owns permanent provider credentials and trusted scenario instructions.

Reason: Browser exposure would be insecure and would weaken control over simulation behavior.

## Decision 009: No Database Or Authentication In The First MVP

Session persistence is omitted or kept local until the core loop is validated.

Reason: Accounts and persistence do not prove the central product hypothesis.

## Decision 010: Persona Design Uses Observable Behavior

Participant configuration describes actions, goals, knowledge, and triggers rather than relying on identity labels.

Reason: Behavioral modeling improves controllability and reduces stereotyping.

## Decision 011: Realtime Uses Ephemeral Client Secrets

NestJS mints a short-lived Realtime client secret containing trusted scenario and persona instructions. The browser uses it to establish a direct WebRTC connection to OpenAI.

Reason: This follows the current documented browser flow, protects the permanent key, and avoids adding latency by proxying audio through NestJS.

## Decision 012: Evaluation Uses Structured Outputs

The completed transcript is evaluated with a separate server-side Responses API request and a strict schema.

Reason: Roleplay remains separate from coaching, and the client receives normalized, validated feedback.

## Decision 013: Self-View Is Optional And Off By Default

The device check offers a local camera preview, but joining never requires video and the camera is stopped when leaving the room.

Reason: Self-view can recreate remote-meeting awareness without introducing appearance analysis, unnecessary permission pressure, or video persistence.

## Decision 014: Live Captions Are Hidden By Default

The meeting room provides an on-demand captions drawer while keeping the participant interaction visually central. The transcript becomes prominent during review.

Reason: This preserves meeting realism while retaining an accessibility option and transcript transparency.
