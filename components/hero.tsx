"use client";

import { useEffect, useRef, useState } from "react";
import ArrowUpRight from "@/components/arrow";
import ResponsiveImage from "@/components/responsive-image";
import { getMedia, heroVideoSrc } from "@/lib/media";
import { RESERVATION_URL } from "@/lib/content";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnabled, setVideoEnabled] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 701px)").matches;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    setVideoEnabled(!reduceMotion && desktop && !connection?.saveData);

    if (!reduceMotion) {
      headingRef.current?.animate(
        [
          { opacity: 0, transform: "translateY(32px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 800, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
      );
    }
  }, []);

  useEffect(() => {
    if (!videoEnabled || !videoRef.current || !heroRef.current) return;
    const video = videoRef.current;
    const playVideo = () => video.play().catch(() => undefined);
    playVideo();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playVideo();
        else video.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(heroRef.current);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [videoEnabled]);

  return (
    <section className="hero" id="top" ref={heroRef} aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-media" aria-hidden="true">
        <ResponsiveImage name="hero-poster" alt="" sizes="100vw" className="image-fill" priority />
        {videoEnabled && (
          <video ref={videoRef} muted loop playsInline preload="metadata" poster={getMedia("hero-poster").fallback} aria-hidden="true">
            <source src={heroVideoSrc} type="video/webm" />
          </video>
        )}
      </div>
      <div className="hero-shade" />
      <div className="hero-content shell">
        <h1 id="hero-title" ref={headingRef}>
          <span>Reclaim your body.</span>
          <span>Rebuild your life.</span>
        </h1>
        <div className="hero-actions">
          <a className="button button--light" href="#membership">Explore membership <ArrowUpRight /></a>
          <a className="text-link text-link--light" href={RESERVATION_URL} target="_blank" rel="noreferrer">Book a class <ArrowUpRight /></a>
        </div>
        <div className="hero-bottom"><p>Train <span>·</span> Recover <span>·</span> Socialize</p></div>
      </div>
    </section>
  );
}
