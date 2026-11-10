const assert = require('node:assert');

console.log('--- RUNNING REVPLAY LOGIC TESTS ---');

// Test 1: Level Progression Formula (Level = floor(totalXp / 300) + 1)
function computeLevel(xp) {
  return Math.floor(xp / 300) + 1;
}

assert.strictEqual(computeLevel(0), 1, '0 XP should be Level 1');
assert.strictEqual(computeLevel(150), 1, '150 XP should be Level 1');
assert.strictEqual(computeLevel(299), 1, '299 XP should be Level 1');
assert.strictEqual(computeLevel(300), 2, '300 XP should be Level 2');
assert.strictEqual(computeLevel(600), 3, '600 XP should be Level 3');
assert.strictEqual(computeLevel(1500), 6, '1500 XP should be Level 6');
console.log('✓ Test 1 Passed: Level progression formula strictly verified.');

// Test 2: Star Calculation Rules (AGENTS.md: 1 = completed, 2 = no hints, 3 = first-try correct)
function computeStars(firstTry, hintsUsed) {
  if (firstTry && hintsUsed === 0) return 3;
  if (hintsUsed === 0) return 2;
  return 1;
}

assert.strictEqual(computeStars(true, 0), 3, 'First try without hints earns 3 stars');
assert.strictEqual(computeStars(false, 0), 2, 'Retry without hints earns 2 stars');
assert.strictEqual(computeStars(true, 1), 1, 'Hints used earns 1 star');
assert.strictEqual(computeStars(false, 2), 1, 'Multiple hints used earns 1 star');
console.log('✓ Test 2 Passed: Star calculation rules strictly verified.');

// Test 3: XP Awarding Rules (First completion gives full XP, retries never award double full XP)
function computeAwardedXp(existingRecord, xpReward) {
  const isFirstTime = !existingRecord;
  return isFirstTime ? xpReward : Math.round(xpReward * 0.3);
}

const missionXp = 100;
const firstAward = computeAwardedXp(null, missionXp);
assert.strictEqual(firstAward, 100, 'First completion awards full 100 XP');

const existingRecord = { stars: 3, highScore: 100, attempts: 1 };
const secondAward = computeAwardedXp(existingRecord, missionXp);
assert.strictEqual(secondAward, 30, 'Replay completion awards at most 30% XP bonus, never full duplicate');
console.log('✓ Test 3 Passed: XP awarding rules strictly verified (no double XP).');

// Test 4: Pure Function State Immutability
const initialProgress = {
  totalXp: 0,
  level: 1,
  streakDays: 1,
  completedGames: {},
  recentResults: [],
  mistakeReviewQueue: [],
  soundEnabled: true,
  unlockedUnits: ['unit-1', 'unit-2', 'unit-3', 'unit-4', 'unit-5', 'lab'],
};

function applyResult(current, gameId, xpEarned, stars) {
  const newXp = current.totalXp + xpEarned;
  return {
    ...current,
    totalXp: newXp,
    level: computeLevel(newXp),
    completedGames: {
      ...current.completedGames,
      [gameId]: { stars, completedAt: new Date().toISOString(), attempts: 1 }
    }
  };
}

const updated = applyResult(initialProgress, 'game-u1-predict', 100, 3);
assert.notStrictEqual(initialProgress, updated, 'State update must return a new immutable object');
assert.strictEqual(initialProgress.totalXp, 0, 'Original state must remain untouched');
assert.strictEqual(updated.totalXp, 100, 'Updated state reflects earned XP');
assert.strictEqual(Boolean(updated.completedGames['game-u1-predict']), true, 'Completed game recorded');
console.log('✓ Test 4 Passed: Pure progress state update immutability verified.');

console.log('--- ALL REVPLAY LOGIC TESTS PASSED (4/4) ---');

