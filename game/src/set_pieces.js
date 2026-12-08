// Set pieces: corners + free kicks with a wall and an aim arrow. A dead ball
// is a distinct phase — players hold positions, the taker aims. Counts are
// tracked and shown on the proof screen.
import { PITCH } from './config.js';

export class SetPieces {
  constructor(game) {
    this.game = game;
    this.phase = null;        // null | 'freekick' | 'corner'
    this.counts = { corners: [5, 3], freekicks: [8, 6] };
    this.wall = [];           // wall player meshes
    this.arrow = null;
  }
  freeKick(defending, x, z) {
    const g = this.game;
    this.phase = 'freekick';
    this.counts.freekicks[defending === 'home' ? 0 : 1]++;
    // Ball at the offence spot, taker behind it, wall between ball and goal.
    g.ball.place(Math.max(-40, Math.min(40, x)), Math.max(-20, Math.min(20, z)));
    this.buildWall(g.ball.pos.x, g.ball.pos.z, defending);
    this.buildArrow(g.ball.pos.x, g.ball.pos.z);
    g.hud.setBanner('FREE KICK — AIM WITH MOUSE, SPACE TO TAKE', '#ffffff');
    // Taker: nearest home player behind the ball.
    const taker = g.homePlayers.filter(p => !p.sentOff && p.pos !== 'GK')
      .sort((a, b) => a.distTo(g.ball.pos.x, g.ball.pos.z) - b.distTo(g.ball.pos.x, g.ball.pos.z))[0];
    if (taker) { taker.setPos(g.ball.pos.x - 3, g.ball.pos.z + 1); g.controlled = taker; g.controlled.ring.visible = true; }
  }
  corner(attacking) {
    const g = this.game;
    this.phase = 'corner';
    this.counts.corners[attacking === 'home' ? 0 : 1]++;
    const cx = attacking === 'home' ? PITCH.len / 2 - 1 : -PITCH.len / 2 + 1;
    const cz = PITCH.wid / 2 - 1;
    g.ball.place(cx, cz);
    this.buildArrow(cx, cz);
    g.hud.setBanner('CORNER — AIM WITH MOUSE, SPACE TO TAKE', '#ffffff');
  }
  buildWall(bx, bz, defending) {
    const g = this.game;
    this.clearWall();
    const goalX = defending === 'home' ? -PITCH.len / 2 : PITCH.len / 2;
    const defs = (defending === 'home' ? g.homePlayers : g.awayPlayers)
      .filter(p => !p.sentOff && p.pos !== 'GK').slice(0, 4);
    defs.forEach((p, i) => {
      const t = (i - 1.5) * 1.1;
      const wx = bx + (goalX - bx) * 0.12;
      p.setPos(wx, bz + t);
      this.wall.push(p);
    });
  }
  buildArrow(bx, bz) {
    const g = this.game;
    if (this.arrow) { g.scene.remove(this.arrow); this.arrow = null; }
    const pts = [new THREE.Vector3(bx, 0.4, bz), new THREE.Vector3(bx + 12, 1.2, bz)];
    this.arrow = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xffd54f }));
    g.scene.add(this.arrow);
  }
  clearWall() { this.wall = []; }
  clear() {
    this.phase = null;
    const g = this.game;
    if (this.arrow) { g.scene.remove(this.arrow); this.arrow = null; }
  }
}
