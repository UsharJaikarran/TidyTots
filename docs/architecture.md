# Technical architecture

Tidy Tots is a React Native application using TypeScript and Expo. The architecture shown describes the saved December 28 update snapshots, not a complete deployed system.

![Architecture diagram](architecture.png)

## Responsibilities

- **Welcome/menu (index.tsx):** renders the menu, refreshes saved progress when focused, and prevents duplicate route launches.
- **Expo Router:** switches between the menu, Toy Box Time (toy-box.tsx) and Bookshelf Buddies (bookshelf.tsx).
- **Activities:** process touch gestures using PanResponder, evaluate measured bounds and update placement state. A completed activity awards stars and triggers celebration feedback.
- **Tilly + audio:** reusable sprite animation component (Tilly.tsx) and voice hooks (TillyVoice.ts / BookshelfVoice.ts) deliver guided and encouraging responses. Expo Audio plays clips; cleanup prevents stale callbacks after cancellation.
- **Progress service (gameProgress.ts):** validates level IDs, serializes storage writes, reads stored rewards, aggregates progress, and determines whether a level is unlocked.
- **AsyncStorage:** persistent on-device key–value storage. No server is required by this implementation.
- **Responsive layout helper:** adjusts UI scaling according to window dimensions, keeping touch coordinates within the actual measured coordinate system.

## Completion flow

1. A player moves a toy or book into the matching target.
2. The level measures the intended target and validates the drop location.
3. The game records a valid placement and gives feedback; duplicate placements and stale callbacks are guarded.
4. When all required items are placed, the activity initiates a save of three stars and triggers completion feedback.
5. On return, the menu requests current progress. The progress loader waits for an outstanding write and calculates total stars and the next unlocked level.
6. The Level 2 route also checks access independently.

The diagram omits internal UI details, assets, animation timing and sequence configuration. It represents design and implementation, not external services or measured outcomes.
