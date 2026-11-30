"use client";

import { useState } from "react";
import ArrowUpRight from "@/components/arrow";
import Reveal from "@/components/reveal";
import ResponsiveImage from "@/components/responsive-image";
import { recoveries } from "@/lib/content";

export default function Recovery() {
  const [activeRecovery, setActiveRecovery] = useState(0);
  const selectedRecovery = recoveries[activeRecovery];

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = activeRecovery;
    if (["ArrowDown", "ArrowRight"].includes(event.key)) next = (activeRecovery + 1) % recoveries.length;
    if (["ArrowUp", "ArrowLeft"].includes(event.key)) next = (activeRecovery - 1 + recoveries.length) % recoveries.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = recoveries.length - 1;
    setActiveRecovery(next);
    document.getElementById(`recovery-tab-${next}`)?.focus();
  };

  return (
    <section className="recovery section" id="recovery" aria-labelledby="recovery-title" tabIndex={-1}>
      <div className="shell">
        <Reveal className="section-heading section-heading--light">
          <h2 id="recovery-title">Recover<br /><em>by the ocean.</em></h2>
          <p>Heat. Cold. Stillness. Repeat.</p>
        </Reveal>
        <Reveal className="recovery-layout">
          <div className="recovery-menu" role="tablist" aria-label="Recovery experiences" onKeyDown={onKeyDown}>
            {recoveries.map((recovery, index) => (
              <button
                key={recovery.name}
                id={`recovery-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeRecovery === index}
                aria-controls="recovery-panel"
                tabIndex={activeRecovery === index ? 0 : -1}
                className={activeRecovery === index ? "active" : ""}
                onClick={() => setActiveRecovery(index)}
              >
                <strong>{recovery.name}</strong>
                <ArrowUpRight />
              </button>
            ))}
            <div className="recovery-description" key={selectedRecovery.name}>
              <span>{selectedRecovery.detail}</span>
              <p>{selectedRecovery.description}</p>
            </div>
          </div>
          <div className="recovery-visual" id="recovery-panel" role="tabpanel" aria-labelledby={`recovery-tab-${activeRecovery}`}>
            <ResponsiveImage
              key={selectedRecovery.image}
              name={selectedRecovery.image}
              alt={selectedRecovery.name}
              sizes="(max-width: 700px) calc(100vw - 10px), 60vw"
              className="image-fill recovery-image"
            />
            <span className="recovery-image-label">{selectedRecovery.name}</span>
          </div>
        </Reveal>
        <span className="sr-only" role="status" aria-live="polite">{selectedRecovery.name}: {selectedRecovery.description}</span>
      </div>
    </section>
  );
}
