import { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader({ onDone }) {
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setExit(true), 1400);
    const t2 = setTimeout(() => onDone(), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  return (
    <div className={`preloader ${exit ? "exit" : ""}`}>
      <div className="preloader-inner">
        <div className="preloader-initials">
          <span className="initial" style={{ animationDelay: "0ms" }}>I</span>
          <span className="initial" style={{ animationDelay: "150ms" }}>P</span>
        </div>
        <div className="preloader-bar">
          <div className="preloader-progress" />
        </div>
      </div>
    </div>
  );
}
