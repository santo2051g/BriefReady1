# BriefReady Studio — DarkElixir / CODEASTRA

A complete frontend-only React + Vite demonstration workspace. No backend, API key or database required. Mock mode is the default.

## Run locally
Install Node.js 20+ and run from this folder:

```sh
npm install
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173). `npm run build` creates a static production build; `npm run preview` serves it. `npm test` runs the mock-service tests.

## Demo walkthrough
The overview includes three seeded example projects. Open an existing project or choose New project, paste a client message (or load a sample), then Analyse & create project. Inspect requirement evidence, filter by category/status, edit and export the brief, check deliverables, record answers, and mark the draft reviewed. Projects can be renamed, archived, restored, deleted and exported. Settings provides a workspace export and reset.

## Backend integration
Copy `.env.example` to `.env.local`. To use a real backend, set `VITE_USE_MOCK=false` and `VITE_API_BASE_URL=http://localhost:8000` (or deployed API origin). Restart Vite. Implement `POST /api/analyze` accepting `{ "request": "original client message" }`. Configure CORS for the frontend origin. Keep LLM/API keys on the backend; never put secret keys in VITE variables.

The frontend calls `src/api.js`; both providers share the same response contract. Example shape:

```json
{
  "request": "Build a website with user login.",
  "requirements": [{"id":"r1","title":"User login","category":"Feature","status":"Confirmed","evidence":"user login","detail":"Explicitly stated","question":"","priority":"Medium"}],
  "brief":{"overview":"Website","scope":"User login","timeline":"To be confirmed","responsibilities":"To be confirmed","constraints":"To be confirmed","acceptance":"To be confirmed","pending":"To be confirmed"},
  "checklist":[{"id":"r1","text":"User login","done":false}],
  "questions":[{"id":"r2","text":"What is the deadline?","priority":"High","requirement":"Delivery date"}]
}
```

Statuses are exactly Confirmed, Unclear, Missing. Priorities are High or Medium. Evidence should be an exact substring of the original request, or null when missing. IDs should be unique within each array. Do not silently classify assumptions as confirmed. Validate model responses on the server. The adapter validates the basic shape and preserves the submitted original request.

`src/store.js` is the local project repository. Replace it with authenticated server-side project persistence later if needed; the analysis endpoint switch alone does not sync local projects to a server. A production app should add authentication, authorisation, retention policies, error monitoring and privacy controls.

## Current limitations
Mock analysis is limited rule-based extraction, not a general-purpose AI model. It can miss negation, context, and unfamiliar requirements. Seed projects are illustrative even in API mode. The confirmed-share metric is a count ratio, not a validated readiness score. Recording answers and editing the brief do not automatically change extracted requirements; human review remains necessary. All projects are stored unencrypted in browser localStorage, so avoid confidential information. No real authentication, collaboration, external messaging or payment features are included. The workspace export is JSON, and brief export is Markdown. No claims of completed real-world research or production readiness are made.

Respect the hackathon build-window rules and disclose prebuilt/AI-assisted work where required.
