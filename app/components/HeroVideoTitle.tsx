"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./Hero2.module.css";

const words = ["Strategic", "Media", "House"];

export default function HeroVideoTitle() {
  const maskId = `showreel-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const title = useRef<HTMLHeadingElement>(null);
  const [layout, setLayout] = useState<ReturnType<typeof measureTitle> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const heading = title.current;
    if (!heading || !CSS.supports("mask-image", `url(#${maskId})`)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mounted = true;
    function update() {
      if (mounted && heading) setLayout(motion.matches ? null : measureTitle(heading));
    }
    const observer = new ResizeObserver(update);
    observer.observe(heading);
    motion.addEventListener("change", update);
    void document.fonts.ready.then(update);

    return () => {
      mounted = false;
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, [maskId]);

  return (
    <div className={styles.videoTitle} data-playing={Boolean(layout && playing && !failed)}>
      <h1 id="hero-title" ref={title}>
        {words.map((word, i) => (
          <span key={word}>{i > 0 && " "}{word}<i className={styles.baseline} aria-hidden="true" /></span>
        ))}
      </h1>
      {layout && !failed && (
        <>
          <svg className={styles.maskDefinition} width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={layout.width} height={layout.height}>
                {layout.lines.map(({ baseline, scaleX, scaleY, font }, i) => (
                  <text key={words[i]} fill="white" textAnchor="middle" style={font}
                    transform={`translate(${layout.width / 2} ${baseline}) scale(${scaleX} ${scaleY})`}>
                    {words[i].toUpperCase()}
                  </text>
                ))}
              </mask>
            </defs>
          </svg>
          <video className={styles.titleVideo} data-playing={playing}
            style={{ maskImage: `url(#${maskId})`, WebkitMaskImage: `url(#${maskId})` }}
            src="/hero-showreel.mp4" autoPlay loop muted playsInline preload="metadata" aria-hidden="true"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onWaiting={() => setPlaying(false)} onError={() => { setPlaying(false); setFailed(true); }} />
        </>
      )}
    </div>
  );
}

function measureTitle(title: HTMLHeadingElement) {
  const bounds = title.getBoundingClientRect();
  const titleStyle = getComputedStyle(title);
  const width = parseFloat(titleStyle.width);
  const height = parseFloat(titleStyle.height);
  const heroScale = bounds.height / height;
  const lines = Array.from(title.children, (line) => {
    const style = getComputedStyle(line);
    const matrix = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform);
    return {
      baseline: (line.lastElementChild!.getBoundingClientRect().top - bounds.top) / heroScale,
      scaleX: matrix.a,
      scaleY: matrix.d,
      font: { fontFamily: style.fontFamily, fontSize: style.fontSize, fontWeight: style.fontWeight, letterSpacing: style.letterSpacing },
    };
  });
  return { width, height, lines };
}
