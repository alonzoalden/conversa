# 1. Executive Summary

Conversa is a simulation environment for practicing high-stakes professional conversations.

It is initially focused on software engineering interviews conducted in remote meeting environments. The user enters a simulated video-conference room, speaks naturally with an AI interviewer, handles follow-up questions and conversational pressure, ends the session, and receives evidence-based coaching.

The long-term product expands beyond interviews into multi-participant professional simulations such as:

- Interview panels
- System-design meetings
- Product requirement discussions
- Sprint planning
- Architecture disagreements
- Incident reviews
- Stakeholder presentations
- Performance conversations
- Salary negotiations
- Leadership and facilitation practice

The live conversation is the product.

Scores, transcripts, rubrics, progress tracking, and coaching exist to support deliberate practice. They must not interrupt or weaken the realism of the live session.

The central product promise is:

> Walk into the room before the real meeting happens.

An alternative explanatory promise is:

> Practice the conversations that are difficult to practice alone.

---

# 2. Origin And Product Pivot

Conversa comes from an earlier project called Conversation Simulator.

The earlier project explored:

- Written interview answers
- Scenario packs
- Rubrics
- Deterministic scoring
- Improved example responses
- Attempt history
- React and Next.js learning
- Angular-to-React comparisons
- A NestJS evaluation API
- OpenAI-generated feedback

That exploration was useful, but it defined the wrong first product experience.

A textarea-based answer simulator exercises composition. It does not sufficiently exercise:

- Listening
- Real-time recall
- Turn-taking
- Timing
- Concision under pressure
- Recovering from interruptions
- Adapting to another person
- Asking clarifying questions at the right moment
- Reading the direction of a conversation
- Staying composed while speaking
- Entering and influencing a professional room

The pivot is intentional:

> Conversation Simulator was centered on evaluating answers. Conversa is centered on rehearsing situations.

The old work was not a failure. It clarified the domain language, evaluation model, scenario concepts, and desired learning loop. Conversa preserves those useful discoveries while replacing the written-response-first product.

---

# 3. Why Conversa Must Exist

## 3.1 The Competitive Question

The most important product question is:

> Why would someone use Conversa instead of opening ChatGPT Voice and asking it to conduct a mock interview?

This is a real competitive threat.

ChatGPT Voice already provides:

- Natural spoken conversation
- Fast back-and-forth interaction
- Interruption support
- General intelligence
- Follow-up questions
- Memory and personalization in supported experiences
- Feedback when requested
- Custom instructions
- Custom GPT configuration in supported voice modes

A user can already say:

> Act like a skeptical engineering manager. Conduct a frontend interview, challenge vague answers, and give me feedback afterward.

That may be good enough for many users.

If Conversa is only “ChatGPT Voice with an interview prompt,” it is not a compelling independent product.

Official competitive references:

- ChatGPT Voice: https://help.openai.com/en/articles/20001274/
- Custom GPTs: https://help.openai.com/en/articles/8554407-gpts-faq
- Custom Instructions: https://help.openai.com/en/articles/8096356-chatgpt-custom-instructionsIntroducing

These product capabilities will continue changing. Conversa must not depend on temporary ChatGPT limitations for its reason to exist.

## 3.2 The Product Answer

ChatGPT gives the user a conversation.

Conversa gives the user:

- A situation
- A role
- A room
- An objective
- Controlled pressure
- Configurable participants
- Observable performance
- Evidence-based review
- A progression model
- A targeted retry

The core distinction is:

> ChatGPT is someone to practice with. Conversa is the place where practice is designed.

Conversa is not attempting to beat OpenAI at general conversational intelligence. OpenAI supplies foundational intelligence and voice capability.

Conversa owns the surrounding training system:

- Scenario design
- Participant behavior
- Professional context
- Simulation environment
- Difficulty control
- Performance measurement
- Session replay
- Longitudinal progress
- Retry design
- Multi-participant orchestration
- Role-specific coaching

## 3.3 Durable Differentiation

Conversa’s durable value should come from:

1. Realistic professional scenarios
2. Controlled and repeatable participant behavior
3. Remote-meeting environmental pressure
4. Evidence-based evaluation
5. Skill progression across sessions
6. Multi-participant conversation simulation
7. Specialized understanding of professional communication
8. A trusted library of deliberate-practice experiences

The visual meeting-room interface helps communicate the concept, but visual imitation alone is not differentiation.

The product is valuable when the environment changes how the user behaves.

---

# 4. Product Identity

## 4.1 Working Name

**Conversa**

Repository slug:

```text
conversa
```

The name is a working product identity. Trademark, company-name, package-name, domain, social-handle, and app-store availability must be investigated before commercial launch.

Do not delay MVP development for full branding work.

## 4.2 Product Category

Primary category:

> AI-powered professional conversation simulation

Supporting descriptions:

- Deliberate practice for difficult professional conversations
- Remote-work simulation environment
- Conversational performance training
- Interview and meeting rehearsal

Avoid describing Conversa only as:

- A chatbot
- An interview question generator
- A scoring tool
- A speech analyzer
- A ChatGPT wrapper
- A virtual meeting application

## 4.3 Initial Positioning

> Conversa helps software engineers rehearse interviews and difficult professional conversations inside realistic AI-powered meeting simulations.

## 4.4 Long-Term Positioning

> Conversa is a simulation environment for practicing high-stakes human conversations.

---

# 5. Product Principles

## 5.1 The Conversation Is The Product

The live spoken exchange is the primary experience.

Everything else is supporting infrastructure.

When forced to choose, prioritize:

1. Natural conversational flow
2. Low perceived latency
3. Reliable microphone and audio behavior
4. Consistent character behavior
5. Realistic conversational pressure
6. Useful post-session coaching
7. Progress tracking
8. Visual polish
9. Additional features

## 5.2 Enter A Situation, Not A Chat

The user should feel that they are entering a professional situation with expectations, roles, and consequences.

The experience should not begin with an empty chatbot input.

## 5.3 Practice Must Be Repeatable

A useful simulation can be attempted again under similar conditions.

The user should be able to isolate and practice one behavior.

## 5.4 Feedback Must Produce Another Rep

