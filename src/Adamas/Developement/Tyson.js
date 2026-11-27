import React from "react";
import "./Tyson.css";
export default function Tyson() {
    return (
        <div classname="Swarm">
            <div className="ty-intro">
                <p className="frame0" > IN 1964 </p>
                <p className="frame" ><span className="niko"> Nikolai KARDASHEV</span> CATEGORISED CIVILIZATIONS PROGRESS  </p>
                <p className="frame2"> BY THE AMOUNT OF <span className="ENERGIFIER">ENERGY</span>  THEY CAN HARNESS </p>
                <p className="frame3">HE THEN CREATED A SCALE  BASED ON HIS CALCULATIONS</p>


                <p className="intro">INTRODUCING</p>
                <p className="thescale">THE KARDASHEV </p>
                <p className="thescal">SCALE</p>



            </div>
            <div className="ty-head">
                <p className="frame-1"> THIS SCALE CONSISTS OF FOUR TYPES OF CIVILIZATIONS</p>
                <a href="#civ0" className="Typer0">TYPE 0</a>
                <a href="#civ1" className="Typer1">TYPE I</a>
                <a href="#civ2" className="Typer2">TYPE II</a>
                <a href="#civ3" className="Typer3">TYPE III</a>


                <p className="t0line"></p>
                <p className="t1line"></p>
                <p className="t2line"></p>
                <p className="t3line"></p>





                <p className="t0blob"></p>
                <p className="t1blob"></p>
                <p className="t2blob"></p>
                <p className="t3blob"></p>


                <div className="line"></div>
            </div>
            <div className="Neil0" id="civ0">

                <video className="Neil0-video" autoPlay loop muted playsInline>
                    <source src={require("../EARTH1.mp4")} type="video/mp4" />
                </video>

                <p className="Typer0head" > TYPE 0</p>
                <p className="tyf1">✦  CIVILIZATION CLASSIFICATION ✦  </p>
                <p className="tyf2">PRIMITIVE</p>
                <p className="tyf1-1">✦  STAGE✦</p>
                <p className="tytf3">A CIVILIZATION AT IT'S INFANCY</p>
                <p className="tytf4"> A Type 0 civilization cannot harness all the energy available on its home planet</p>
                <p className="tytf4"> Humanity currently belongs to this category </p>
                <div className="cons">
                    <p className="capac">✦ENERGY CAPACITY✦</p>
                    <p className="power">10¹³ – 10¹⁶ Watts</p>
                </div>
                <p className="capab">✦TECHNOLOGICAL CAPABILITIES✦</p>
                <p className="c1">✦Uses fossil fuels and renewable energy</p>
                <p className="c1">✦Explores its own planetary system</p>
                <p className="c1">✦Has not mastered planetary energy resources</p>
                <p className="c1">✦Developing artificial intelligence and advanced technology</p>


            </div>


            <div className="Neil1" id="civ1">

                <video className="Neil1-video" autoPlay loop muted playsInline>
                    <source src={require("../Ep.mp4")} type="video/mp4" />
                </video>

                <p className="Typer1head" > TYPE I</p>
                <p className="Tyf1">✦  CIVILIZATION CLASSIFICATION ✦  </p>
                <p className="tyf2">PLANETARY</p>
                <p className="Tyf1-1">✦  STAGE✦</p>
                <p className="tytf3">MASTER OF A PLANET</p>
                <p className="Tytf4">A Type I civilization can harness and utilize energy on a planetary scale</p>
                <p className="Tytf4">  It could potentially control large-scale natural energy systems</p>
                <div className="Cons">
                    <p className="Capac">✦ENERGY CAPACITY✦</p>
                    <p className="power">10¹⁶ Watts</p>
                </div>
                <p className="Capab">✦TECHNOLOGICAL CAPABILITIES✦</p>
                <p className="C1">✦Harnesses energy from the entire planet</p>
                <p className="C1">✦Advanced weather and environmental management.</p>
                <p className="C1">✦ Global energy infrastructure.</p>
                <p className="C1">✦Extremely advanced communication technology.</p>


            </div>


            <div className="Neil2" id="civ2">

                <video className="Neil2-video" autoPlay loop muted playsInline>
                    <source src={require("../SS.mp4")} type="video/mp4" />
                </video>

                <p className="Typer2head" > TYPE II</p>
                <p className="Tyf1x">✦  CIVILIZATION CLASSIFICATION ✦  </p>
                <p className="tyf2">STELLAR</p>
                <p className="Tyf1-1x">✦  STAGE✦</p>
                <p className="tytf3">MASTER OF A STAR</p>
                <p className="Tytf4x">A Type II civilization can harness energy on the scale of its entire star</p>
                <p className="Tytf4x">  One theoretical possibility is a Dyson Sphere or Dyson Swarm</p>
                <div className="Consx">
                    <p className="Capacx">✦ENERGY CAPACITY✦</p>
                    <p className="power">10²⁶ Watts</p>
                </div>
                <p className="Capabx">✦TECHNOLOGICAL CAPABILITIES✦</p>
                <p className="C1x">✦Harnesses enormous amounts of stellar energy.</p>
                <p className="C1x">✦ Potential Dyson Swarm construction</p>
                <p className="C1x">✦ Advanced interplanetary civilization</p>
                <p className="C1x">✦ Can potentially utilize the resources of an entire star system</p>


            </div>


            <div className="Neil3" id="civ3">

                <video className="Neil3-video" autoPlay loop muted playsInline>
                    <source src={require("../Mw.mp4")} type="video/mp4" />
                </video>

                <p className="Typer3head" > TYPE III</p>
                <p className="Tyf1y">✦  CIVILIZATION CLASSIFICATION ✦  </p>
                <p className="tyf2">GALACTIC</p>
                <p className="Tyf1-1y">✦  STAGE✦</p>
                <p className="tytf3">MASTER OF THE GALAXY</p>
                <p className="Tytf4y">A Type III civilization can harness energy on a galactic scale</p>
                <p className="Tytf4y"> Potentially utilizing the resources of billions of star systems.</p>
                <div className="Consy">
                    <p className="Capacy">✦ENERGY CAPACITY✦</p>
                    <p className="power">10³⁶ Watts</p>
                </div>
                <p className="Capaby">✦TECHNOLOGICAL CAPABILITIES✦</p>
                <p className="C1y">✦Utilizes energy across an entire galaxy</p>
                <p className="C1y">✦ Potentially controls billions of star systems.</p>
                <p className="C1y">✦ Advanced interstellar transportation.</p>
                <p className="C1y">✦  Technology far beyond our current understanding.</p>


            </div>


        </div>
    )
}