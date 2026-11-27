import "./ULT.css";

export default function BH() {
  return (
    <div className="blackhole-scene" aria-label="Animated black hole">
      <div className="blackhole-disk blackhole-disk--outer" />
      <div className="blackhole-lensing" />
      <div className="blackhole-core" />
      <div className="blackhole-disk blackhole-disk--inner" />
      <div className="blackhole-glow" />
    </div>
  );
}