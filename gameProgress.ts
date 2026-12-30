import AsyncStorage from "@react-native-async-storage/async-storage";

// Add more level IDs here as we build them.
const LEVEL_IDS = [1, 2];
const KEY_PREFIX = "tidytots:progress:v1:level:";
const STARS_PER_LEVEL = 3;

export type GameProgress = {
  starsByLevel: Record<number, number>;
  completedLevels: number[];
  totalStars: number;
};

function progressKey(levelId: number): string {
  return KEY_PREFIX + levelId;
}

// Serialize writes so a menu read immediately after completion sees the reward.
let pendingWrite: Promise<void> = Promise.resolve();

export function saveLevelCompletion(levelId: number): Promise<void> {
  if (!LEVEL_IDS.includes(levelId)) {
    return Promise.reject(new Error("Unknown level"));
  }
  const write = pendingWrite.catch(() => {}).then(() =>
    AsyncStorage.setItem(progressKey(levelId), String(STARS_PER_LEVEL))
  );
  pendingWrite = write;
  return write;
}

export async function loadGameProgress(): Promise<GameProgress> {
  // A failed write must not prevent reading an earlier successful save.
  await pendingWrite.catch(() => {});
  const values = await Promise.all(
    LEVEL_IDS.map(async levelId => ({
      levelId,
      value: await AsyncStorage.getItem(progressKey(levelId)),
    }))
  );

  const starsByLevel: Record<number, number> = {};
  for (const { levelId, value } of values) {
    starsByLevel[levelId] = value === String(STARS_PER_LEVEL)
      ? STARS_PER_LEVEL
      : 0;
  }
  const completedLevels = LEVEL_IDS.filter(id => starsByLevel[id] === STARS_PER_LEVEL);
  return {
    starsByLevel,
    completedLevels,
    totalStars: Object.values(starsByLevel).reduce((sum, stars) => sum + stars, 0),
  };
}

export function isLevelUnlocked(progress: GameProgress, levelId: number): boolean {
  return levelId === 1 || (
    levelId > 1 && progress.completedLevels.includes(levelId - 1)
  );
}
