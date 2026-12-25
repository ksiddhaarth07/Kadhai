# Kadhai · கதை

**Every story brings us closer.**  
Team Tomohawk · Sarvam Year-End Hackathon · Track 06 — Call Family More

Paati bought her mother a blue saree with her first salary. What did her mother say when she saw it? That’s a question worth calling home for.

Kadhai will help families record stories in their own languages, search them across languages and hear the original voice behind each answer. When a story leaves a question open, save it for the next call.

**Current status** · The Node.js starter generates a Tamil follow-up question from a fictional story using Sarvam 105B. Offline tests pass with a mock. Live API verification, the screens below and the other integrations are pending.

[Run the starter](#try-the-starter) · [Build plan and demo](Kadhai-Plan.md) · [Feature roadmap](ROADMAP.md)

## Desktop concept · Your next call

![Proposed Kadhai dashboard with a question for Paati, call button and the recording that inspired it](https://raw.githubusercontent.com/ksiddhaarth07/Kadhai/de42f58d4c5ff6cf54d05e53b260d68ebb645b86/docs/desktop.png)

The home screen pairs a question with the recording that inspired it. Replay the story, read a translation or open the phone dialler. Only a family member can mark a conversation complete.

## Mobile concept · Call Paati

<p align="center"><img width="390" src="https://raw.githubusercontent.com/ksiddhaarth07/Kadhai/de42f58d4c5ff6cf54d05e53b260d68ebb645b86/docs/mobile.png" alt="Kadhai mobile home with an illustrated Paati, the next call question, story playback and memory search"></p>

Both previews are AI-generated concepts using fictional stories. The indigo call button is the main action. The audio player sits just below it so you can replay the story before calling.

## Three features we want to get right

| Feature | What a family member can do |
| --- | --- |
| Original voice search | Ask “What colour was the saree?” in English and play the relevant part of Paati’s Tamil recording. |
| Conversation continuity | Save an unanswered question, bring it to the next call and link the reply to the original story. |
| Missing chapters | Explore topics with few stories and choose what to ask about next. Skip any subject without losing progress. |

## Technology stack

| Layer | Technology | Role |
| --- | --- | --- |
| Starter · available | Node.js 22+, native fetch, node:assert | Run the first Sarvam 105B experiment and offline checks |
| Web app · planned | Next.js, React, TypeScript | Responsive screens and server routes for Sarvam requests |
| Design · planned | Tailwind CSS, Framer Motion | Accessible controls, responsive layouts and reduced-motion support |
| Recording · planned | MediaRecorder and HTML audio | Capture short clips with consent and seek to a matching sentence |
| Identity and data · planned | Supabase Auth, PostgreSQL, row-level security | Restrict stories, questions and family relationships to authorised members |
| Media · planned | Supabase Storage | Private recordings with short-lived playback links |
| AI · planned | Sarvam speech, translation, reasoning and search APIs | [Nine product roles and rollout priorities](ROADMAP.md#sarvam-integration-plan) |
| Deployment · planned | Vercel | Host the app and keep credentials in server-side environment variables |

## How a memory becomes a question

```mermaid
flowchart TD
    A["Record with consent"] --> B["Saaras timed transcript"]
    B --> C["Family review"]
    C --> D["Private story and translation"]
    D --> E["Search relevant passages"]
    E --> F{"Does a passage answer the question?"}
    F -->|Yes| G["Play original clip"]
    F -->|Unclear| H["Review possible matches"]
    F -->|Missing| I["Suggest a question for the next call"]
```

## Try the starter

Use Node.js 22+ in this directory. No packages required.

1. Run `node start.mjs --test` for offline checks using a mocked response.
2. For a live request create a private local .env containing SARVAM_API_KEY=your_key and run `node --env-file=.env start.mjs`. This uses your Sarvam credits. Never commit or share the key.
3. Read the question aloud. Check that it asks about a missing detail naturally without inventing a fact. Evidence validation only checks that the phrase occurs in the story.
