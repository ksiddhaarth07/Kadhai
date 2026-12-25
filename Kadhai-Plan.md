# Kadhai | கதை
Team Tomohawk · Sarvam Year-End Hackathon · Track 06 · Call Family More
25–30 December 2026

## Why call again?
A grandchild wants to call Paati but often runs out of things to say. Kadhai turns one detail from a family story into a reason to pick up the phone again. The primary measure is how many saved questions lead to a conversation the user marks complete. Opening the dialler alone does not count.

## The 90-second demo
Use a fictional story recorded by a consenting teammate. Start with the phone in the grandchild’s hands.

1. **0–15s · Today.** Show the question “Paati, what did you buy with your first salary?” Tap to hear it in Tamil. Open the phone dialler or copy the question. Never record a phone call.
2. **15–35s · Tell a story.** In a separate, consented recording, Paati taps one large button and says “என் முதல் சம்பளத்தில் அம்மாவுக்கு ஒரு நீலப் புடவை வாங்கினேன்.” She bought her mother a blue sari. Offer replay, retry, review and save. Discard cancels the draft.
3. **35–55s · Storybook.** Show the original audio beside the editable transcript and English translation. Record the date of telling. Leave the year of the event unknown unless supplied.
4. **55–70s · Ask.** Search “What colour was the sari?” Show the matching sentence, its timestamp and a play button that seeks into the original recording. Never voice an answer as Paati.
5. **70–90s · Next call.** Ask “How did her mother react?” Show “We haven’t heard that part yet.” Save “Paati, what did your mother say when she saw the sari?” to Sunday’s call card. Mark the conversation complete manually and link a new story to it.

## Build in this order
| Date (IST) | Deliverable | Pass condition |
|---|---|---|
| Dec 25 | Isolated repo, fictional story, first 105B request | A short Tamil question appears and its supporting phrase occurs in the transcript. Confirm public repo and first progress update separately. |
| Dec 26 | Phone-friendly recorder, Saaras and Bulbul | A 20-second Tamil clip can be recorded, replayed, transcribed and corrected. Handle denied microphone access. |
| Dec 27 | Storybook, Translate and call cards | Save a story, reload it, switch language and save a follow-up. On mobile, dial only on an explicit tap. |
| Dec 28 | Token Factory search, Prism and source playback | Search across three stories, play the matching sentence, and turn an unknown into a question. |
| Dec 29 | Private access, testing, deployment and rehearsal | Two testers finish without coaching. A different family cannot retrieve the story. Public demo uses fictional data. |
| Dec 30 | Submit early and verify | Open the live URL in a fresh browser, check README and demo video, then submit through the final channel announced on Discord. Check exact cutoff there. |

## Sarvam integration contracts
| Product | Input → output | Failure handling |
|---|---|---|
| Saaras v4 | Up to 25 seconds of audio → Tamil transcript and timed segments | Keep original playable. Retry or allow manual text. |
| Sarvam 105B | Reviewed story → short title, evidence phrase and one open question | Check evidence against transcript. Fall back to a user-written question. |
| Bulbul | Approved prompt → spoken Tamil or English | Show text and replay button. Never synthesize family testimony. |
| Sarvam Translate | Reviewed Tamil segments → English subtitles with original segment IDs | Keep Tamil visible. Mark translations separately. |
| Token Factory embeddings | Embed English subtitles and English search queries using embeddinggemma-2 → rank segments by cosine similarity | For Tamil queries translate first. Offer transcript browsing if search fails. |
| Prism | Query and top segments → answered, unclear or missing | Show an original excerpt only for answered. For unclear let the user inspect possible matches. For missing offer a call question. |

If all six work, add Document AI for a typed family letter with a page reference and a suggested call question. Then try Voice Agents for hands-free storytelling. Test Hindi only after Tamil and English pass. Leave voice cloning, automatic outbound calls, long interviews and public sharing out of the sprint.

## Implementation notes
Use one Next.js TypeScript app with server routes, Supabase Auth, Postgres and a private audio bucket. Keep keys server-side. For a small demo rank permitted segments in memory. No separate search service needed.

- Today shows one relative, a question, a date and Call / Copy / Done controls. Store the phone number locally and keep it out of model requests.
- Record requires consent before sending audio to Sarvam. Keep drafts temporary. Limit to 25 seconds and allow another clip. Test mobile microphone access on HTTPS.
- Storybook groups stories by relative. Save original timed text separately from corrections. Regenerate translations and search data after edits. If timing is uncertain, play the whole clip.
- Tables cover family membership, relatives, stories, timed segments and call questions. Each question links to its source story and optionally a reply story. Enforce family membership on every read and write, including audio downloads. Use short-lived signed audio URLs.
- Delete removes recordings, text, translations, embeddings and derived prompts. Use fictional stories only until access and deletion tests pass. Keep public demo sessions isolated and rate-limit requests.

## Test before pitching
Create three sample stories about a sari, a bicycle and a school trip. Try six answerable questions and four missing facts, including salary amount and the mother's reaction. Target at least five correct clips and zero invented answers. Record actual results before quoting any score. Test Tamil names, mixed English/Tamil, silence, poor network, duplicate taps and deletion.

## Team split
One person owns mobile screens and playback. One owns speech, translation and question generation. One owns storage, search and access checks. One owns test recordings, deployment, README and the demo. If solo, work down the date table and cut optional features first.

## Submission checklist
Keep credentials and real recordings out of Git. Commit daily. Show each working integration in the README. Share progress with @SarvamAI and @SarvamForDevs and #SarvamYearEndHackathon, then register the posts through the event form. Send product feedback with concrete examples. Leaderboard updates are separate from final submission.

## Developer references
- https://docs.sarvam.ai/api/api-guides-tutorials/speech-to-text/how-to/word-level-timestamps
- https://docs.sarvam.ai/api/api-guides-tutorials/models/bulbul
- https://docs.sarvam.ai/api/token-factory/chat-completions
- https://docs.sarvam.ai/api/token-factory/embeddings-api
- https://docs.sarvam.ai/api/token-factory/models/sarvam-prism
