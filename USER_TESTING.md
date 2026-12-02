# The Loudest WER! — User Playtest & Problem Report

This report records observations from the November 30, 2026 playtest and proposed improvements.

## User A

- **Test date** — November 30, 2026
- **Playtest lead** — Yuanyuan
- **Participant background** — Some musical experience

### Test objective

The playtest invited new users to try The Loudest WER! and share their first-hand experience. It examined whether they could understand how to play and whether they ran into difficulties selecting pets, creating sounds, or editing music. The feedback was used to identify problems and propose improvements.

### A01 — The Home Page lacks onboarding

**User Feedback** — On arriving at the Home Page, the participant did not know what to do next or whether they needed a pet of their own.

**Suggested Improvement** — Add a short introduction on the Home Page that explains the basics and points new users to the next step.

![User A playtest photo for issue 1, Home Page onboarding](assets/user-testing/user-a-01.jpg)

### A02 — The purpose of making music is unclear

**User Feedback** — The participant did not understand how pet sounds relate to making music or what the main goal of creating music in the game was.

**Suggested Improvement** — Add a brief introduction explaining how users can make music with pet sounds and what they can create.

**Screenshot** — No screenshot available.

### A03 — Adoptable pets lack sound previews

**User Feedback** — Pet Adoption offered no sound previews, so the participant could not hear how the virtual pets sounded before choosing one.

**Suggested Improvement** — Add preset sounds or a preview control to Pet Adoption so users can hear each pet before choosing it.

**Screenshot** — No screenshot available.

### A04 — Pet appearance customization

**User Feedback** — The participant wanted to customize their pet's appearance to make the character feel more personal.

**Suggested Improvement** — Consider adding appearance customization in a future update, such as changing a pet's features or colors.

**Screenshot** — No screenshot available.

### A05 — The interface is too complicated

**User Feedback** — The participant found the number of buttons and the overall interface complex and needed considerable time to learn how to use it.

**Suggested Improvement** — Simplify the layout, remove unnecessary buttons, and emphasize the main functions so users can find the controls they need.

**Screenshot** — No screenshot available.

### A06 — The Tempo Control is unclear

**User Feedback** — The participant did not understand what the Tempo Control adjusted or how changing it would affect the music.

**Suggested Improvement** — Add a short explanation next to the Tempo Control that defines beats per minute (BPM). Use a simple example to show how changing the BPM makes the arrangement play faster or slower.

![User A playtest photo for issue 6, Tempo Control](assets/user-testing/user-a-06.jpg)

### A07 — Manual Compose is difficult for beginners

**User Feedback** — The participant questioned whether someone without a musical background could understand and use Manual Compose.

**Suggested Improvement** — Simplify the Manual Compose workflow and add clear cues and explanations to help users without musical experience get started.

**Screenshot** — No screenshot available.

### A08 — Pet selection and Pet Adoption are hard to distinguish

**User Feedback** — The participant did not understand the difference between choosing an existing pet and using Pet Adoption to adopt a virtual pet. They were unsure which route to take to start playing.

**Suggested Improvement** — Explain the difference between selecting an existing pet and using Pet Adoption, and show users when to choose each option.

![User A playtest photo for issue 8, pet selection and Pet Adoption, first view](assets/user-testing/user-a-08-1.jpg)

![User A playtest screenshot for issue 8, pet selection and Pet Adoption, second view](assets/user-testing/user-a-08-2.png)

### Improvement priorities

- **First priority** — Improve Home Page onboarding, simplify the interface and controls, and explain the Tempo Control.
- **Second priority** — Add sound previews in Pet Adoption, make Manual Compose easier to use, and clarify the distinction between pet selection and Pet Adoption.
- **Later improvements** — Add pet appearance customization and expand the introduction to gameplay.

### Planned fixes and retest

After making changes based on the findings, invite users back to check whether the issues have been resolved. Focus the retest on whether new users can follow the Home Page guidance, quickly find the main functions, understand the Tempo Control, use Manual Compose without a musical background, and distinguish pet selection from Pet Adoption. Retest results are pending.

### Test summary

The participant was unsure how to get started on the Home Page and found the interface time-consuming to learn. They also wanted clearer explanations of what they could create with pet sounds, how the Tempo Control affects the music, and when to use Pet Adoption. Their feedback highlighted the need for more guidance in Manual Compose for people without a musical background.

## User B

- **Test date** — November 30, 2026
- **Test type** — Playtest with a real user

### B01 — The Home Page lacks a clear Start button

**User Feedback** — On reaching the Home Page, the participant did not know how to start and suggested adding a prominent Start button.

**Suggested Improvement** — Add a clearly visible Start button on the Home Page so users can start playing directly.

![User B playtest photo for issue 1, Home Page and starting point](assets/user-testing/user-b-01.jpg)

### B02 — Dragging a pet leaves a duplicate behind

