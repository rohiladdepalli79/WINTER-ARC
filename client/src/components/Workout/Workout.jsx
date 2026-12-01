import { useEffect, useRef, useState } from "react";
import { createPoseLandmarker } from "../../services/pose.js";

export default function Workout() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState("prep");
  const [exercise, setExercise] = useState("pushups");
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
  }, []);

  async function start() {
    setCameraError("");
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      videoRef.current.srcObject = streamRef.current;
      await videoRef.current.play();
      landmarkerRef.current = await createPoseLandmarker();
      setPhase("calibrating");
    } catch (e) {
      setCameraError(e.message || "Camera access is required.");
    }
  }

  function close() {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setOpen(false);
    setPhase("prep");
  }

  if (!open) return (
    <button className="floating-workout" onClick={() => setOpen(true)}>Workout</button>
  );

  return (
    <div id="wo">
      {phase === "prep" && (
        <section className="wo-screen">
          <div className="prep">
            <p className="kick">Winter Arc</p><h2>Verify your workout</h2>
            <p className="sub">Camera processing stays on your device. No video is uploaded.</p>
            <div className="tiles">
              {["pushups", "squats", "lunges", "plank"].map(x =>
                <button className="tile" aria-pressed={exercise === x} onClick={() => setExercise(x)} key={x}>
                  <i>Exercise</i><b>{x}</b>
                </button>
              )}
            </div>
            <button className="btn" onClick={start}>Enable camera</button>
            <button className="btn ghost" onClick={close}>Not now</button>
            {cameraError && <p className="warn">{cameraError}</p>}
          </div>
        </section>
      )}
      {phase !== "prep" && (
        <>
          <video ref={videoRef} playsInline muted />
          <div className="wo-top"><button className="wo-round" onClick={close}>×</button><div className="wo-title">{exercise}</div><div className="wo-prog">0 / 10</div></div>
          <div className="wo-banner" data-tone="ok">SHOW YOUR FULL BODY</div>
          <div className="wo-frame"><i/><i/><i/><i/></div>
          <div className="wo-bottom"><button className="wo-finish" onClick={close}>Finish</button></div>
        </>
      )}
    </div>
  );
}
