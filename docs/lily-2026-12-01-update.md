# Lily update — 1 December 2026

- Added preset-call play/stop controls beside adoption pet names.
- Clarified selected-pet and master volume labels in all three interface languages.
- Moved tempo and time signature into collapsed More settings; retained existing controls and listeners.
- Hid tone intensity and echo controls while preserving saved settings and engine bindings.
- Added a shared header account entry, trilingual email-link login dialog, and explicit pet cloud save/restore controls.
- Improved email input contrast with dark text on a light background.

## Verification and limits

Local browser checks covered adoption controls, Manual mode settings, language switching, shared login dialog entry, and email input contrast. `git diff --check` passes. Existing audio/ElevenLabs engine files are unchanged.

Supabase pet backup requires the configured wer_pets table, private wer-pet-media bucket, and owner-only database/storage policies. Email callback destinations must be allowed in Supabase Auth. Full email sign-in and cross-device save/restore remain unverified; songs are not backed up. Local deletion does not remove cloud copies. No automatic cloud upload occurs.