**User Feedback** — After the participant dragged a pet on the Home Page, a copy remained visible at its original location.

**Suggested Improvement** — Check the drag and position-update logic so the original location is cleared when the pet moves.

![User B playtest photo for issue 2, duplicate pet after dragging](assets/user-testing/user-b-02.jpg)

### B03 — The instructions do not make it clear where to select a pet

**User Feedback** — The participant could not tell from the prompt whether they needed to go to the Music Studio to choose a pet.

**Suggested Improvement** — Clarify where pet selection starts and what steps to follow. Make the instructions consistent across pages.

![User B playtest photo for issue 3, pet selection instructions](assets/user-testing/user-b-03.jpg)

### B04 — It is unclear whether recordings can be reused

**User Feedback** — The participant wanted to know whether a pet sound recorded on the current page could be reused later to avoid recording it again. They also wanted to know where to find previous recordings.

**Suggested Improvement** — Provide a place to save and manage recordings so users can view, find, and reuse them.

**Screenshot** — No screenshot available.

### B05 — The next step after creating a pet is unclear

**User Feedback** — The participant found it inconvenient to use the navigation bar to reach the next page after creating a pet.

**Suggested Improvement** — Review the flow after pet creation and use clear button placement and labels to communicate the next step.

**Screenshot** — No screenshot available.

### B06 — An added pet does not appear on the stage

**User Feedback** — The participant added their own pet, but it did not appear on the stage.

**Suggested Improvement** — Check how newly added pet data reaches the stage and ensure the stage displays the pet.

![User B playtest photo for issue 6, stage after adding a pet](assets/user-testing/user-b-06.jpg)

### B07 — Selecting a pet expression has no visible effect

**User Feedback** — The pet's appearance stayed the same when the participant selected different expressions.

**Suggested Improvement** — Check how expression selection connects to the pet's animation or visual state and ensure the display updates when users choose another expression.

**Screenshot** — No screenshot available.

### B08 — The Music Studio contains too much text

**User Feedback** — The participant found the Music Studio instructions time-consuming to read and suggested more visual guidance.

**Suggested Improvement** — Trim unnecessary text and use icons, animations, and contextual prompts to guide users through music creation.

**Screenshot** — No screenshot available.

### B09 — Too many features are visible at once

**User Feedback** — The participant found the page harder to use with so many features grouped together and expanded at the same time.

**Suggested Improvement** — Group related features, collapse secondary controls until needed, and emphasize the main action on each page.

**Screenshot** — No screenshot available.

### B10 — Export placement and full-screen stage access need improvement

**User Feedback** — The participant wanted the Export button to be repositioned and asked for a full-screen option in the stage settings.

**Suggested Improvement** — Reposition the Export button and add a full-screen option to the stage settings to support music creation and presentations.

**Screenshot** — No screenshot available.

### B11 — Uploaded pet images have opaque backgrounds

**User Feedback** — The uploaded pet image did not have a transparent background, which affected how the pet looked on the stage.

**Suggested Improvement** — Improve image upload and background handling so users can use transparent images and pets can blend into the stage.

![User B playtest photo for issue 11, uploaded pet image background](assets/user-testing/user-b-11.jpg)

### B12 — Instrument playback does not match the selected instrument

**User Feedback** — The participant heard a sound that did not match the instrument they selected.

**Suggested Improvement** — Check the mapping between instruments and audio assets so each selection plays the correct sound.

**Screenshot** — No screenshot available.

### B13 — The stage display is too small

**User Feedback** — The participant wanted a larger stage so the pets and musical performance would be more prominent.

**Suggested Improvement** — Enlarge the stage display, improve its layout, and consider giving users an option to expand it.

**Screenshot** — No screenshot available.

### B14 — Manual Compose is difficult without a musical background

**User Feedback** — The participant thought users without a grounding in music theory might struggle to understand the controls and features in Manual Compose.

**Suggested Improvement** — Add visual cues and simple instructions to Manual Compose so users without musical experience can complete a composition.

**Screenshot** — No screenshot available.

### B15 — Moving between pages interrupts the workflow

**User Feedback** — The participant wanted a smoother experience without having to switch pages repeatedly through the navigation bar to complete tasks.

**Suggested Improvement** — Improve the transitions between pages and reduce unnecessary navigation so users can follow the creation workflow naturally.

**Screenshot** — No screenshot available.

### Test summary

1. **Functionality and interaction** — Dragging pets left duplicates, added pets failed to appear on the stage, expression changes had no visible effect, and instrument sounds did not match the selected instruments.
2. **Interface and usability** — The Home Page lacked a clear starting point, too many features were open at once, the Music Studio had too much text, and the stage was too small.
3. **Music creation** — It was unclear how to find and reuse recordings, and the participant thought Manual Compose could be difficult for users without musical experience.

The proposed next step is to fix the problems that interfere with normal use, then improve the layout and workflow and conduct another playtest.
