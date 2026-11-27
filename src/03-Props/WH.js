import "./ULT.css";

export default function WH() {
  return (
    <div className="wormhole-scene" aria-label="Animated wormhole">
      <div className="wormhole-stars" />
      <div className="wormhole-tunnel">
        <div className="wormhole-ring wormhole-ring--one" />
        <div className="wormhole-ring wormhole-ring--two" />
        <div className="wormhole-ring wormhole-ring--three" />
        <div className="wormhole-center" />
      </div>
    </div>
  );
}