Feedback is successful when it helps the user attempt the situation again with a specific adjustment.

## 5.5 Pressure Must Be Designed

Difficulty should come from realistic participant behavior and situational constraints, not arbitrary hostility.

## 5.6 Behavior Over Stereotypes

Characters are defined through observable behavior, knowledge, goals, authority, and communication patterns.

Do not derive personality from demographic stereotypes.

## 5.7 The User Is Practicing, Not Performing For An Audience

The interface should create useful pressure without humiliating the user.

Feedback should be direct, specific, and respectful.

## 5.8 Specifications Must Earn Their Place

Create documentation when it:

- Prevents repeated confusion
- Protects product scope
- Defines a shared contract
- Records a consequential decision
- Enables another contributor to continue the work

Do not create a document for every idea.

---

# 6. Target Audience

## 6.1 Initial User

The initial user is a software engineer preparing for remote interviews and professional conversations.

They may be:

- Preparing for technical interviews
- Returning to the job market
- Moving into a senior role
- Practicing behavioral answers
- Improving communication confidence
- Preparing for system-design interviews
- Learning to explain technical tradeoffs
- Practicing concise remote communication
- Uncomfortable with live interview pressure
- Unable to find reliable human practice partners

## 6.2 Initial Jobs To Be Done

When preparing for an interview, the user wants to:

- Practice speaking instead of silently preparing
- Experience realistic follow-up questions
- Learn whether their answer actually addressed the question
- Become more concise
- Explain technical decisions clearly
- Communicate uncertainty without sounding unprepared
- Ask better clarifying questions
- Stay composed when challenged
- Recover after losing their train of thought
- Recognize when an answer is becoming too long
- Improve from one attempt to the next

## 6.3 Later Audiences

Potential later audiences include:

- Engineering leaders
- Product managers
- New managers
- Customer-facing technical teams
- Career coaches
- Universities and bootcamps
- Corporate learning teams
- Distributed organizations
- Professionals preparing for difficult workplace conversations

These audiences must not expand the initial MVP.

---

# 7. Product Horizon

The specification distinguishes three horizons.

## 7.1 NOW: One-To-One Interview MVP

Build:

- One remote meeting room
- One user
- One AI interviewer
- Spoken conversation
- Configurable interviewer behavior
- Transcript capture
- End-session evaluation
- Targeted retry

This is the committed MVP.

## 7.2 NEXT: Interview Training Product

Add only after the core conversation works:

- Multiple interview scenarios
- Interview scenario packs
- Difficulty progression
- Attempt history
- Session comparison
- Progress tracking
- Behavioral and technical interview modes
- Two-person interview panel
- More refined replay and coaching

## 7.3 LATER: Professional Meeting Simulator

Potential future capabilities:

- Multiple AI participants
- Configurable meeting rooms
- Participant authority relationships
- Hidden participant concerns
- Agenda management
- Meeting facilitation practice
- Team dynamics
- Product and engineering simulations
- Role-specific scenario libraries
- Organizational training
- Coach-created scenarios
- Shared or assigned practice programs

The LATER vision guides architecture only when doing so does not complicate the MVP.

---

# 8. The Remote Meeting Environment

## 8.1 Why The Meeting Room Matters

The remote meeting environment is not decorative.

It recreates behaviors that a generic voice chat does not naturally emphasize:

- Seeing oneself while speaking
- Waiting for another person to finish
- Choosing when to speak
- Managing pauses
- Feeling time pressure
- Addressing another participant
- Recovering from interruption
- Noticing when attention shifts
- Staying concise while others wait
- Participating without dominating
- Handling a professional room rather than an assistant

The interface should communicate:

> You joined a meeting, and something is expected of you.

## 8.2 Visual Direction

Use an original Conversa interface based on familiar video-conference conventions.

Do not copy Zoom branding, logos, exact trade dress, or proprietary visual details.

The MVP room may include:

- AI participant tile
- Optional user self-view
- Participant names and roles
- Meeting title
- Session timer
- Microphone control
- Camera or self-view control
- End-session control
- Subtle listening and speaking indicators
- Optional transcript panel
- Pre-session objective
- Post-session review

## 8.3 User Camera

The user may optionally enable self-view.

The purpose is to recreate remote-meeting awareness, not to analyze appearance.

MVP rules:

- Camera is optional.
- No facial-expression scoring.
- No emotion detection.
- No attractiveness, eye-contact, or body-language score.
- Do not upload or persist video by default.
- The user can hide self-view without ending the conversation.

## 8.4 AI Participant Video

The MVP does not require photorealistic generated video or lip synchronization.

An AI participant tile can use:

- A high-quality static portrait
- A subtle speaking state
- A listening state
- A name and professional role
- Restrained motion or presence indicators

Avoid uncanny avatars that reduce credibility.

Generated or animated video may be evaluated later.

## 8.5 Background Simulation

A simulated room or participant background is acceptable in the MVP.

Replacing the user’s real background requires foreground segmentation and should not be assumed to be a simple CSS feature.

User background replacement is not required for the first working version.

---

# 9. Core MVP User Journey

## 9.1 Entry

1. The user opens Conversa.
2. The user sees available practice situations.
3. The user selects the initial interview scenario.
4. The user reviews:
   - Meeting type
   - Their role
   - Interviewer role
   - Session objective
   - Approximate duration
   - Interviewer style
5. The user selects an interviewer style or accepts the default.
6. The user enters a device-check state.

## 9.2 Device Check

The application:

- Requests microphone permission
- Optionally requests camera permission
- Confirms input activity
- Allows the user to mute or disable self-view
- Explains that the conversation will be transcribed for feedback
- Provides a clear Join button

## 9.3 Live Session

1. The room loads.
2. The AI interviewer begins.
3. The user responds naturally.
4. The AI listens, follows up, challenges, and adapts.
5. The session continues for multiple turns.
6. The user may interrupt the AI.
7. The AI may interrupt only according to its configured behavior.
8. The user may end the session at any time.
9. No scores or coaching messages appear during the session.

## 9.4 Session End

When the session ends:

1. Audio interaction stops.
2. The application finalizes the transcript.
3. The session enters an evaluation state.
4. The backend evaluates the transcript against the scenario rubric.
5. The user enters the review experience.

