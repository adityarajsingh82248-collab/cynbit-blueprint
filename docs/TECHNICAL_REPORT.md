# Cynbit Blueprint 2.0 — Technical Report

## 1. Executive summary

Blueprint 2.0 is an independent technical-assessment prototype for a guided project-discovery experience. It converts early customer intent into structured requirements, transparent service recommendations and a preliminary technical blueprint, then persists a qualified inquiry in a separate MongoDB database.

## 2–5. Existing analysis, shortcoming and proposal

### Verified public observations (reviewed 7 December 2026)

- Cynbit’s home page presents AI automation, custom software development, cloud infrastructure and technical SEO as core domains, and describes a discovery-to-deployment lifecycle.
- The Services page explicitly lists autonomous agents, LLM automation, AI voice agents, AI stack integration, full-stack development, backend systems, cloud infrastructure, legacy migration, technical SEO, CRM automation and funnel optimisation.
- The Contact page calls its contact form “The Blueprint” and visibly asks for full name, email address, optional company, optional industry and “Your Message.” It says the team will analyse requirements before connecting.
- The public case-study directory categorises published studies as Software Development, Cloud Strategy or Digital Marketing, including titles such as WizHealth, Sofiasa, Cloudy Tales and Marketing Addict.

### Careful interpretation

The visible form does not show fields for scope, budget, timeline, existing stack or service objectives. That makes a guided, optional discovery step a reasonable enhancement. This does **not** establish what happens in Cynbit’s private backend, sales process, CRM, or internal discovery calls. The prototype makes no claims about those systems.

### Proposed improvement

Add a standalone guided layer before submission: collect business context, selected goals, goal-specific questions, planning parameters, then return a clearly labelled preliminary recommendation. The proposal preserves the public language of “Blueprint,” discovery and architecture while introducing no official pricing or promises.

## 6. Customer journey

| Existing visible journey | Prototype journey |
| --- | --- |
| Contact page → general contact fields/message → submit | Context → objectives → dynamic requirements → planning parameters → preliminary blueprint → structured submit |
| Customer describes need unaided | Customer receives only relevant prompts and can review the resulting summary |
| Public case studies are browseable independently | Metadata is matched to declared industry/objectives as an optional inspiration signal |

## 7. Stack and rationale

React + Vite provides a fast responsive interface; React Hook Form supports lightweight interactive validation; Axios provides an explicit API boundary; Lucide icons remain accessible SVG controls; jsPDF exports the client-visible blueprint. Express and Zod provide small, testable REST endpoints; Mongoose targets MongoDB Atlas; JWT/bcrypt secure the small administrator surface. The solution uses JavaScript end-to-end as requested.

## 8. Architecture

```text
Browser (React Router, React Hook Form, local progress)
                 │ HTTPS JSON
Express app → route → controller → service layer → Mongoose models → MongoDB Atlas
                         │
                   deterministic rules/catalogue
```

The server regenerates every submitted blueprint. It never accepts a client-computed recommendation as authoritative.

## 9. Database design

- `Inquiry`: contact, discovery, generated blueprint, reference ID, fingerprint, status and timestamps. `referenceId` and `fingerprint` are indexed and unique.
- `Admin`: normalized email, bcrypt password hash and timestamps.
- `Service` and `CaseStudy` models are represented as a reviewed, versioned static catalogue in this prototype because the source material is public, small and directly traceable. A production evolution could migrate these into editorial collections.

## 10. Recommendation algorithm

`recommendation.service.js` maps objectives to only publicly described service groups. Each compatible objective receives the service’s configured weight; specific signals add small, explainable weights (manual workflows for automation, application type for full-stack, on-premise/mixed infrastructure for cloud, and existing web presence for technical SEO). It selects the three highest nonzero services. Case studies are similarly matched using published categories/title summaries and simple tags. `complexity.service.js` scores number of objectives, integration count, AI/cloud/modernisation and a compressed delivery desire. Same input always produces same result.

