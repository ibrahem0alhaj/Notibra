import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  base: './',
  plugins: [react(), tailwind()],
  // Keep the growing bilingual bank in eagerly imported local assets.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'references',
              test: /[/\\]src[/\\](domain[/\\]|content[/\\](sources|upperGiSources|abdominalSources|formats)\.ts)/,
            },
            { name: 'teaching', test: /[/\\]src[/\\]content[/\\]teaching\.ts/ },
            {
              name: 'musculoskeletal',
              test: /[/\\]src[/\\]content[/\\](back|joints|movement|muscle|musculoskeletal|mucocutaneous|rheumatologySources|raynaud)\.ts/,
            },
            {
              name: 'haematology',
              test: /[/\\]src[/\\]content[/\\](bleeding|bruising|fatigue|haematology|lymphadenopathy|nightSweats|oncology|recurrentInfections|pallor)\.ts/,
            },
            {
              name: 'exposures',
              test: /[/\\]src[/\\]content[/\\](travel|exposure|contacts|events|vaccination|preventionSources|animals|foodWater|eventSources)\.ts/,
            },
            {
              name: 'mental-health',
              test: /[/\\]src[/\\]content[/\\](mentalHistory|mentalSources|mood|anxiety|panic|perceptions|mentalChanges|beliefs|mania|sleepDisturbance|substanceUse|substanceSources|behaviourChange|selfHarm|suicide|functionalImpairment)\.ts/,
            },
            {
              name: 'neurology',
              test: /[/\\]src[/\\]content[/\\](dizziness|dizzinessSources|neurologicalEvents|neuroEventSources|neurologicalDeficits|tremor|gait|seizure|lossOfConsciousness)\.ts/,
            },
            { name: 'history', test: /[/\\]src[/\\]content[/\\]/ },
          ],
        },
      },
    },
  },
})
