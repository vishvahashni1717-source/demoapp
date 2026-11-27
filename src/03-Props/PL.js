import "./ULT.css";

export default function PL() {
  return (
    <div className="pulsar-scene" aria-label="Animated pulsar star">
      {/* <div className="pulsar-beam pulsar-beam--one" /> */}
      <div className="pulsar-beam pulsar-beam--two" />
      <div className="pulsar-star">
        <div className="pulsar-core" />
      </div>
      <div className="pulsar-orbit pulsar-orbit--one" />
      <div className="pulsar-orbit pulsar-orbit--two" />
    </div>
  );
}