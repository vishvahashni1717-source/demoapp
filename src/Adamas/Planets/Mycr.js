import React from "react";
import "./Mycr.css";
export default function Mycr(){
    return(

              <div className="Universe">
                    <section className="heading">
                        <div className="starbg"></div>
                        <div className="headcont">
                            <h1>
                                OUR <span>UNIVERSE</span>
                            </h1>
                            <p className="journey">A JOURNEY THROUGH TIME AND SPACE</p>
                            <h2>FROM NOTHINGNESS TO EVERYTHING</h2>
                            <p className="evolution">
                                13.8 BILLION YEARS OF COSMIC EVOLUTION
                            </p>
                            <a href="#timeline" className="dora">
                                BEGIN THE JOURNEY ↓
                            </a>
                        </div>
                    </section>
                    <div className="jb" id="timeline">hhhh</div>

                    <section className="subcont" >
                        <div className="expansion" >

                             <div className="bang">
                                <div className="explode">
                                    <div className="Ucore"></div>
                                </div>
                            </div >
                            <div className="cdes">
                                    <p>  01 / 05</p>
                                    <p>THE   BIG   BANG</p>
                                    <p>13.8 BILLION YEARS AGO</p>
                                    <p>      The universe began in an extremely hot and dense state</p>
                                    <p> Space itself began expanding, marking the beginning of the universe as we know it</p>
                                    <p> Giving Birth to building blocks of reality "Atoms"</p>
                           </div>
                        </div>
                    </section>
                    <section className="base" >
                            <div className="atomic">
                                    <div className="n1"></div>
                                    <div className=" eorbit1">
                                        <div className="electro1"></div>
                                    </div>
                                    <div className=" eorbit2">
                                            <div className="eelectro1"></div>
                                            <div className="eelectro2"></div>
                                    </div>
                                    <div className="narm1"></div>
                                    <div className="narm2"></div>
                            </div>
                            <div className="atomicdes">
                                    <p>  02 / 05</p>
                                    <p>THE FIRST ATOMS</p>
                                    <p>380,000 YEARS LATER</p>
                                    <p> As the universe cooled, electrons joined atomic nuclei to form the first neutral atoms</p>
                                    <p> Light could now travel freely through space</p>
                            </div>
                           
                    </section>
                    <section className="thirdone">
                            <div className="starfield">
                                <span className="s1"></span>
                                <span className="s2"></span>
                                <span className="s3"></span>
                                <span className="s4"></span>
                                <span className="s5"></span>
                                <span className="s6"></span>
                                <span className="s7"></span>
                                <span className="s8"></span>
                            </div>  
                            <div className="stardes">
                                    <p>  03 / 05</p>
                                    <p>THE FIRST STARS APPEAR</p>
                                    <p>100–200 MILLION YEARS LATER</p>
                                    <p>Gravity pulled enormous clouds of gas together</p>
                                    <p> The first stars ignited, illuminating the previously dark universe</p>
                            </div>
                    </section>
                    <section className="Milkyway">
                            <div className="bh"></div>
                            <div className="galarm1"></div>
                            <div className="Gdes">
                                    <p>  04 / 05</p>
                                    <p>THE FIRST GALAXIES APPEAR</p>
                                    <p>BILLIONS OF YEARS</p>
                                    <p>A cloud of gas and dust collapsed under gravity</p>
                                    <p> Billions of stars began forming with a black hole at the center as  cosmic structures we see today</p>
                            </div>       
                    </section>
                    <section className="idkss">
                            <div className="sunboi"><img  className="sunimg"src="data:image/jpeg;base64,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" alt="Sun"></img> </div>
                            <div className="earth5orbit">   
                                   <div className="earthean"><img className="earthimg" src="data:image/jpeg;base64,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"  alt="Earth" ></img></div>
                                    <div className="moonorbitidk">
                                          <div className="moonidk"></div>
                                    </div>                            
                            </div>
                            <div className="ssdes">
                                    <p>  05/ 05</p>
                                    <p>PLANET EARTH</p>
                                    <p>4.6 BILLION YEARS AGO</p>
                                    <p>Earth formed from the material surrounding our young Sun</p>
                                    <p> The Sun formed at its center, while the remaining material formed planets</p>
                             </div>    
                    </section>
                </div>
    )
}