import React from "react";
import "./Xeno.css";
export default function Xeno(){
    return(
        <div className="pms">
                <div className="xenoheading">
                    <p className="are"> ARE WE</p>
                    <p className="alone"> ALONE?</p>
                    <div className="crimsons"></div>
                    <div className="crimsons crimsons2"></div>
                    <div className="crimsons crimsons3"></div> 
                    <p className="question">Mostly in this endless universe Millions of galaxies exist</p>
                    <p className="question">with billions of planets having similar conditions to EARTH</p>
                    <p className="explore"> Then where is everybody?</p>
                </div>
                <section className="xenodes">
                    <p className="xenodes1">our universe is about 13.8 billion years old </p>
                    <p className="xenodes2">It contains approximately</p>
                    <section className="statss-grid">
                        <div className="stats-card">
                            <span>🌌</span>
                            <h3>2 Trillion</h3>
                            <p>Estimated galaxies</p>
                        </div>
                        <div className="stats-card">
                            <span>⭐</span>
                            <h3>200 Billion+</h3>
                            <p>Stars in the Milky Way</p>
                        </div>
                        <div className="stats-card">
                            <span>🪐</span>
                            <h3>Billions</h3>
                            <p>Habitable planets</p>
                        </div>
                        <div className="stats-card">
                            <span>⏳</span>
                            <h3>13.8 Billion</h3>
                            <p>Years of cosmic history</p>
                        </div>
                    </section>
                </section>
                <section className="para" >
                    <p className="where">So . . . where is everybody?</p>
                    <p className="yeah">The Galaxy must be Teeming with life </p>
                    <p className="yeah2">Yet . . . We are the only one's here </p>
                    <p className="yeah2">This is known as the </p>
                    <p className="fermi">FERMI PARADOX</p>
                </section>
                <section className="section">
                    <div className="paradox-box">
                            <div className="paradox-icon">
                                👾
                            </div>
                            <h3>A REASON FOR SILENCE</h3>
                            <p>
                                Given the enormous number of stars and
                                potentially habitable planets, intelligent
                                life might be expected to exist elsewhere.
                                Yet we have no confirmed evidence of
                                extraterrestrial civilizations.
                            </p>
                    </div>
                    <h3 className="six">SIX POSSIBLE EXPLANATIONS</h3>
                    <section className="fermi-grid">
                                <div className="fermi-card">
                                    <span>☠️</span>
                                    <h3>The Great Filter</h3>
                                    <p>Somewhere between the birth of life and an advanced civilization, there may be an almost impossible evolutionary barrier</p>
                                </div>

                                <div className="fermi-card">
                                    <span>🌍</span>
                                    <h3>Rare Earth Hypothesis</h3>
                                    <p>Earth-like conditions capable of supporting intelligent life may be extremely rare in the universe</p>
                                </div>

                                <div className="fermi-card">
                                    <span>🌑</span>
                                    <h3>Dark Forest Theory</h3>
                                    <p>Civilizations remain silent because revealing their location could attract dangerous attention</p>
                                </div>

                                <div className="fermi-card">
                                    <span>⏳</span>
                                    <h3>Self Destruction</h3>
                                    <p>Advanced civilizations might destroy themselves through war, technology, environmental collapse or other disasters</p>
                                </div>
                                <div className="fermi-card">
                                    <span>🛸</span>
                                    <h3>Zoo Hypothesis</h3>
                                    <p>Advanced extraterrestrial civilizations may already know about Earth but deliberately avoid contacting us</p>
                                </div>

                                <div className="fermi-card">
                                    <span>⏳</span>
                                    <h3>The First One's</h3>
                                    <p>Humanity may be among the first intelligent civilizations to emerge in the observable universe</p>
                                </div>
                    </section>
                </section>
        </div>
    )
}