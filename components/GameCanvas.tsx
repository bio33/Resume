"use client";

import { useEffect, useRef } from "react";
import { getStops, type PortfolioStop, type WorldId } from "@/content/portfolio";

type GameCanvasProps = {
  world: WorldId;
  onInteract: (stop: PortfolioStop) => void;
  onNearbyChange: (stop: PortfolioStop | null) => void;
};

export function GameCanvas({ world, onInteract, onNearbyChange }: GameCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<{ destroy: (removeCanvas: boolean) => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function boot() {
      const Phaser = (await import("phaser")).default;
      if (cancelled || !mountRef.current) return;

      const worldStops = getStops(world);
      const isCareer = world === "career";

      class ResumeScene extends Phaser.Scene {
        private player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
        private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
        private moveKeys!: { left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
        private actionKey!: Phaser.Input.Keyboard.Key;
        private nearby: PortfolioStop | null = null;
        private movingLeft = false;
        private movingRight = false;

        constructor() {
          super("resume-world");
        }

        create() {
          this.cameras.main.setBackgroundColor(isCareer ? "#111735" : "#24153e");
          this.physics.world.setBounds(0, 0, 2350, 540);
          this.cameras.main.setBounds(0, 0, 2350, 540);

          this.drawBackdrop();
          this.drawTrack();
          worldStops.forEach((stop, index) => this.drawStop(stop, index));
          this.createPlayer();

          this.cursors = this.input.keyboard!.createCursorKeys();
          this.moveKeys = this.input.keyboard!.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
          }) as { left: Phaser.Input.Keyboard.Key; right: Phaser.Input.Keyboard.Key };
          this.actionKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.E);
          this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
          this.cameras.main.startFollow(this.player, true, 0.09, 0.09, -110, 50);
          this.cameras.main.setZoom(1);

          const left = document.querySelector<HTMLButtonElement>("[data-control='left']");
          const right = document.querySelector<HTMLButtonElement>("[data-control='right']");
          const interact = document.querySelector<HTMLButtonElement>("[data-control='interact']");

          const bindHold = (button: HTMLButtonElement | null, direction: "left" | "right") => {
            if (!button) return () => undefined;
            const set = (value: boolean) => {
              if (direction === "left") this.movingLeft = value;
              else this.movingRight = value;
            };
            const down = (event: Event) => { event.preventDefault(); set(true); };
            const up = (event: Event) => { event.preventDefault(); set(false); };
            button.addEventListener("pointerdown", down);
            button.addEventListener("pointerup", up);
            button.addEventListener("pointercancel", up);
            button.addEventListener("pointerleave", up);
            return () => {
              button.removeEventListener("pointerdown", down);
              button.removeEventListener("pointerup", up);
              button.removeEventListener("pointercancel", up);
              button.removeEventListener("pointerleave", up);
            };
          };

          const cleanLeft = bindHold(left, "left");
          const cleanRight = bindHold(right, "right");
          const trigger = () => this.nearby && onInteract(this.nearby);
          interact?.addEventListener("click", trigger);
          cleanup = () => {
            cleanLeft();
            cleanRight();
            interact?.removeEventListener("click", trigger);
          };
        }

        private drawBackdrop() {
          const graphics = this.add.graphics();
          const sky = isCareer ? 0x111735 : 0x24153e;
          const far = isCareer ? 0x1c2855 : 0x493065;
          const near = isCareer ? 0x263d66 : 0x6b3d67;
          graphics.fillStyle(sky).fillRect(0, 0, 2350, 540);

          graphics.fillStyle(0xfff3b0, 0.92).fillCircle(isCareer ? 170 : 2050, 105, 38);
          for (let x = 0; x < 2350; x += 150) {
            const height = 70 + ((x / 50) % 4) * 17;
            graphics.fillStyle(far).fillRect(x, 310 - height, 118, height);
            graphics.fillStyle(near).fillRect(x + 35, 330 - height * 0.72, 100, height * 0.72);
          }

          for (let i = 0; i < 45; i += 1) {
            const x = (i * 137) % 2300;
            const y = 35 + ((i * 73) % 170);
            graphics.fillStyle(0xffffff, i % 3 === 0 ? 0.7 : 0.35).fillRect(x, y, 3, 3);
          }
        }

        private drawTrack() {
          const graphics = this.add.graphics();
          graphics.fillStyle(0x151823).fillRect(0, 430, 2350, 110);
          graphics.fillStyle(0x34394f).fillRect(0, 420, 2350, 12);
          graphics.fillStyle(0x8892a8).fillRect(0, 472, 2350, 5);
          graphics.fillStyle(0x8892a8).fillRect(0, 510, 2350, 5);
          for (let x = 0; x < 2350; x += 44) {
            graphics.fillStyle(0x5c4937).fillRect(x, 463, 24, 61);
          }
        }

        private drawStop(stop: PortfolioStop, index: number) {
          const graphics = this.add.graphics();
          const x = stop.x;
          const width = index % 2 === 0 ? 230 : 260;
          const height = index % 2 === 0 ? 205 : 240;
          const left = x - width / 2;
          const top = 420 - height;

          graphics.fillStyle(0x090c1b, 0.38).fillRect(left + 14, top + 14, width, height);
          graphics.fillStyle(stop.accent, 0.92).fillRect(left, top, width, height);
          graphics.fillStyle(0x17213e, 0.94).fillRect(left + 12, top + 12, width - 24, height - 12);
          graphics.fillStyle(stop.accent).fillRect(left + 12, top + 12, width - 24, 14);

          for (let windowX = left + 28; windowX < left + width - 28; windowX += 44) {
            graphics.fillStyle(0xffe8a3, 0.85).fillRect(windowX, top + 55, 22, 30);
            graphics.fillStyle(0x10172f).fillRect(windowX + 9, top + 55, 4, 30);
          }

          graphics.fillStyle(0x0b1024).fillRect(x - 30, 354, 60, 66);
          graphics.lineStyle(3, stop.accent).strokeRect(x - 30, 354, 60, 66);

          this.add.text(x, top - 26, stop.title.toUpperCase(), {
            fontFamily: "monospace",
            fontSize: "16px",
            color: "#fff7d6",
            backgroundColor: "#090c1bd9",
            padding: { x: 10, y: 6 },
          }).setOrigin(0.5);

          this.add.text(x, 377, stop.shortLabel, {
            fontFamily: "monospace",
            fontSize: "14px",
            fontStyle: "bold",
            color: `#${stop.accent.toString(16).padStart(6, "0")}`,
          }).setOrigin(0.5);
        }

        private createPlayer() {
          const graphics = this.make.graphics({ x: 0, y: 0 });
          graphics.fillStyle(0xffd6a5).fillRect(10, 2, 16, 14);
          graphics.fillStyle(0x3a2b39).fillRect(8, 0, 20, 6);
          graphics.fillStyle(0xf45b69).fillRect(7, 16, 22, 22);
          graphics.fillStyle(0x20243b).fillRect(7, 38, 9, 18);
          graphics.fillStyle(0x20243b).fillRect(20, 38, 9, 18);
          graphics.generateTexture("player-placeholder", 36, 56);
          graphics.destroy();

          this.player = this.physics.add.sprite(90, 390, "player-placeholder");
          this.player.setCollideWorldBounds(true);
          this.player.body.setSize(28, 52);
        }

        update() {
          const left = this.cursors.left.isDown || this.moveKeys.left.isDown || this.movingLeft;
          const right = this.cursors.right.isDown || this.moveKeys.right.isDown || this.movingRight;
          const velocity = left ? -220 : right ? 220 : 0;
          this.player.setVelocityX(velocity);
          if (velocity !== 0) this.player.setFlipX(velocity < 0);

          const closest = worldStops.reduce<PortfolioStop | null>((found, stop) => {
            const distance = Math.abs(stop.x - this.player.x);
            if (distance > 125) return found;
            if (!found || distance < Math.abs(found.x - this.player.x)) return stop;
            return found;
          }, null);

          if (closest?.id !== this.nearby?.id) {
            this.nearby = closest;
            onNearbyChange(closest);
          }

          if (Phaser.Input.Keyboard.JustDown(this.actionKey) && this.nearby) {
            onInteract(this.nearby);
          }
        }
      }

      const game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: mountRef.current,
        width: 960,
        height: 540,
        backgroundColor: "#111735",
        pixelArt: true,
        roundPixels: true,
        physics: { default: "arcade", arcade: { debug: false } },
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
        scene: ResumeScene,
      });

      gameRef.current = game;
    }

    boot();
    return () => {
      cancelled = true;
      cleanup?.();
      gameRef.current?.destroy(true);
      gameRef.current = null;
      onNearbyChange(null);
    };
  }, [onInteract, onNearbyChange, world]);

  return <div className="game-mount" ref={mountRef} aria-label={`${world} city interactive map`} />;
}
