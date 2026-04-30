// ============================================================
// BUTTON UTILITY — AJ.makeBtn(scene, x, y, label, opts, cb)
//
// Visual Container + separate Zone for input.
// Zone.setInteractive is reliable in all Phaser 3 versions;
// Container.setInteractive has a broken coordinate transform
// in Phaser 3.60 that causes off-center / small hit areas.
//
// opts: { width, height, color, bgColor, fontSize, radius,
//         depth, silent, fontStyle }
// Returns: { label (Text), destroy(), setDepth(n) }
// ============================================================
window.AJ = window.AJ || {};

AJ.DEBUG_BTN = false;

AJ.Button = class Button extends Phaser.GameObjects.Container {
  constructor(scene, x, y, label, opts, cb) {
    super(scene, x, y);

    opts = opts || {};
    const w     = opts.width    || 220;
    const h     = Math.max(opts.height || 48, 44);
    const color = opts.color    !== undefined ? opts.color   : 0x4ecdc4;
    const bgCol = opts.bgColor  !== undefined ? opts.bgColor : 0x12122a;
    const fs    = opts.fontSize || '16px';
    const r     = opts.radius   || 12;

    this._color  = color;
    this._bgCol  = bgCol;
    this._w = w;
    this._h = h;
    this._r = r;

    this._gfx = scene.add.graphics();
    this._paint(false);

    this._txt = scene.add.text(0, 0, label, {
      fontSize: fs,
      fontFamily: 'Segoe UI Emoji, Apple Color Emoji, Segoe UI, Arial, sans-serif',
      fontStyle: opts.fontStyle || 'bold',
      color: Phaser.Display.Color.IntegerToColor(color).rgba,
      align: 'center',
    }).setOrigin(0.5);

    this.add([this._gfx, this._txt]);

    if (opts.depth !== undefined) this.setDepth(opts.depth);
    scene.add.existing(this);

    // Zone sits at the same world position and handles all pointer events.
    // Zone.setInteractive uses simple AABB testing — always correct.
    const hp = 12;
    this._zone = scene.add.zone(x, y, w + hp * 2, h + hp * 2)
      .setInteractive({ useHandCursor: true });

    if (opts.depth !== undefined) this._zone.setDepth(opts.depth + 0.1);

    this._zone.on('pointerover', () => this._paint(true));
    this._zone.on('pointerout',  () => this._paint(false));
    this._zone.on('pointerdown', () => {
      if (!opts.silent) AJ.audio?.playMenuClick?.();
      if (cb) cb();
      scene.tweens.add({
        targets: this,
        scaleX: 0.93, scaleY: 0.93,
        duration: 80, yoyo: true, ease: 'Power2',
      });
    });
  }

  _paint(hover) {
    const { _gfx: g, _color: col, _bgCol: bg, _w: w, _h: h, _r: r } = this;
    g.clear();
    g.fillStyle(hover ? col : bg, hover ? 0.2 : 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, r);
    g.lineStyle(hover ? 2.5 : 2, col, hover ? 1 : 0.65);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, r);
  }

  get label() { return this._txt; }

  destroy(fromScene) {
    try { this._zone?.destroy(); } catch (_) {}
    super.destroy(fromScene);
  }
};

AJ.makeBtn = function (scene, x, y, label, opts, cb) {
  const btn = new AJ.Button(scene, x, y, label, opts, cb);
  return {
    label:    btn._txt,
    destroy() { try { btn.destroy(); } catch (_) {} },
    setDepth(d) { btn.setDepth(d); btn._zone?.setDepth(d + 0.1); return this; },
  };
};
