# Kadhai · கதை

**Every story brings us closer.**  
Team Tomohawk · Sarvam Year-End Hackathon · Track 06 — Call Family More

Kadhai helps families turn a recorded story into a reason to call again. A grandchild can search in English, listen to the original Tamil recording and save a question for the next call.

## Why we chose this idea

A call home can stall after “Have you eaten?” A detail from an earlier conversation gives both people a place to start. We want families to keep their stories in the voices of the people who lived them.

## The planned home screen

- **Your next call** — Paati, Sunday at 6 PM. “What did your mother say when she saw the blue saree?” Tap Call Paati to open the dialler.
- **The story behind it** — Play “My first salary” in Tamil or read its English translation.
- **Ask about a memory** — Find a supporting clip or save an unanswered question for later.
- **Home · Record · Stories** — Record with consent, review the transcript and revisit the family timeline.

## Build status

The first Node.js experiment asks Sarvam 105B for a Tamil follow-up based on a fictional story. Offline tests use a mock. Live verification, the web interface and the remaining integrations are pending.

[Full build plan, daily milestones, Sarvam integrations and demo script](Kadhai-Plan.md)

## Proposed stack

Next.js with TypeScript, Tailwind CSS and Framer Motion for the mobile interface. Next.js server routes keep API keys private. Supabase handles authentication, PostgreSQL and private audio storage. Vercel hosts the web app.

## Try the starter

Use Node.js 22+ in this directory. No packages required.

1. Run `node start.mjs --test` for offline checks using a mocked response.
2. For a live request create a private local .env containing SARVAM_API_KEY=your_key and run `node --env-file=.env start.mjs`. This uses your Sarvam credits. Never commit or share the key.
3. Read the question aloud. Check that it asks about a missing detail naturally without inventing a fact. Evidence validation only checks that the phrase occurs in the story.
