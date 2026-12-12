/* Quinque Linguae — SM-2 Spaced Repetition Engine */
(function () {
  "use strict";

  const DAY_MS = 24 * 60 * 60 * 1000;

  function todayStartMs() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function createCard(key) {
    return {
      key,
      reps: 0,
      interval: 0, // days
      easeFactor: 2.5,
      dueAt: todayStartMs(),
      lastReviewedAt: null,
      lapses: 0
    };
  }

  /**
   * SM-2 Review rating:
   * quality: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
   */
  function reviewCard(card, quality) {
    const next = Object.assign(createCard(card.key), card);
    const now = Date.now();
    next.lastReviewedAt = now;

    if (quality === 1) {
      // Again — reset repetitions, schedule again soon (today)
      next.reps = 0;
      next.interval = 0;
      next.lapses = (next.lapses || 0) + 1;
      next.easeFactor = Math.max(1.3, next.easeFactor - 0.2);
      next.dueAt = now + 10 * 60 * 1000; // 10 minutes
      return next;
    }

    if (next.reps === 0) {
      if (quality === 2) next.interval = 1;
      else if (quality === 3) next.interval = 1;
      else next.interval = 3;
      next.reps = 1;
    } else if (next.reps === 1) {
      if (quality === 2) next.interval = 3;
      else if (quality === 3) next.interval = 6;
      else next.interval = 9;
      next.reps = 2;
    } else {
      const mult = quality === 2 ? 0.8 : quality === 4 ? 1.3 : 1.0;
      next.interval = Math.max(1, Math.round(next.interval * next.easeFactor * mult));
      next.reps += 1;
    }

    // Update ease factor using classic SM-2 adjustment mapped from 1..4 to 0..5
    const q5 = quality === 2 ? 3 : quality === 3 ? 4 : 5;
    next.easeFactor = Math.max(
      1.3,
      Number((next.easeFactor + (0.1 - (5 - q5) * (0.08 + (5 - q5) * 0.02))).toFixed(2))
    );

    next.dueAt = todayStartMs() + next.interval * DAY_MS;
    return next;
  }

  function previewIntervalLabel(card, quality, isAr) {
    const sim = reviewCard(card, quality);
    if (quality === 1) return isAr ? "10 د" : "10m";
    if (sim.interval === 1) return isAr ? "يوم واحد" : "1d";
    if (sim.interval < 30) return isAr ? `${sim.interval} أيام` : `${sim.interval}d`;
    const months = Math.round(sim.interval / 30);
    return isAr ? `${months} شهر` : `${months}mo`;
  }

  function getMasteryLevel(card) {
    if (!card || card.reps === 0) return "new";
    if (card.interval < 6) return "learning";
    if (card.interval < 21) return "reviewing";
    return "mastered";
  }

  function isDue(card, nowMs = Date.now()) {
    if (!card) return false;
    return (card.dueAt || 0) <= nowMs;
  }

  window.QuinqueSRS = {
    createCard,
    reviewCard,
    previewIntervalLabel,
    getMasteryLevel,
    isDue
  };
})();
