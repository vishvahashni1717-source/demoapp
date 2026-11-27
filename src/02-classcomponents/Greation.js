
import React from "react";
import "./Universe.css";

const stages = [
  {
    number: "01",
    title: "THE BIG BANG",
    time: "13.8 BILLION YEARS AGO",
    description:
      "The universe began in an extremely hot and dense state. Space itself began expanding, marking the beginning of the universe as we know it.",
    className: "bigbang",
  },
  {
    number: "02",
    title: "COSMIC INFLATION",
    time: "A FRACTION OF A SECOND LATER",
    description:
      "The universe underwent an extraordinarily rapid expansion. Space expanded dramatically, creating the foundation for everything that would follow.",
    className: "inflation",
  },
  {
    number: "03",
    title: "THE FIRST ATOMS",
    time: "380,000 YEARS LATER",
    description:
      "As the universe cooled, electrons joined atomic nuclei to form the first neutral atoms. Light could now travel freely through space.",
    className: "atoms",
  },
  {
    number: "04",
    title: "THE FIRST STARS",
    time: "100–200 MILLION YEARS LATER",
    description:
      "Gravity pulled enormous clouds of gas together. The first stars ignited, illuminating the previously dark universe.",
    className: "stars",
  },
  {
    number: "05",
    title: "THE GALAXIES",
    time: "BILLIONS OF YEARS",
    description:
      "Stars gathered into enormous structures called galaxies. Billions of stars began forming the cosmic structures we see today.",
    className: "galaxies",
  },
  {
    number: "06",
    title: "THE SOLAR SYSTEM",
    time: "4.6 BILLION YEARS AGO",
    description:
      "A cloud of gas and dust collapsed under gravity. The Sun formed at its center, while the remaining material formed planets.",
    className: "solar",
  },
  {
    number: "07",
    title: "PLANET EARTH",
    time: "4.54 BILLION YEARS AGO",
    description:
      "Earth formed from the material surrounding our young Sun. Over billions of years, our planet developed oceans, an atmosphere and eventually life.",
    className: "earth",
  },
];

function Greation() {
  return (
    <div className="universe">

      <section className="hero">
        <div className="stars-bg"></div>

        <div className="hero-content">
          <p className="subtitle">A JOURNEY THROUGH TIME AND SPACE</p>

          <h1>
            THE <span>UNIVERSE</span>
          </h1>

          <h2>FROM NOTHINGNESS TO EVERYTHING</h2>

          <p className="hero-text">
            13.8 BILLION YEARS OF COSMIC EVOLUTION
          </p>

          <a href="#timeline" className="explore-btn">
            BEGIN THE JOURNEY ↓
          </a>
        </div>
      </section>

      <section className="timeline" id="timeline">

        <div className="section-heading">
          <p>THE STORY OF EXISTENCE</p>
          <h1>HOW IT ALL BEGAN</h1>
        </div>

        {stages.map((stage) => (
          <div className={`stage ${stage.className}`} key={stage.number}>

            <div className="visual">
              {stage.className === "bigbang" && (
                <div className="explosion">
                  <div className="core"></div>
                </div>
              )}

              {stage.className === "inflation" && (
                <div className="expanding">
                  {Array.from({ length: 30 }, (_, i) => (
                    <span key={i}></span>
                  ))}
                </div>
              )}

              {stage.className === "atoms" && (
                <div className="atom">
                  <div className="nucleus"></div>
                  <div className="electron electron1"></div>
                  <div className="electron electron2"></div>
                </div>
              )}

              {stage.className === "stars" && (
                <div className="star-field">
                  {Array.from({ length: 25 }, (_, i) => (
                    <span key={i}></span>
                  ))}
                </div>
              )}

              {stage.className === "galaxies" && (
                <div className="galaxy">
                  <div className="galaxy-core"></div>
                  <div className="arm arm1"></div>
                  <div className="arm arm2"></div>
                </div>
              )}

              {stage.className === "solar" && (
                <div className="solar-system">
                  <div className="sun"></div>
                  <div className="orbit orbit1">
                    <div className="planet mercury"></div>
                  </div>
                  <div className="orbit orbit2">
                    <div className="planet venus"></div>
                  </div>
                  <div className="orbit orbit3">
                    <div className="planet earth-planet"></div>
                  </div>
                  <div className="orbit orbit4">
                    <div className="planet mars"></div>
                  </div>
                </div>
              )}

              {stage.className === "earth" && (
                <div className="earth-container">
                  <div className="earth-globe"></div>
                  <div className="earth-glow"></div>
                </div>
              )}
            </div>

            <div className="stage-info">
              <p className="stage-number">{stage.number} / 07</p>

              <h1>{stage.title}</h1>

              <h3>{stage.time}</h3>

              <p>{stage.description}</p>
            </div>

          </div>
        ))}

      </section>

      <footer>
        <h1>AND THE UNIVERSE CONTINUES...</h1>
        <p>THE STORY IS STILL BEING WRITTEN.</p>
        <span>∞</span>
      </footer>

    </div>
  );
}

export default Greation;
