"use client";

import { useState } from "react";
import ArrowUpRight from "@/components/arrow";
import Reveal from "@/components/reveal";
import ResponsiveImage from "@/components/responsive-image";
import { memberships, passes, WHATSAPP_URL } from "@/lib/content";

function membershipLink(duration: string) {
  const text = encodeURIComponent(`Hi, I’m interested in the All Access ${duration} package at Holywings Wellness Club.`);
  return `${WHATSAPP_URL}&text=${text}`;
}

export default function Membership() {
  const [priceView, setPriceView] = useState<"membership" | "passes">("membership");

  return (
    <section className="membership" id="membership" aria-labelledby="membership-title" tabIndex={-1}>
      <Reveal className="membership-visual">
        <ResponsiveImage
          name="membership"
          alt="Cold plunge therapy at Holywings Wellness Club"
          sizes="(max-width: 960px) 100vw, 38vw"
          className="image-fill"
        />
        <div className="membership-visual-caption"><span>HWC · All Access</span></div>
      </Reveal>

      <Reveal className="membership-panel" delay={60}>
        <div className="membership-heading">
          <h2 id="membership-title">One club.<br /><em>All access.</em></h2>
          <p>Training, recovery, and lifestyle privileges. One membership covers it all.</p>
        </div>
        <ul className="membership-benefits">
          <li>Up to 4 classes daily</li>
          <li>Gym and recovery access</li>
          <li>Holywings Group perks</li>
        </ul>
        <div className="pricing-area">
          <div className="pricing-topline">
            <div className="price-toggle" aria-label="Choose pricing type">
              <button type="button" className={priceView === "membership" ? "active" : ""} aria-pressed={priceView === "membership"} onClick={() => setPriceView("membership")}>Memberships</button>
              <button type="button" className={priceView === "passes" ? "active" : ""} aria-pressed={priceView === "passes"} onClick={() => setPriceView("passes")}>Short-stay passes</button>
            </div>
            <p>{priceView === "membership" ? "Stay longer. Gain more." : "Full access. No commitment."}</p>
          </div>
          <div className={`pricing-grid${priceView === "passes" ? " pricing-grid--passes" : ""}`} key={priceView}>
            {(priceView === "membership" ? memberships : passes).map((item) => (
              <article className={`price-card${item.featured ? " price-card--featured" : ""}`} key={item.duration}>
                <div className="price-card-heading">
                  <div><span>All Access</span><h3>{item.duration}</h3></div>
                  {item.featured && <span className="price-badge">{priceView === "membership" ? "Best value" : "Special rate"}</span>}
                </div>
                <p className="rate-benefit">{item.benefit}</p>
                <div className="price">
                  <span>IDR</span>
                  {item.oldPrice && <del>{item.oldPrice}</del>}
                  <strong>{item.price}</strong>
                </div>
                <a className="rate-action" href={membershipLink(item.duration)} target="_blank" rel="noreferrer" aria-label={`Enquire about All Access ${item.duration}`}>
                  <span>Choose</span><ArrowUpRight />
                </a>
              </article>
            ))}
          </div>
          <p className="price-note">Prices in IDR · 15% tax and service not included</p>
        </div>
        <span className="sr-only" role="status" aria-live="polite">{priceView === "membership" ? "Membership" : "Short-stay pass"} prices displayed</span>
      </Reveal>
    </section>
  );
}
