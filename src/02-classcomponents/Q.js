import React, { useState } from "react";
import "./Q.css";

function Q() {
  const [currentUniverse, setCurrentUniverse] = useState(null);
  const [portalActive, setPortalActive] = useState(false);

  const universes = {
    "Earth-616": "Classic Marvel Comics universe — Spider-Man, X-Men, Avengers.",
    "Earth-199999": "Marvel Cinematic Universe — Iron Man, Loki, TVA.",
    "Earth-838": "Illuminati universe from Doctor Strange: Multiverse of Madness.",
    "Earth-1610": "Ultimate Universe — younger, modernized heroes."
  };

  const travel = (universe) => {
    setPortalActive(true);
    setTimeout(() => {
      setCurrentUniverse({
        name: universe,
        description: universes[universe]
      });
      setPortalActive(false);
    }, 1500); // portal animation duration
  };

  const randomJump = () => {
    const keys = Object.keys(universes);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    travel(randomKey);
  };

  return (
    <div className="App">
      <h1>🌀 Multiverse Navigator</h1>
      <p>Choose a universe to explore:</p>

      <div className="buttons">
        {Object.keys(universes).map((u) => (
          <button key={u} onClick={() => travel(u)}>
            {u}
          </button>
        ))}
        <button className="random" onClick={randomJump}>🎲 Random Jump</button>
      </div>

      {portalActive && <div className="portal"></div>}

      {currentUniverse && !portalActive && (
        <div className="universe">
          <h2>{currentUniverse.name}</h2>
          <p>{currentUniverse.description}</p>
        </div>
      )}
      <div className="portal1">

      </div>
    </div>
  );
}

export default Q;
