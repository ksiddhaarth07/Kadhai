# Kadhai feature roadmap

[Overview](README.md) · [Daily milestones and test plan](Kadhai-Plan.md)

The goal is to help families call more often. We’ll track how many saved questions lead to a conversation the family marks complete. A tap on the dialler alone does not count.

## Delivery phases

1. **Foundation** — Test the starter against the live API. Build sign-in, a private family space and a mobile dashboard with one suggested call. Begin with Tamil and English.
2. **Voice recording** — Ask permission before uploading. Offer replay, retry, discard and transcript correction. Use short recordings separate from the call itself.
3. **Storybook and memory search** — Store source audio, timed text and translated captions. Retrieve passages within one family and play the original clip. Make it easy to report a poor match.
4. **Conversation continuity** — Save an unanswered question, schedule a reminder and link a reply. Add missing chapters and a simple family tree if time permits.
5. **Launch** — Verify access controls and deletion, test on phones, prepare a fictional public demo and publish setup instructions. See the [90-second walkthrough](Kadhai-Plan.md#the-90-second-demo).

## Sarvam integration plan

Only the 105B request is currently in the starter. The six core integrations take priority over extensions.

| Product | Planned role | Check before shipping |
| --- | --- | --- |
| Sarvam 105B · core | Draft a title and a follow-up from the reviewed story | Supporting words appear in the transcript and the question assumes no new facts |
| Saaras · core | Transcribe Tamil speech with timestamps | The selected clip contains the answer |
| Bulbul · core | Read a prompt or translated passage aloud | Label synthetic narration and keep original testimony separate |
| Mayura / Sarvam Translate · core | Produce translated captions | Preserve segment links, names and numbers |
| Token Factory · core | Embed passages and queries for semantic retrieval | Retrieve the right story even when the question uses different words |
| Sarvam Prism · core | Classify a match as answered, unclear or missing | Never invent a reply for an unanswered question |
| Document AI · extension | Extract text from a scanned family letter | Show the source page and let the owner correct mistakes |
| Voice Agents · extension | Conduct an optional hands-free interview | Ask one question at a time and respect stop or skip |
| Dictate · extension | Turn spoken reflections into a personal journal entry | Keep drafts private until the author chooses to share |

## Ideas for future releases

| Feature | First useful version |
| --- | --- |
| Living family tree | Tap a relative to see their recordings, photos and timeline. Let the family confirm relationships. |
| Missing chapters | Show counts by topic, such as childhood, school and first job. Offer a question for a topic the storyteller chooses. |
| Digital time capsule | Record a message, choose recipients and a future occasion, then allow cancellation before release. |
| One memory, multiple perspectives | Link separate accounts of one event. Keep each person’s words and attribution intact even when accounts differ. |
| Family documentary | Assemble approved photos, original clips, captions and a timeline into a short film. Require preview before export. |
| Family cookbook | Pair a recipe with the cook’s recording and the story behind it. |
| Autobiographies and printed books | Organise approved memories into editable chapters with source links and printable layouts. |
| Private family groups | Invite relatives, set story-level visibility and revoke access. |
| WhatsApp voice notes | Let the sender opt in to importing a specific message and confirm permission before saving. |
| Offline recording | Keep drafts on the device until the storyteller approves sync. Test interrupted uploads and retries. |
| Android and iOS | Validate the web workflow first, then explore native recording and reminder features. |

## Product safeguards

- Ask separately about recording, AI processing and family sharing. Offer an obvious skip or delete action.
- Keep the original recording distinct from translations, summaries and synthetic narration.
- Limit search to authorised stories before ranking results. Remove derived search data when deleting a memory.
- Use fictional data for public demos. Keep phone numbers, real recordings and secrets out of the repository.
