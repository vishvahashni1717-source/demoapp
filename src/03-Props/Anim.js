import React from "react";
import "./Anima.css";

export default function Anim() {
  const rings = Array.from({ length: 14 }, (_, index) => (
    <span
      className="wormhole-ring"
      key={index}
      style={{
        inset: `${index * 7}px`,
        animationDelay: `${-index * 0.17}s`,
      }}
    />
  ));

  return (
    <section
      className="wormhole-scene"
      role="img"
      aria-label="A theoretical wormhole bending spacetime"
    >
      <div className="wormhole-starfield" aria-hidden="true" />
      <div className="wormhole-lensing wormhole-lensing--left" aria-hidden="true" />
      <div className="wormhole-lensing wormhole-lensing--right" aria-hidden="true" />

      <div className="wormhole-tunnel" aria-hidden="true">
        {rings}
        <div className="wormhole-throat" />
        <div className="wormhole-accretion" />
      </div>

      <p className="wormhole-caption">
        SPACETIME THROAT <span>·</span> THEORETICAL MODEL
      </p>
    </section>
  );
}