## 9.5 Review

The review should answer:

- What did I do well?
- Where did the conversation become weaker?
- What evidence supports that conclusion?
- What was one missed opportunity?
- What should I do differently next time?
- Can I practice that exact behavior again?

## 9.6 Retry

The primary post-feedback action is:

> Try again with this focus.

The retry should preserve the scenario while allowing controlled variation in follow-up wording.

The user should receive one primary retry goal, not ten simultaneous corrections.

---

# 10. Initial Scenario

## 10.1 Recommended First Scenario

**Technical Decision Deep Dive**

The user is interviewing for a frontend engineering role.

The interviewer asks the user to explain a difficult technical decision from a previous project.

The interviewer follows up on:

- The original problem
- The user’s responsibility
- Available alternatives
- Technical constraints
- Tradeoffs
- Collaboration
- Uncertainty
- Outcome
- Evidence
- What the user would change now

## 10.2 Why This Scenario Comes First

This scenario:

- Works for behavioral and technical communication
- Does not require a coding environment
- Produces natural follow-up questions
- Reveals answer structure
- Reveals unsupported claims
- Exercises tradeoff thinking
- Exercises ownership language
- Allows different interviewer styles
- Can be retried with different examples
- Is valuable to a broad range of software engineers

## 10.3 User Objective

The user should communicate:

- A clear situation
- Their specific role
- The decision they made or influenced
- Alternatives considered
- Relevant tradeoffs
- The result
- Honest uncertainty
- Lessons learned

## 10.4 AI Interviewer Objective

The interviewer should determine:

- Whether the user actually understood the decision
- Whether the user can distinguish individual from team contribution
- Whether alternatives were seriously considered
- Whether tradeoffs are concrete
- Whether results are supported
- Whether the user responds directly
- Whether the user adapts to follow-up questions

---

# 11. Persona And Participant Model

## 11.1 Persona Principle

A persona is not merely a tone prompt.

A participant should have:

- A professional role
- Relationship to the user
- Knowledge boundaries
- Authority
- Goals
- Concerns
- Communication behavior
- Patience
- Skepticism
- Follow-up strategy
- Interruption behavior
- Conditions that change behavior

## 11.2 Avoid Vague Identity Labels

Do not rely only on labels such as:

- Junior
- Negligent
- Difficult
- Mean
- Interrupter
- Friendly
- Expert

Translate labels into observable behavior.

Instead of “negligent,” define:

- Misses previously stated details
- Gives incomplete context
- Avoids ownership
- Changes requirements after clarification
- Fails to anticipate consequences

Instead of “interrupter,” define:

- Interrupts when an answer exceeds a time threshold
- Interrupts unsupported claims
- Redirects answers that leave the question
- Stops excessive background explanation

Instead of “junior,” define:

- Has limited domain knowledge
- Asks foundational questions
- Misunderstands some terminology
- Needs concepts explained without condescension
- Raises practical implementation concerns

## 11.3 Suggested Participant Contract

```ts
type BehaviorLevel = "low" | "medium" | "high";

interface ConversationParticipant {
  id: string;
  displayName: string;
  professionalRole: string;
  relationshipToUser: string;

  knowledge: {
    domainLevel: "limited" | "working" | "expert";
    knownFacts: string[];
    unknownFacts: string[];
    misconceptions?: string[];
  };

  authority: {
    level: "peer" | "influencer" | "decision-maker";
    canRedirectConversation: boolean;
  };

  demeanor: {
    warmth: BehaviorLevel;
    patience: BehaviorLevel;
    skepticism: BehaviorLevel;
    formality: BehaviorLevel;
  };

  conversationBehavior: {
    preferredResponseLength: "brief" | "moderate";
    followUpIntensity: "light" | "moderate" | "persistent";
    interruptionFrequency: "never" | "occasional" | "frequent";
    ambiguityLevel: "clear" | "somewhat-vague" | "very-vague";
    silenceTolerance: "low" | "medium" | "high";
  };

  goals: string[];
  concerns: string[];
  behaviorInstructions: string[];
  behaviorTriggers: ParticipantBehaviorTrigger[];
}
```

```ts
interface ParticipantBehaviorTrigger {
  condition:
    | "answer-too-long"
    | "unsupported-claim"
    | "question-not-answered"
    | "contradiction"
    | "missing-tradeoff"
    | "uncertainty-hidden"
    | "strong-answer"
    | "clarifying-question";
  responseStrategy: string;
}
```

## 11.4 Initial Interviewer Styles

### Supportive Interviewer

- Medium-to-high warmth
- High patience
- Low interruption frequency
- Offers room to recover
- Still asks meaningful follow-ups
- Does not supply the answer

### Skeptical Interviewer

- Medium warmth
- High skepticism
- Persistent follow-ups
- Requests evidence
- Challenges vague ownership claims
- Tests contradictions
- Does not become insulting

### Time-Pressured Interviewer

- Medium-to-low patience
- Brief responses
- Redirects long answers
- Occasionally interrupts
- Expects directness
- Moves forward when enough evidence is available

These are behavior presets, not separate scenario definitions.

---

# 12. Human-Feeling Conversation Requirements

Natural voice quality alone is insufficient.

The product must manage conversational behavior.

## 12.1 Turn-Taking

The system should:

- Detect when the user begins speaking
- Stop or reduce AI output when interrupted
- Avoid talking over the user unnecessarily
- Handle short pauses without always assuming completion
- Recover after overlapping speech
- Preserve the latest user intent
- Allow the user to mute and unmute safely

## 12.2 Response Length

The AI should usually speak in a few sentences.

Interviewers should not:

- Deliver essays
- Explain the rubric during the session
- Repeatedly praise every answer
- Summarize everything the user just said
- Ask several unrelated questions at once
- Turn every response into coaching

## 12.3 Silence

The system should tolerate natural thinking pauses.

The interviewer may wait, prompt, or clarify depending on:

- Persona patience
- Silence duration
- Whether the user appears to be continuing
- Scenario pressure

The product should not fill every quiet moment.

## 12.4 Interruption Repair

When overlapping speech occurs, the AI should respond naturally.

