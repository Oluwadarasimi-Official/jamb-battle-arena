# JAMB Battle Arena
Free JAMB battle game by David Oluwadarasimi / Official Darax.
10 questions, 30 seconds each, vs Maverick Bot or challenge a friend by link
(instant or scheduled meeting time, Africa/Lagos). Installable PWA, works offline after first load.
Questions: 840 reused from Darax JAMB Prep (210 each: English, Biology, Chemistry, Physics).
AI: /api/ai serverless endpoint. Set ONE env var on Vercel to enable live AI:
DARAX_API_KEY (preferred, Official DARAX API darax-flash), or GEMINI_API_KEY, or GROQ_API_KEY.
Without a key the app uses built-in explanations/banter — battles never break.
