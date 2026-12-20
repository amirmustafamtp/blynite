"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./rickshaw-rush.module.css";

type Drive = NonNullable<
  Awaited<ReturnType<typeof import("./drive").mountDrive>>
>;

export function RickshawScene() {
  const scene = useRef<HTMLDivElement>(null);
  const skyline = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [drive, setDrive] = useState<Drive>();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    // Each strip is two copies of one block. Move right as the road recedes.
    const layers = Array.from(
      skyline.current!.querySelectorAll<HTMLElement>("[data-loop-metres]"),
      (layer) => ({
        layer,
        metres: Number(layer.dataset.loopMetres),
      }),
    );
    function moveStreet(travel: number) {
      for (const { layer, metres } of layers) {
        const offset = (travel % metres) / metres;
        layer.style.transform = `translate3d(${(offset - 1) * 50}%,0,0)`;
      }
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controller: AbortController | undefined;
    let onScreen = false;
    function sync() {
      const active = onScreen && !document.hidden && !reduced.matches;
      setVisible(active);
      if (!active || controller) return;
      controller = new AbortController();
      const { signal } = controller;
      import("./drive")
        .then(({ mountDrive }) =>
          signal.aborted ? undefined : mountDrive(el, signal, moveStreet),
        )
        .then((instance) => {
          if (!signal.aborted) setDrive(instance);
        })
        .catch(() => {
          /* Keep the still frame if WebGL or the model is unavailable. */
        });
    }
    function lost() {
      controller?.abort();
      moveStreet(0);
      setDrive(undefined);
    }
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    el.addEventListener("webglcontextlost", lost);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      controller?.abort();
      observer.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    drive?.play(visible && !paused);
    return () => drive?.play(false);
  }, [drive, visible, paused]);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (paused || !visible || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.current?.style.setProperty("--scene-x", `${-y * 7}deg`);
    scene.current?.style.setProperty("--scene-y", `${x * 10}deg`);
    drive?.aim(x, -y);
  }
  function reset() {
    scene.current?.style.removeProperty("--scene-x");
    scene.current?.style.removeProperty("--scene-y");
    drive?.aim(0, 0);
  }
  const label = paused ? "Resume driving animation" : "Pause driving animation";
  return (
    <div
      data-rickshaw-scene
      data-driving={drive ? "ready" : undefined}
      className={styles.scene}
      onPointerMove={tilt}
      onPointerLeave={reset}
    >
      <div
        ref={skyline}
        className={styles.skyline}
        data-streetscape
        aria-hidden="true"
      >
        <div className={styles.city}>
          <div className={styles.hills} data-loop-metres="400" />
          <div className={styles.rooftops} data-loop-metres="140" />
          <div className={styles.street}>
            <div className={styles.bazaar} data-loop-metres="54" />
            <div className={styles.roadside} data-loop-metres="36" />
          </div>
        </div>
      </div>
      <canvas ref={canvas} aria-hidden="true" className={styles.drive} />
      <div className={styles.stage}>
        <Image
          className={styles.poster}
          src="/products/rickshaw-rush/ride.webp"
          width={1369}
          height={1314}
          alt=""
          unoptimized
          priority
        />

        <div
          aria-hidden="true"
          className={styles.sceneInner}
          ref={scene}
          data-scene-tilt
        >
          <span className={`${styles.coin} ${styles.coinOne}`}>★</span>
          <span className={`${styles.coin} ${styles.coinTwo}`}>★</span>
          <div className={styles.roadSign}>
            <span>Rawalpindi</span>
            <span>Next stop: adventure</span>
          </div>
        </div>
        {drive && (
          <button
            type="button"
            className={styles.playback}
            title={label}
            aria-label={label}
            onClick={() => {
              reset();
              setPaused(!paused);
            }}
          >
            {paused ? (
              <Play size={19} aria-hidden="true" fill="currentColor" />
            ) : (
              <Pause size={19} aria-hidden="true" fill="currentColor" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