Possible behavior:

- Stop speaking
- Let the user continue
- Briefly say, “Go ahead”
- Resume only if needed
- Avoid repeating a full previous answer

## 12.5 Memory Within A Session

The interviewer must remember and use:

- The user’s example
- Claimed responsibilities
- Technologies mentioned
- Alternatives mentioned
- Outcomes
- Contradictions
- Open questions
- Previously established context

A follow-up should feel caused by what the user said.

## 12.6 Character Consistency

The interviewer must remain in role until the session ends.

The interviewer must not suddenly become:

- A coach
- A generic assistant
- A motivational speaker
- A rubric narrator
- A product help system

## 12.7 Natural Imperfection

The interviewer may:

- Ask for clarification
- Admit limited knowledge
- Rephrase a question
- Correct a misunderstanding
- Change direction based on the answer

Do not manufacture excessive filler words or theatrical human mistakes merely to sound human.

---

# 13. Session And Scenario Model

```ts
interface ConversationScenario {
  id: string;
  version: number;
  title: string;
  description: string;

  category:
    | "technical-interview"
    | "behavioral-interview"
    | "system-design"
    | "interview-panel"
    | "product-meeting"
    | "workplace-conversation";

  meetingType: string;
  userRole: string;
  participantIds: string[];

  briefing: {
    visibleContext: string[];
    userObjective: string;
    approximateDurationMinutes: number;
  };

  hiddenSimulationContext: {
    participantGoals: string[];
    participantConcerns: string[];
    factsToDiscover: string[];
  };

  openingInstruction: string;
  conversationGoals: string[];
  completionConditions: string[];
  rubric: RubricItem[];
}
```

```ts
interface RubricItem {
  id: string;
  label: string;
  description: string;
  weight?: number;
  positiveSignals: string[];
  negativeSignals: string[];
}
```

```ts
interface TranscriptTurn {
  id: string;
  speakerId: string;
  speakerType: "user" | "ai-participant";
  startedAtMs: number;
  endedAtMs?: number;
  text: string;
  interrupted?: boolean;
  confidence?: number;
}
```

```ts
interface ConversationSession {
  id: string;
  scenarioId: string;
  scenarioVersion: number;
  selectedPersonaPreset: string;
  state: ConversationSessionState;
  startedAt?: string;
  endedAt?: string;
  transcript: TranscriptTurn[];
}
```

```ts
type ConversationSessionState =
  | "idle"
  | "requesting-permissions"
  | "device-check"
  | "creating-session"
  | "connecting"
  | "ready"
  | "ai-speaking"
  | "user-speaking"
  | "recovering"
  | "ending"
  | "evaluating"
  | "complete"
  | "error";
```

Use these as conceptual contracts. Adjust exact fields during implementation when current API behavior is known.

Do not introduce a database solely because these interfaces exist.

---

# 14. Evaluation And Coaching

## 14.1 Separation Of Roles

The roleplaying interviewer and post-session evaluator are separate responsibilities.

During the session:

- The interviewer stays in character.
- The interviewer does not expose scores.
- The interviewer does not explain the rubric.
- The interviewer does not provide coaching unless the scenario explicitly calls for it.

After the session:

- The evaluator reviews the transcript.
- The evaluator applies the rubric.
- The evaluator cites evidence.
- The evaluator identifies one retry focus.

## 14.2 Initial Rubric Dimensions

For the first scenario, begin with a focused rubric:

1. Directness
2. Structure
3. Technical clarity
4. Tradeoff awareness
5. Evidence and outcomes
6. Responsiveness to follow-ups
7. Handling uncertainty
8. Concision

Clarifying questions may be evaluated where relevant, but the user should not be penalized for failing to ask a clarification when the prompt was already clear.

## 14.3 Score Scale

Use a transparent 1–5 scale.

Example interpretation:

```text
1 = The behavior was largely absent or counterproductive.
2 = The behavior appeared inconsistently and needs substantial work.
3 = The behavior was adequate but had clear weaknesses.
4 = The behavior was strong with minor improvement opportunities.
5 = The behavior was consistently effective and well-supported.
```

Avoid false precision such as:

```text
87.3%
```

An overall score may exist, but it should not dominate the review.

## 14.4 Evaluation Contract

```ts
interface SessionEvaluation {
  sessionId: string;
  overallSummary: string;
  overallScore?: number;

  rubricResults: {
    rubricId: string;
    score: 1 | 2 | 3 | 4 | 5;
    evidence: TranscriptEvidence[];
    feedback: string;
  }[];

  strengths: string[];
  improvementAreas: string[];
  missedOpportunities: string[];

  pivotalMoments: {
    transcriptTurnId: string;
    title: string;
    explanation: string;
    suggestedAlternative?: string;
  }[];

  retryPlan: {
    primaryFocus: string;
    instruction: string;
    successSignal: string;
  };
}
```

```ts
interface TranscriptEvidence {
  transcriptTurnId: string;
  excerpt: string;
  explanation: string;
}
```

## 14.5 Feedback Requirements

Feedback must:

- Cite actual transcript moments
- Distinguish observation from interpretation
- Avoid generic encouragement
- Explain why a behavior mattered
- Avoid rewriting the user into an artificial perfect speaker
- Preserve the user’s authentic voice
- Identify a manageable retry focus
- Recognize genuine strengths
- Avoid treating every imperfection as a failure

## 14.6 Improvement Factor

The product should eventually measure improvement across comparable attempts.

Improvement should be based on:

- The same scenario or rubric
- Comparable difficulty
- Observable behavior
- Evidence across multiple sessions

Possible improvement signals:

- More direct opening
- Shorter answer before the first follow-up
- Better clarification
- Stronger evidence
- Fewer contradictions
- Better recovery after interruption
- More explicit tradeoffs
- Improved responsiveness

Do not claim durable improvement from one session.

---

# 15. Bias, Fairness, And Responsible Evaluation

Conversa must not infer competence from irrelevant personal traits.

Do not infer:

- Intelligence from accent
- Seniority from vocal style
- Honesty from confidence
- Leadership from volume
- Competence from dialect
- Preparedness from speech differences
- Emotional state from facial appearance
- Personality from demographic characteristics

