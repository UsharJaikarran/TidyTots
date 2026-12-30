# Tidy Tots — Learning through Play

**Independent mobile application | Functional prototype · Active development**

Tidy Tots is a child-friendly educational game that turns tidying into interactive adventures. Players help Tilly, an animated teddy bear, sort toys and organize books with matching visual cues, audio guidance, and positive reinforcement.

![Tidy Tots app showcase](images/app-showcase.png)

## Project highlights

| Area | Implementation |
| --- | --- |
| Mobile development | React Native, TypeScript, Expo and Expo Router |
| Interactive gameplay | Touch-based drag-and-drop, measured drop targets, matching and feedback |
| Character experience | Tilly sprite poses, animation and sequenced audio cues using Expo Audio |
| Progress tracking | Local persistent storage with AsyncStorage; three stars per completed level |
| Responsive design | Dimension-based scaling, safe areas and scrollable menus |
| State management | React hooks, refs, cleanup and guarded async operations |

## Current development

- **Level 1 — Toy Box Time:** sort a teddy bear, toy car and blocks into their matching bins.
- **Level 2 — Bookshelf Buddies:** match four books to their corresponding color and picture.
- Level completion rewards, replay, and sequential unlocking.
- Progress saving and restoration across app sessions.
- Planned: more adventures, additional accessibility testing and release preparation.

The app has been reported working by its developer. This repository is a curated portfolio showcase, not the full buildable project or a published App Store product. The screenshots show an earlier Level 1 build; the Level 2 and persistence implementations are represented by source excerpts from the later updates.

## How it works

![Tidy Tots architecture](docs/architecture.png)

The welcome/menu screen routes to interactive levels. Activities evaluate touch input and drive Tilly's animation and voice feedback. Completion saves local progress; the menu reloads the saved state and unlocks the next level.

See [technical architecture](docs/architecture.md) for the component relationships and design rationale.

## Selected source code

- [gameProgress.ts](code/gameProgress.ts) — serialized asynchronous writes, progress aggregation, and sequential level unlocking. Complete small module.
- [responsiveLayout.ts](code/responsiveLayout.ts) — adaptive UI scaling, without changing drag-coordinate calculations. Complete small module.
- [Annotated code excerpts](code/technical-excerpts.md) — focus-aware progress reload, route guards, measured drop-target validation, animation lifecycle and playback cancellation.

Only representative source code is included. Excerpts depend on the private project's surrounding components and are not standalone runnable examples.

## App gallery

| Adventure selection | Level completion |
| --- | --- |
| ![Adventure selection](images/adventure-selection.png) | ![Level completion](images/level-completion.png) |

The gallery contains device mockups made from actual screenshots supplied by the developer, not invented user interfaces.

## Challenges and solutions

| Challenge | Approach |
| --- | --- |
| Progress lost between sessions | AsyncStorage with per-level keys and serialized completion writes |
| Duplicate or out-of-order navigation | A navigation-in-progress ref and sequential unlock guard |
| Accurate target matching | Measured screen-coordinate bounds and a small tolerance; stale callbacks are ignored |
| Animated guidance without stale updates | Animated loops, effect cleanup and playback cancellation |
| Different window sizes | Bounded scale helper for menu and game layouts |

## Development status and limitations

This public showcase deliberately excludes the complete gameplay implementation, production assets, audio files, dependency lockfiles, credentials and device configuration. It does not contain an installable app. No external backend or cloud analytics service is represented in this architecture. No claims of measured educational outcomes, published user adoption or automated test coverage are made.

Created by **Ushar Jaikarran**.
