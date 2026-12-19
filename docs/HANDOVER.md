# Notibra handover · 0.5.0

## Verified checkpoint

M06-01 is complete. The owner confirmed [#20](https://github.com/ibrahem0alhaj/Notibra/pull/20) merged. Verified main at `cf0f87cf06b1ab77b5974879397bb2a3e43e1480`. Recorded PR and main CI passed. See the [checkpoint history](TASKS.md#earlier-checkpoints), [test report](TEST_REPORT.md) and [fictional walkthrough](../README.md).

The docs-only branch `docs/lean-workflow-ui-roadmap` starts at that commit. It changes the workflow and [delivery order](ROADMAP.md#delivery-order) without changing the app. Its merge and green main CI are prerequisites for UI-01.

## Pending issues

Use fictional data only, in memory. The [clinical drafts](CLINICAL_CONTENT.md) still need independent clinical, bilingual and local protocol review. Privacy review, physical devices, assistive technology and installed offline reload remain open. See [deferred scope](ROADMAP.md#deferred-scope).

## Copyable continuation

```text
UI-01 · Notibra UI cleanup only. Follow AGENTS.md and master §0A.
Branch from latest main only after the docs/lean-workflow-ui-roadmap PR merges and main CI is green.
Read docs/HANDOVER.md, docs/TASKS.md “UI-01 acceptance” and master §§13, 18, 32.
Fix only gaps you verify. Remove the random # code from the mobile header. Remove all English and Arabic practice-use reminders, including startup, with no replacement. Keep fictional-data and clinical review limits documented. Remove visible #number suffixes from complaint and warning labels, including presentations.
Check mobile and desktop in English and Arabic, including RTL, readable repeated complaints, all four formats and evidence links to the right episode. Preserve internal IDs, clinical warnings and privacy safeguards.
Open one PR for review and stop. Do not merge or deploy. M06-02 body map is separate.
```