These are deliberately configurable prototype rules — not a claim of Cynbit’s internal sales or estimation methodology.

## 11. API implementation

All endpoints use `{ success, data }` or `{ success, error }` envelopes. Zod rejects invalid payloads with 422. Admin endpoints require a bearer JWT. Inquiry listing supports `page`, `limit`, `status` and `search`. The frontend relies on the API blueprint endpoint before showing the review stage.

## 12. Security considerations

- Passwords are hashed with bcrypt; public admin registration is absent.
- JWT secret, database URI and allowed CORS origin are environment values and are excluded from Git.
- Helmet, a 15-minute API rate limit, body-size limit, Zod validation and centralized error handling reduce common attack surface.
- Submission fingerprints prevent identical repeated inquiries.
- Browser persistence is limited to the guided form state. Production should further omit/expire any contact data and publish a privacy notice.

## 13. Implementation methodology

The work proceeded from public-site evidence → catalogue/rules → secured backend contracts → responsive wizard → documentation/deployment scaffolding. The interface uses a light surface, deep teal accents, rounded buttons and generous typography inspired by Cynbit's public site, without copying its implementation.

## 14. Testing methodology and actual results

On 8 December 2026, `npm test` passed 9 tests across 3 files, frontend and backend ESLint passed, and the frontend production build succeeded. Tests cover health, input validation, deterministic recommendations, complexity, conditional questions, unauthenticated admin access and a simulated concurrent-duplicate conflict. Production-only npm audits reported zero vulnerabilities after dependency updates. The live frontend and health endpoint were reachable; the deployed database connection passed a database-dependent validation check. The user reported successfully submitting a test inquiry and provided screenshots showing its confirmation and presence in the admin list. Automated browser, mobile, accessibility, real persistence and authenticated end-to-end tests have not been completed.

## 15. Expected business impact

The expected qualitative benefit is a more legible first conversation: prospective customers can recognise relevant service areas while the team receives scope signals in a consistent structure. No conversion, response-time, ROI or performance figures are claimed because none were measured for this prototype.

## 16. Screenshots

### Home

![Blueprint home page](screenshots/home.png)

### Guided discovery

![Business context step of the discovery wizard](screenshots/discovery.png)

### Inquiry confirmation

![Confirmation after a test inquiry](screenshots/confirmation.png)

The supplied administrator screenshot was excluded because it contained personal email addresses. A screenshot of the generated blueprint is not yet included.

## 17. Deployment

The frontend is deployed at https://cynbit-blueprint-aftf.vercel.app/ and the API at https://cynbit-blueprint-sepia.vercel.app/ using separate Vercel projects and MongoDB Atlas. The backend uses `MONGODB_URI`, `JWT_SECRET` and `CLIENT_ORIGIN`; the frontend uses `VITE_API_URL`. Admin initialization is run separately using the controlled setup script. `render.yaml` is an alternative deployment configuration.

## 18. Known limitations

The dashboard includes search, status filtering, details and updates, but no audit trail. The static public catalogue should receive an editorial review when the public website changes. The prototype has no email delivery, accessibility test runner or end-to-end browser tests. In-memory rate limiting is per serverless instance, and the Atlas access list currently permits connection attempts from all IPs. This is an assessment deployment, not a production security posture.

## 19. Future enhancements

- Admin audit records and shared persistent rate limiting
- Time-expiring encrypted draft handling and consent controls
- CMS-managed catalogue and case-study metadata
- Playwright plus axe automated accessibility regression suite
- Transactional confirmation email from the prototype’s own domain
- Authentication throttling and token rotation/revocation

## 20. Conclusion

Blueprint 2.0 demonstrates a focused, production-oriented way to deepen Cynbit’s public “Blueprint” inquiry concept. It prioritises a complete customer journey, deterministic explainability, validated persistence and maintainable boundaries over speculative automation or unsupported claims.
