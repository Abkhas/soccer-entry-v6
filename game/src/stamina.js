// Stamina: per-player drain and recovery. Sprinting and pressing drain it;
// drained players are slower and misplace passes. Halftime restores some.
// A substitution swaps a drained player for a fresh one.
export class Stamina {
  static drainSprint(p, dt) { p.stamina = Math.max(0, p.stamina - 9 * dt); }
  static drainPress(p, dt) { p.stamina = Math.max(0, p.stamina - 4 * dt); }
  static recover(p, dt) { p.stamina = Math.min(100, p.stamina + 1.2 * dt); }
  static halftime(players) {
    for (const p of players) p.stamina = Math.min(100, p.stamina + 18);
  }
  // Pace and pass accuracy both scale with stamina.
  static paceFactor(p) { return 0.55 + 0.45 * (p.stamina / 100); }
  static passError(p) { return (100 - p.stamina) / 100 * 2.2; } // metres of error
}
