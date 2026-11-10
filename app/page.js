"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import photo from "../public/memoria.jpeg";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [hearts, setHearts] = useState([]);
  const memoryRef = useRef(null);

  useEffect(() => {
    if (!opened) return;
    memoryRef.current.focus({ preventScroll: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let id = 0;
    function dropHeart() {
      const heart = {
        id: id++,
        symbol: ["♥", "♡", "❤"][Math.floor(Math.random() * 3)],
        style: {
          left: `${Math.random() * 100}%`,
          fontSize: `${16 + Math.random() * 28}px`,
          animationDuration: `${3 + Math.random() * 4}s`,
          "--drift": `${Math.random() * 160 - 80}px`,
          "--rotation": `${Math.random() * 100 - 50}deg`,
        },
      };
      setHearts((current) => [...current, heart]);
    }
    dropHeart();
    const rainTimer = setInterval(dropHeart, 110);
    const stopTimer = setTimeout(() => clearInterval(rainTimer), 10000);
    return () => {
      clearInterval(rainTimer);
      clearTimeout(stopTimer);
    };
  }, [opened]);

  return (
    <>
      <div id="hearts" aria-hidden="true">
        {hearts.map((heart) => (
          <span key={heart.id} className="heart" style={heart.style}
            onAnimationEnd={() => setHearts((current) => current.filter(({ id }) => id !== heart.id))}>
            {heart.symbol}
          </span>
        ))}
      </div>
      <main>
        <div className="eyebrow">★ UMA VIAGEM NO TEMPO ★</div>
        <section className="window" aria-label="Túnel do tempo">
          <div className="titlebar"><span>♥ tunel_do_tempo.exe</span><span className="window-controls" aria-hidden="true">_ □ ×</span></div>
          <div className="content">
            <div id="invitation" hidden={opened}>
            <p className="sparkles" aria-hidden="true">✧ ♥ ✧</p>
            <h1>Saudade tem um link.</h1>
            <p className="intro">uma lembrança está esperando por você...</p>
            <button type="button" onClick={() => setOpened(true)} aria-controls="memory" aria-expanded={opened}>CLIQUE AQUI</button>
            <p className="hint">&gt;&gt; um clique para voltar no tempo &lt;&lt;</p>
            </div>
            <div id="memory" ref={memoryRef} tabIndex={-1} hidden={!opened} className={opened ? "revealed" : undefined}>
              <figure className="photo"><Image src={photo} alt="Uma lembrança especial de outros tempos" sizes="(max-width: 560px) 100vw, 440px" /></figure>
              <p className="caption">direto do túnel do tempo...</p>
              <p className="since">since 2011</p>
            </div>
          </div>
          <div className="status" id="status" role="status">{opened ? "♥ Conectado às melhores lembranças. Desde 2011." : "♥ Pronto. Aguardando um pouquinho de nostalgia."}</div>
        </section>
        <p className="footer">feito de pixels, memórias e corações<br />♡ best viewed with a little saudade ♡</p>
      </main>
    </>
  );
}
