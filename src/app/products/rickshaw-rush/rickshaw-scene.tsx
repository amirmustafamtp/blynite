"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import styles from "./rickshaw-rush.module.css";

export function RickshawScene() {
  const scene = useRef<HTMLDivElement>(null);
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    scene.current?.style.setProperty("--scene-x", `${-y * 7}deg`);
    scene.current?.style.setProperty("--scene-y", `${x * 10}deg`);
  }
  function reset() {
    scene.current?.style.setProperty("--scene-x", "0deg");
    scene.current?.style.setProperty("--scene-y", "0deg");
  }
  return (
    <div
      data-rickshaw-scene
      className={styles.scene}
      onPointerMove={tilt}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <div className={styles.sceneInner} ref={scene}>
        <div className={styles.sun} />
        <div className={styles.cityline}>
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className={styles.road}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.roadEdge} />
        <span className={`${styles.coin} ${styles.coinOne}`}>★</span>
        <span className={`${styles.coin} ${styles.coinTwo}`}>★</span>
        <div className={styles.vehicle}>
          <Image
            src="/products/rickshaw-rush/rickshaw.webp"
            width={832}
            height={688}
            alt=""
            sizes="(max-width: 700px) 90vw, 620px"
            priority
          />
        </div>
        <div className={styles.roadSign}>
          <span>Rawalpindi</span>
          <span>Next stop: adventure</span>
        </div>
        <div className={styles.sceneStamp}>
          Made for the streets.
          <br />
          Built for the fun.
        </div>
      </div>
    </div>
  );
}