Do not penalize:

- Accents
- Dialects
- Speech disabilities
- Transcription errors
- Thoughtful pauses
- Asking clarifying questions
- Concise but complete answers
- Admitting uncertainty appropriately

Do not reward:

- Verbosity by default
- Unsupported confidence
- Dominating the conversation
- Corporate jargon
- Artificial certainty
- Mimicking one narrow cultural communication style

The evaluator should judge behaviors relevant to the published rubric.

A difficult persona may create pressure. The evaluator must remain consistent and fair regardless of persona difficulty.

The transcript may be imperfect. Low-confidence or contradictory transcription segments should not become strong negative evidence without caution.

---

# 16. Information Architecture

## 16.1 MVP Screens

### Practice Selection

Contains:

- Conversa identity
- Available scenario
- Scenario purpose
- Approximate duration
- Start action

Avoid a marketing landing page as the primary application experience.

### Session Briefing

Contains:

- Meeting title
- User role
- Interviewer role
- Objective
- Interviewer style selection
- Device setup action

### Device Check

Contains:

- Microphone status
- Camera/self-view option
- Input activity
- Permission errors
- Join action

### Meeting Room

Contains:

- AI participant
- Optional user self-view
- Session timer
- Participant identity
- Microphone control
- Self-view/camera control
- End-session control
- Connection state
- Optional transcript drawer

### Evaluation Loading

Contains:

- Clear evaluation status
- Recoverable error behavior
- No fake score animation

### Session Review

Contains:

- Overall summary
- Strengths
- Improvement areas
- Pivotal transcript moments
- Rubric details
- Primary retry focus
- Retry action

## 16.2 Transcript Visibility

The user may benefit from hiding the live transcript to preserve meeting realism.

Recommended MVP behavior:

- AI captions may be available as an accessibility option.
- The full transcript is not the visual center of the live room.
- The transcript becomes prominent during review.
- The user can open a transcript panel if needed.

---

# 17. Visual And Interaction Direction

The application should feel:

- Professional
- Focused
- Calm
- Credible
- Modern
- Slightly tense during a session
- Supportive during review

Avoid:

- A playful chatbot aesthetic
- Decorative dashboard cards everywhere
- Giant marketing sections
- Excessive gradients
- Gamified confetti
- Cartoonish interviewers
- Fake corporate surveillance aesthetics
- Overly clinical scoring
- A direct visual clone of Zoom

The meeting room should use stable dimensions so controls and participant tiles do not shift as state changes.

Use familiar icons for:

- Microphone
- Camera or self-view
- Captions
- Settings
- End session
- Transcript
- Retry

All unfamiliar controls require tooltips.

The End Session action must remain easy to locate.

---

# 18. Technical Stack

## 18.1 Required Stack

Frontend:

- React
- Next.js
- TypeScript
- Next.js App Router

Backend:

- NestJS
- TypeScript

AI:

- OpenAI Realtime API for live speech interaction
- OpenAI Responses API or current recommended structured-output API for post-session evaluation

Transport:

- WebRTC for browser-based realtime audio when supported by current OpenAI documentation

## 18.2 Repository Structure

Prefer a simple monorepo.

Suggested structure:

```text
conversa/
├── AGENTS.md
├── README.md
├── package.json
├── apps/
│   ├── web/
│   │   └── Next.js application
│   └── api/
│       └── NestJS application
├── packages/
│   └── contracts/
│       └── Shared TypeScript contracts
└── docs/
    ├── product-spec.md
    └── decisions.md
```

Use lightweight workspace tooling.

Do not introduce Nx, Turborepo, Docker, an ORM, a database, or deployment tooling unless there is a demonstrated need or explicit product-owner request.

If a generator or starter creates additional framework files, keep them only when they serve the project.

## 18.3 Frontend Responsibilities

The Next.js frontend owns:

- Scenario selection
- Briefing experience
- Device permission flow
- Microphone capture
- Optional self-view
- WebRTC lifecycle
- Remote audio playback
- Live session controls
- Session state presentation
- Transcript event handling
- Review presentation
- Retry flow
- Recoverable client errors

## 18.4 Backend Responsibilities

The NestJS backend owns:

- Permanent OpenAI API key
- Trusted scenario definitions
- Trusted persona instructions
- Realtime session authorization
- Short-lived client credentials or current equivalent
- Evaluation requests
- Structured evaluation validation
- API error normalization
- Basic duration or abuse limits
- Server-side logging policy

## 18.5 Realtime Connection Boundary

Preferred browser voice flow:

1. Next.js requests a session for a known scenario and persona.
2. NestJS validates the requested identifiers.
3. NestJS constructs trusted session instructions.
4. NestJS authenticates with OpenAI.
5. NestJS creates or authorizes the Realtime session using the current documented approach.
6. NestJS returns only the short-lived session material required by the browser.
7. The browser establishes the WebRTC connection with OpenAI.
8. Audio flows through the realtime connection.
9. Session events update the interface and transcript.
10. The browser ends the connection when the session finishes.
11. The browser submits the finalized transcript and scenario identifier to NestJS.
12. NestJS evaluates the transcript.
13. NestJS returns normalized structured feedback.

Do not expose the permanent OpenAI API key in browser code, browser storage, logs, or network responses.

Do not proxy every audio frame through NestJS unless current API requirements or a demonstrated product requirement make that necessary. Unnecessary audio proxying adds latency and complexity.

## 18.6 Current Documentation Requirement

OpenAI APIs and model names change.

Before implementation, verify:

- Current browser Realtime connection flow
- Current session-creation method
- Current short-lived credential mechanism
- Current event schemas
- Turn-detection options
- Transcription behavior
- Interruption behavior
- Supported voices
- Structured-output support
- Recommended production model
- Current pricing and usage limits

Official starting references:

- Models: https://developers.openai.com/api/docs/models
- Realtime guide: https://developers.openai.com/api/docs/guides/realtime
- Realtime WebRTC: https://developers.openai.com/api/docs/guides/realtime-webrtc

Do not copy obsolete preview examples without verification.

Keep model identifiers configurable through environment variables.

---

# 19. Suggested API Surface

Conceptual API:

