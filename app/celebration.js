"use client";

import { useEffect, useState } from "react";

export default function Celebration() {
  const [Confetti, setConfetti] = useState(null);
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (
      finished ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let active = true;
    const resize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    import("react-confetti")
      .then(({ default: Confetti }) => {
        if (!active) return;
        resize();
        window.addEventListener("resize", resize);
        setConfetti(() => Confetti);
      })
      .catch(() => {
        // A página continua disponível se o efeito visual não carregar.
      });

    return () => {
      active = false;
      window.removeEventListener("resize", resize);
    };
  }, [finished]);

  if (!Confetti || !size || finished) return null;

  return (
    <div className="confetti" aria-hidden="true">
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={250}
        recycle={false}
        onConfettiComplete={() => setFinished(true)}
      />
    </div>
  );
}
