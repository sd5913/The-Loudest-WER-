# Pet performance update — 28 November 2026

Based on main `4a7bfbce4d728dc848b91a980080ff474ce446cd`.
Local branch: `lily/pet-moods-vinyl`. This note does not imply publication.

## What changed

- Sample call for Sea Otter and Hamster now uses the recordings already in main.
  Lily's supplied otter MP3 matches the existing file byte for byte. Legacy saved
  songs pointing at nonexistent `*-call.wav` paths resolve to the real recordings.
  Signature voice remains a separate synthesized option. An unavailable sample
  uses the same synthesized buffer for live playback and WAV/video export, with
  a visible fallback status instead of a silent exported track.
- Select a bundled pet on the shared AI/Manual stage to see Gentle, Normal and
  Excited thumbnails on the left. Click to select and preview an action. Auto
  follows the pet's Pitch setting: at or below -3 st = Gentle; at or above +3 st
  = Excited; otherwise Normal. Tone strength of 85% or more also selects Excited.
  This is a deterministic visual rule, not automatic emotion recognition.
  The choice is saved with each track and restored with a saved song.
- All 15 supplied transparent MOV actions are converted to lossless RGBA WebP
  frame sheets at 12 fps, retaining their full 3.5–6 second actions. PNG artwork
  remains the fallback. The shared stage and video export draw the same action
  frames; source-video audio is never mixed into the music.
- My Collection has a real local vinyl player: play/pause, previous/next, seek,
  volume, rotating record, moving tonearm, and pets popping on scheduled beats.
  Muted pets do not pop. Playback uses the existing Studio offline audio renderer
  through a same-origin iframe, so no duplicate sound engine or paid API request
  is introduced. Replay/Edit, Copy local link and Remove remain available.
- Asset packaging includes case-insensitive MP3 names, frame sheets and their
  manifest. ElevenLabs worker routes, request payloads and secrets are unchanged.

## Verification

Desktop Chromium in-app browser, macOS, 1280 × 720. For both added pets:
three starters muted, only beats 1 and 9 enabled, Sample call selected, backing
and AI music off. Tests deliberately supply obsolete sample filenames.

| Check | Sea Otter | Hamster |
| --- | --- | --- |
| Real recording decoded | Pass | Pass |
| Solo WAV peak, decoded PCM | 0.20550098 | 0.08723870 |
| Saved/reopened render peak | 0.20565860 | 0.08705813 |
| Excited choice restored | Pass | Pass |
| Deliberately missing buffer, synthesized export peak | 0.11500267 | 0.10706858 |

The regression compares the first offline render against the reopened offline
render before PCM encoding. Their peaks match; the WAV peak differs slightly
because the browser decodes/resamples the PCM WAV and the samples are quantized.

- A separately downloaded Sea Otter WAV has PCM16 absolute peak 6739 and an
  18.435 second rendered duration including the long source-call tail.
- The production video export after reopening the Sea Otter solo produces an
  MP4 audio track with maximum volume -14.0 dB (FFmpeg volumedetect), not silence.
- The production Hamster solo video has a decoded audio peak of 0.06013233 and
  an 11.712 second audio track. Regression result: PASS.
- Collection playback was exercised with the solo and Jingle Bells trio;
  play/pause and three simultaneous pet-note elements were observed.
- All frontend JS passes JavaScriptCore syntax checking; git diff whitespace
  checks pass. Worker asset build includes all 15 sheets and both original MP3s.
- No paid ElevenLabs generation was invoked. Live provider credentials/quota
  are not tested by these local checks. Mobile CSS is provided; the browser's
  viewport override did not take effect, so mobile rendering is not verified.

## Reproduce

Run `python3 scripts/run-pet-audio-regression.py`, open its printed loopback URL
and click **Run solo checks**. Use its isolated origin so test songs do not
enter a user's normal collection. It tests the real renderer, save/reopen,
missing-buffer fallback and the production video-export UI. It makes no API
calls. `scripts/build-pet-moods.py` documents how to rebuild action sheets from
the original supplied MOVs. See the adjacent asset credits for provenance.

Known existing limit: video length is the chosen musical section plus 1.2s;
WAV preserves a longer source tail, up to the renderer's existing 8s padding.
These are not promised to have identical tail duration. This change does not
implement teacher PR #8's audio-clock scheduling redesign.

![Collection vinyl player](previews/vinyl-player.jpg)

## Approved sketch layout follow-up

Collection now uses one integrated turntable panel: transport at upper left,
a compact song/seek/volume display at upper right, a large elliptical record
cropped at the bottom and a diagonal tonearm. Rotation is inside an ellipse
wrapper so the record does not change shape while spinning. Existing pet PNGs
continue to pop on the saved arrangement's beats. Playback rendering and API
code are unchanged. Pause feedback now explicitly says Paused.

Verified in the actual 794px-wide browser: document scroll width equals viewport
width (794px), panel width 683px, song switching updates title, playback updates
the seek slider and pet notes, pause removes the playing class. Frontend syntax
and Worker asset build checks pass. This follow-up is local, not published.

![Integrated sketch layout](previews/vinyl-player-wide.jpg)

### Record label and custom voice editor
Tap the pink WER! label to play or pause. Save WAV in Collection downloads the prepared mix. In My Pets, upload a photo and adjust zoom, palette and pixel detail. Record or upload audio, inspect its waveform, and set the start and end of an excerpt up to eight seconds. Saving the pet keeps just the chosen excerpt. Select its card to listen or download later.

Browser check with the project's sea otter MP3: trimming 2.00–2.75 seconds produced 18,000 non-silent mono PCM frames at 24 kHz. The pet card offered the named WAV and reopening the pet retained the same clip. Physical microphone capture and saving to a phone's Files app require device testing.