```text
GET  /api/health
GET  /api/scenarios
GET  /api/scenarios/:scenarioId
POST /api/realtime/sessions
POST /api/sessions/:sessionId/evaluation
```

Possible session request:

```ts
interface CreateRealtimeSessionRequest {
  scenarioId: string;
  personaPresetId: string;
}
```

Possible normalized session response:

```ts
interface CreateRealtimeSessionResponse {
  sessionId: string;
  clientSession: unknown;
  expiresAt?: string;
}
```

Keep the OpenAI-specific session payload behind an adapter where practical, but do not build a large provider abstraction for one provider.

Possible evaluation request:

```ts
interface EvaluateSessionRequest {
  scenarioId: string;
  scenarioVersion: number;
  personaPresetId: string;
  transcript: TranscriptTurn[];
}
```

The client must not submit arbitrary hidden system instructions.

The server should construct prompts from server-owned scenario and persona definitions.

---

# 20. Prompt Architecture

Maintain separate instruction layers.

## 20.1 Simulation Instructions

Define:

- Product behavior
- Stay in character
- Do not coach during the session
- Keep spoken responses concise
- Respect turn-taking
- Follow scenario boundaries
- Handle interruption naturally

## 20.2 Scenario Instructions

Define:

- Meeting context
- User role
- Participant role
- Known facts
- Hidden concerns
- Conversation goals
- Completion conditions

## 20.3 Persona Instructions

Define:

- Warmth
- Patience
- Skepticism
- Interruption behavior
- Follow-up intensity
- Knowledge boundaries
- Behavioral triggers

## 20.4 Evaluator Instructions

Define:

- Rubric
- Evidence requirements
- Bias protections
- Output schema
- Retry-plan requirements
- Separation from the interviewer role

Do not combine the entire product specification into one enormous runtime prompt.

Prompts should include only the information required for the current task.

---

# 21. Privacy And Data Handling

## 21.1 MVP Defaults

- Do not persist raw audio.
- Do not persist video.
- Do not log raw audio.
- Avoid server logging of complete transcripts.
- Explain that speech is processed by the AI provider.
- Explain that a transcript is used for feedback.
- Allow the user to end the session immediately.
- Keep secrets server-side.
- Do not commit real user conversations as fixtures.

## 21.2 Local History

Without authentication or a database, attempt history may be stored locally in the browser.

If local history is implemented:

- Make storage behavior clear.
- Allow deletion.
- Avoid storing unnecessary sensitive content.
- Prefer summaries and evaluations over raw audio.
- Do not pretend local history synchronizes across devices.

Attempt history is not required before the first end-to-end conversation works.

## 21.3 Future Data Use

Do not use conversations for model training, benchmarking, or scenario creation without explicit user understanding and appropriate consent.

Anonymize any conversation used for product research or testing.

---

# 22. Reliability And Error States

The MVP must handle:

- Microphone permission denied
- No microphone available
- Camera permission denied
- User chooses no camera
- Realtime session creation failure
- WebRTC connection failure
- Connection loss during a session
- AI response timeout
- Transcript event failure
- Evaluation failure
- Duplicate Start action
- Duplicate End action
- Browser refresh during a session
- Usage limit or expired session

Errors should explain:

- What happened
- Whether the session can continue
- Whether the user can retry
- Whether any transcript was preserved

Do not strand the user in a permanent loading state.

---

# 23. MVP Scope

## 23.1 Required

- Next.js frontend
- NestJS backend
- One interview scenario
- Three interviewer behavior presets
- Browser microphone input
- Spoken AI output
- Natural multi-turn conversation
- User interruption support
- Persona-controlled AI interruption
- Session transcript
- End-session control
- Post-session evaluation
- Transcript-based evidence
- One primary retry focus
- Retry flow
- Clear permission and connection states
- Server-side API-key protection
- Original remote-meeting interface
- Manual end-to-end voice verification

## 23.2 Allowed If Small

- Optional user self-view
- AI portrait
- Captions toggle
- Local attempt summary
- Basic session timer
- Basic audio input indicator

## 23.3 Explicitly Out Of Scope

- Authentication
- User accounts
- Payments
- Database
- ORM
- Teams
- Organizations
- Public scenario marketplace
- Resume ingestion
- Job-board integration
- Phone calls
- Photorealistic AI video
- Lip synchronization
- Emotion detection
- Facial analysis
- Accent scoring
- Body-language scoring
- Production deployment architecture
- Fine-tuning
- Complex analytics
- Multi-agent meetings
- Full progress dashboard
- Coach administration system
- Mobile native applications
- Browser background segmentation
- Multiple AI voices in the same MVP session

Do not quietly add out-of-scope infrastructure.

---

# 24. MVP Success Criteria

The MVP is successful when:

- A user can start without developer assistance.
- The user understands the situation before joining.
- The browser microphone connects reliably.
- The AI asks the opening question aloud.
- The user can respond aloud.
- The AI gives a relevant spoken follow-up.
- The exchange continues for multiple turns.
- The user can interrupt the AI.
- The AI stays in role.
- The AI references relevant earlier details.
- The user can end the session.
- The transcript distinguishes speakers.
- Evaluation cites actual transcript evidence.
- The user receives one clear retry focus.
- The user can immediately try again.
- The user reports that the experience felt more like entering an interview than talking to a generic assistant.

The first product milestone is:

> One spoken user turn produces one relevant spoken interviewer response inside the meeting room.

The first complete vertical slice is:

> Briefing → device check → meeting → multi-turn conversation → end → feedback → retry.

---

# 25. Product Validation

Before expanding scope, test with real users.

Ask:

- Did this feel meaningfully different from ChatGPT Voice?
- Did the meeting environment change how you responded?
- Did the interviewer behave consistently?
- Did follow-up questions feel connected to your answer?
- Did the pressure feel realistic or artificial?
- Was the feedback supported by the conversation?
- Did you know what to improve?
- Did you want to retry?
- Would you use this before a real interview?
- What would make you choose ChatGPT instead?

The most important validation question is:

> Did the structured simulation produce behavior or insight that an open-ended ChatGPT conversation would not?

Do not hide from a negative answer.

