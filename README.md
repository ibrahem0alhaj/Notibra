# Notibra

A browser-local medical history workspace for **fictional adult practice only**. M02 supports concurrent chest pain, breathlessness, cough, fever, abdominal pain and headache histories in English and Arabic. No clinical validation, triage, diagnosis, treatment advice or real-patient approval. Never wait for a form to finish before involving appropriate supervising or emergency staff.

## In Codex Cloud

Use the existing private checkout at `/workspace/Notibra`, Node 24 LTS and npm. No account, API key, remote database or personal installation is needed to run the application.

```sh
cd /workspace/Notibra
npm ci --prefer-offline
npm run dev -- --host 127.0.0.1 --port 3000 --strictPort
```

Skip installation when the environment has already restored matching dependencies. Use the Cloud browser inside the VM. See [Cloud operations](docs/CLOUD.md) for private preview and recovery.

| Command | Purpose |
|---|---|
| `npm run typecheck` | Strict TypeScript |
| `npm run lint` | ESLint, zero warnings |
| `npm run validate:content` | Validate and list versioned bilingual questions, dependencies and warning IDs |
| `npm test` | Vitest engine and integration suite |
| `npm run build` | Static production output in dist |
| `npm run check` | All five checks above in order |
| `npm run test:e2e` | After build, runs Playwright against a temporary production preview on VM port 4173 |
| `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` | Inspect the build separately |
| `npm run format` | Format source and tests |

## Try a fictional encounter

1. Start with an empty session. Enter age 56. Search for CP or ألم الصدر and explicitly choose **Chest pain**. Enter **No** for current pain and **Unknown** for breathlessness. Leave cough unanswered.
2. Open **Exertional pattern**. Record exertional pain, a lower threshold and relief with rest as **Yes**. Enter four minutes to relief and 350 m walking distance. The warning stays visible outside this section. Select it to inspect the trigger and outstanding checks.
3. In **Presentation**, click the sentence about walking to inspect its answer and jump to it. Expect an explicit denial of ongoing pain, no claim about cough or breathlessness, and missing questions below the narrative.
4. Change exertional pain to **No**. The threshold warning and dependent statements leave the active view. Review retains the prior values. Choose **Yes** again. Confirm each still-relevant value before reuse, including nested relief time.
5. Set the interface, patient questions and report independently under **Languages**. Use **Clear session** to start over. Closing or reloading also loses this case. Never enter real details.

## Try multiple complaints

Choose **Add complaint** from the interview to return to the picker. Record current chest pain in one episode and current breathlessness in another. Review the two linked triggers. Mark the warning as seen, change a trigger and check the session history in Review. Acknowledgement never means clinical clearance.

Record smoking once under Social history. Add abdominal pain and headache with different locations and peak scores. Use Presentation to jump back to the exact episode. Under **Review accounts**, add a different collateral answer to a recorded question. Check that the disagreement is withheld from the report until explicitly resolved.

Under **Chief complaint**, order episodes manually and enter approximate durations in Symptom history. Split moves selected response groups with their follow-ups. Merge is for duplicate episodes of the same pathway only. Inspect the preview, then verify competing accounts and inactive children in Review. Enter no real data.

The browser needs the static assets on first load. The loaded interview runs without external requests. No installed offline reload, saves or exports yet. The general fallback has no symptom-specific safety rules. An authorized future HTTPS static host could serve the contents of dist at a directory URL with a trailing slash. Relative asset paths and a single document require no API or router. Review CSP, caching, permissions and framing headers first. No deployment is authorized.

[Architecture](docs/ARCHITECTURE.md) · [Content and references](docs/CLINICAL_CONTENT.md) · [Safety and privacy](docs/SAFETY_PRIVACY.md) · [Tests](docs/TEST_REPORT.md) · [Roadmap](docs/ROADMAP.md) · [Tasks](docs/TASKS.md) · [Handover](docs/HANDOVER.md)
