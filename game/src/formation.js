// Formation + roster fork: at 45:00 the halftime panel offers three shapes
// (4-3-3 ATTACK / 4-4-2 BALANCED / 5-3-2 HOLD) and three named substitutes.
// Each sub is a real decision — once used, gone. A change re-shapes the team:
// different players on the pitch, different anchors on the mini-pitch.
import { FORMATIONS, HOME } from './config.js';

const SHAPES = {
  '433': [[-32, 22], [-36, 8], [-36, -8], [-32, -22], [-18, 0], [-2, 24], [-12, 10], [6, 0], [-8, -10], [-2, -24]],
  '442': [[-32, 22], [-36, 8], [-36, -8], [-32, -22], [-18, 8], [-18, -8], [0, 24], [2, 0], [0, -24], [8, 0]],
  '532': [[-34, 24], [-36, 12], [-36, 0], [-36, -12], [-34, -24], [-16, 10], [-16, -10], [-6, 0], [4, 8], [4, -8]],
};

export class Formation {
  constructor(game) {
    this.game = game;
    this.shape = '433';
    this.subsUsed = 0;
    this.subsMax = 3;
    this.usedSubs = [];      // names of subs already on
    this.available = HOME.subs.map(s => ({ ...s }));
  }
  chooseShape(id) {
    if (!SHAPES[id]) return;
    this.shape = id;
    const g = this.game;
    const anchors = SHAPES[id];
    // Re-anchor the outfield (skip GK at index 0 of the players list).
    const out = g.homePlayers.filter(p => p.pos !== 'GK' && !p.sentOff);
    out.forEach((p, i) => {
      if (anchors[i]) { p.home = { x: anchors[i][0], z: anchors[i][1] }; }
    });
    g.hud.setBanner(`FORMATION — ${FORMATIONS.find(f => f.id === id).label}`, '#ffffff');
  }
  // Substitute a named sub for the most drained outfield player.
  useSub(subName) {
    const g = this.game;
    if (this.subsUsed >= this.subsMax) return null;
    const sub = this.available.find(s => s.name === subName);
    if (!sub) return null;
    const tired = g.homePlayers.filter(p => p.pos !== 'GK' && !p.sentOff)
      .sort((a, b) => a.stamina - b.stamina)[0];
    if (!tired) return null;
    tired.name = sub.name; tired.number = sub.n; tired.stamina = 100;
    tired.spec = { ...tired.spec, name: sub.name, n: sub.n };
    this.available = this.available.filter(s => s !== sub);
    this.usedSubs.push(sub.name);
    this.subsUsed++;
    g.hud.setBanner(`SUB — ${sub.name} ON, ${tired.spec.name} OFF`, '#ffffff');
    g.hud.renderScoreboard();
    return sub;
  }
  subsLine() { return `SUBS ${this.subsUsed}/3 — ${this.usedSubs.join(', ') || 'NONE YET'}`; }
}