If users consistently prefer ChatGPT, investigate whether Conversa lacks:

- Scenario specificity
- Environmental realism
- Behavioral control
- Evaluation quality
- Progression
- Convenience
- Trust
- A sufficiently painful use case

---

# 26. Long-Term Multi-Participant Vision

## 26.1 North-Star Experience

The user enters a simulated professional meeting with multiple AI participants.

Example product meeting:

- Product manager seeking a delivery commitment
- Senior frontend engineer concerned about complexity
- Backend engineer missing key context
- Junior engineer hesitant to speak
- Engineering manager observing alignment
- User participating as technical lead

The user must:

- Understand the room
- Decide when to speak
- Address the right person
- Clarify ambiguity
- Manage disagreement
- Protect technical quality
- Move the meeting toward an outcome
- Avoid dominating
- Include quieter participants
- Summarize decisions

The central question becomes:

> Can the user understand the room and move the conversation forward?

## 26.2 Multi-Participant Requirements

Later versions may require:

- Distinct participant voices
- Participant-specific memory
- Floor-control logic
- Turn selection
- Cross-participant disagreement
- Participant authority
- Hidden concerns
- Agenda state
- Time pressure
- Side questions
- Interruptions
- User-directed questions
- Meeting outcome evaluation

This is a separate technical and product phase.

Do not simulate multiple participants by producing chaotic voices without reliable floor control.

## 26.3 First Multi-Participant Experiment

The recommended first expansion is a two-interviewer panel.

This tests:

- Multiple participant identities
- Distinct voices
- Addressing the correct person
- Follow-up handoffs
- Shared context
- Floor management

Do not begin with a six-person product meeting.

---

# 27. Progression And Long-Term Memory

Conversa should eventually remember performance, not merely personal facts.

Useful longitudinal knowledge includes:

- Scenarios attempted
- Rubric trends
- Repeated weaknesses
- Reliable strengths
- Response-length patterns
- Follow-up performance
- Interruption recovery
- Clarifying-question behavior
- Performance by difficulty
- Retry outcomes

Example future insight:

> Your initial answers have become more direct, but when a senior participant interrupts, you begin over-explaining and stop asking clarifying questions.

That is more valuable than generic conversational memory.

Do not claim this level of insight until sufficient comparable evidence exists.

---

# 28. Documentation Strategy

Keep permanent documentation small.

Required files:

```text
AGENTS.md
README.md
docs/product-spec.md
docs/decisions.md
```

Optional only when needed:

```text
docs/open-questions.md
docs/api-contracts.md
```

Documentation responsibilities:

- `AGENTS.md`: durable agent and engineering rules
- `README.md`: setup, commands, environment variables, and current working state
- `docs/product-spec.md`: product direction, MVP, and behavior
- `docs/decisions.md`: consequential decisions and their reasons
- `docs/open-questions.md`: unresolved choices that materially affect implementation
- `docs/api-contracts.md`: only if shared contracts outgrow code readability

Do not reproduce the previous project’s large documentation chain.

---

# 29. Initial Decisions For `docs/decisions.md`

Create the decision log with these entries:

## Decision 001: Conversa Replaces The Written-Response MVP

Conversa’s first product experience is a live spoken simulation rather than a textarea response evaluator.

Reason:

The core skill is real-time professional conversation.

## Decision 002: Interviews Are The Initial Market

The first scenario family focuses on software engineering interviews.

Reason:

The problem is personally understood, easy to test, and naturally supports one-to-one simulation.

## Decision 003: The Long-Term Product Is A Meeting Simulator

Conversa may expand into multi-participant professional meeting simulations.

Reason:

The remote meeting environment and group dynamics create differentiation beyond general AI voice chat.

## Decision 004: The MVP Remains One-To-One

The first MVP contains one user and one AI interviewer.

Reason:

Realtime voice quality, turn-taking, and useful feedback must work before adding multi-participant orchestration.

## Decision 005: Evaluation Happens After The Session

No live scoring or coaching appears during the simulation.

Reason:

Live feedback breaks character and weakens realism.

## Decision 006: Next.js And NestJS Are The Required Application Stack

The frontend uses React with Next.js. The backend uses NestJS.

Reason:

This is the explicitly selected stack and creates a clear browser/server security boundary.

## Decision 007: Browser Voice Prefers WebRTC

Use the current documented OpenAI browser Realtime approach, preferring WebRTC where supported.

Reason:

Low latency and interruption handling are core product requirements.

## Decision 008: The Permanent OpenAI Key Remains Server-Side

NestJS owns permanent provider credentials and trusted scenario instructions.

Reason:

Browser exposure would be insecure and would weaken control over simulation behavior.

## Decision 009: No Database Or Authentication In The First MVP

Session persistence is omitted or kept local until the core loop is validated.

Reason:

Accounts and persistence do not prove the central product hypothesis.

## Decision 010: Persona Design Uses Observable Behavior

Participant configuration describes actions, goals, knowledge, and triggers rather than relying on identity labels.

Reason:

Behavioral modeling improves controllability and reduces stereotyping.

---

# 30. Build Order

## Phase 0: Repository Foundation

1. Create root `AGENTS.md`.
2. Create minimal documentation.
3. Create the workspace structure.
4. Configure environment-variable examples.
5. Add commands only as they become real.
6. Confirm frontend and backend can start independently.

## Phase 1: Meeting-Room Shell

1. Build the scenario briefing.
2. Build the device-check state.
3. Build the remote meeting room.
4. Add microphone, self-view, and End controls.
5. Implement explicit session state.
6. Verify responsive layout.

Do not spend excessive time polishing before voice works.

## Phase 2: First Spoken Exchange

1. Add NestJS Realtime session creation.
2. Protect the permanent API key.
3. Establish browser WebRTC.
4. Capture microphone input.
5. Play AI audio.
6. Render speaking/listening state.
7. Verify one user turn and one AI response.

This is the first meaningful milestone.

## Phase 3: Multi-Turn Interview

1. Add trusted scenario instructions.
2. Add interviewer behavior presets.
3. Preserve conversation context.
4. Support interruption.
5. Capture transcript events.
6. Add session timer.
7. Verify a five-minute conversation.

## Phase 4: Session Completion

