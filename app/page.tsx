"use client";

import { useEffect, useState } from "react";

const LIGHT_COUNT = 10;

export default function Home() {
  const [lights, setLights] = useState<number[]>([]);

  useEffect(() => {
    const indices = Array.from({ length: LIGHT_COUNT }, (_, index) => index);
    setLights(indices);
  }, []);

  return (
    <>
      <header>
        <div className="nav">
          <div className="brand">
            <span className="brand__title">Big Christmas Tree</span>
            <span className="brand__subtitle">Luminary edition</span>
          </div>
          <div className="nav-lights" aria-hidden="true">
            <div className="nav-lights__wire">
              <svg viewBox="0 0 680 200" preserveAspectRatio="none">
                <path d="M12 140 C 150 20, 320 60, 500 40 C 600 30, 720 140, 680 172" />
              </svg>
            </div>
            <div className="lights">
              {lights.map((light) => (
                <span key={light} className="light" />
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="hero">
        <figure className="tree-display" aria-label="Hyper-realistic luxury Christmas tree display" />
      </main>
    </>
  );
}