1. End the Realtime session safely.
2. Finalize the transcript.
3. Handle incomplete transcripts.
4. Transition to evaluation.
5. Recover from evaluation failure.

## Phase 5: Feedback And Retry

1. Add evaluator prompt.
2. Require structured output.
3. Validate output on the server.
4. Display strengths and improvement areas.
5. Link evidence to transcript moments.
6. Produce one retry focus.
7. Add immediate retry.

## Phase 6: Product Validation

1. Conduct real spoken sessions.
2. Compare the experience against ChatGPT Voice.
3. Observe where realism breaks.
4. Measure whether users retry.
5. Improve the conversation before expanding the platform.

---

# 31. Testing Strategy

## 31.1 Unit Tests

Prioritize:

- Scenario validation
- Persona preset composition
- Prompt construction
- Evaluation normalization
- State transitions
- Transcript transformation
- API error mapping

## 31.2 Integration Tests

Cover:

- NestJS session endpoint
- Unknown scenario rejection
- Unknown persona rejection
- Evaluation request validation
- Structured evaluation parsing
- Missing API configuration
- Provider failure normalization

Do not call paid external APIs in ordinary automated tests.

Use fakes at the provider boundary.

## 31.3 Browser Tests

Cover:

- Scenario briefing
- Permission-state presentation
- Start-session transition
- End-session behavior
- Evaluation loading
- Review rendering
- Retry transition
- Error recovery

Browser microphone and WebRTC behavior still require manual verification.

## 31.4 Manual Voice Verification

For each meaningful voice change, test:

- Quiet room
- Background noise
- Long pause
- User interruption
- AI interruption
- User changes direction mid-answer
- Short answer
- Long answer
- Microphone mute
- Session end while AI speaks
- Temporary connection loss
- Five-minute conversation

Record observations without committing private recordings.

---

# 32. Acceptance Checklist

## Foundation

- [ ] Root `AGENTS.md` exists.
- [ ] Product specification exists.
- [ ] Decision log exists.
- [ ] README describes only real commands and behavior.
- [ ] Next.js starts successfully.
- [ ] NestJS starts successfully.
- [ ] Environment-variable examples contain no secrets.

## Security

- [ ] Permanent OpenAI credentials exist only on the server.
- [ ] Browser responses do not expose permanent credentials.
- [ ] Arbitrary client system instructions are rejected.
- [ ] Raw audio is not logged.
- [ ] Full transcripts are not logged by default.

## Meeting Entry

- [ ] User understands the scenario.
- [ ] User understands their role.
- [ ] User understands the interviewer role.
- [ ] Microphone permission works.
- [ ] Permission denial has a useful recovery state.
- [ ] Camera/self-view is optional.
- [ ] User can join without enabling video.

## Live Conversation

- [ ] AI speaks first when appropriate.
- [ ] User audio reaches the Realtime session.
- [ ] AI spoken audio is audible.
- [ ] Multiple turns work.
- [ ] User interruption works.
- [ ] AI interruption follows persona behavior.
- [ ] AI remains in role.
- [ ] AI references earlier user details.
- [ ] AI responses remain appropriately concise.
- [ ] End Session remains visible.
- [ ] Duplicate sessions cannot start accidentally.

## Transcript And Evaluation

- [ ] Transcript distinguishes speakers.
- [ ] Interrupted turns are handled.
- [ ] Evaluation occurs only after the session.
- [ ] Feedback cites transcript evidence.
- [ ] Scores use a transparent scale.
- [ ] Feedback includes real strengths.
- [ ] Feedback identifies missed opportunities.
- [ ] One primary retry focus is provided.
- [ ] Evaluation errors are recoverable.

## Retry

- [ ] User can retry the same scenario.
- [ ] Retry focus is visible before rejoining.
- [ ] Persona difficulty remains controlled.
- [ ] Retry does not require rebuilding configuration unnecessarily.

## Product Validation

- [ ] At least one real user completes a session.
- [ ] The session lasts multiple turns.
- [ ] The user can explain why the experience differs from ChatGPT.
- [ ] The user receives useful feedback.
- [ ] The user expresses a reason to retry.

---

# 33. Migration From Conversation Simulator

## 33.1 Preserve Conceptually

Bring forward:

- Scenario
- Scenario Pack
- Prompt or opening situation
- User Response, now represented as transcript turns
- Rubric
- Feedback
- Attempt History
- Retry
- Technical correctness
- Structure
- Tradeoffs
- Clarifying questions
- Uncertainty
- Product judgment
- Calmness
- Follow-up discipline
- Generic, reusable domain language
- Server-side OpenAI credentials
- Shared TypeScript contracts where useful

## 33.2 Supersede

Do not preserve as active product direction:

- Textarea-first MVP
- Deterministic keyword scoring as the primary experience
- “Voice later”
- “Backend later”
- “AI integration later”
- Written improved-answer generation as the center of coaching
- Documentation that requires agents to traverse the entire historical thought process
- Angular as an implementation target
- Nx as an automatic workspace requirement
- The old project’s internal application structure

## 33.3 Do Not Copy Automatically

Do not automatically transfer:

- Old generated applications
- Old dependency graph
- Old local-storage implementations
- Old deterministic evaluator
- Old route structure
- Old styling
- Old build configuration
- Superseded decision history
- Unrelated learning sandboxes
- Uncommitted experiments
- Private conversations or company data

Consult the old repository only when a specific concept is needed.

Conversa must be understandable without access to Conversation Simulator.

---

# 34. Open Questions

These questions should not block repository creation or the first spoken exchange.

Record them only when they become relevant:

1. Should self-view be enabled by default?
2. Should the live transcript be hidden by default?
3. Which voice best supports professional simulation?
4. What session duration feels realistic for the first scenario?
5. How aggressively should the time-pressured interviewer interrupt?
6. Should the first evaluation display an overall score?
7. What evidence format is clearest during review?
8. Should local attempt history include full transcripts?
9. What minimum browser support is required?
10. When should the first two-person panel experiment begin?
11. Which parts of participant configuration should users control?
12. Which parts should remain hidden to preserve simulation realism?

Do not turn every open question into an implementation dependency.

---


