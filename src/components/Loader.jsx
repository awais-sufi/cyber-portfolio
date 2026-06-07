import { useEffect, useState } from "react";
import "../styles/Loader.css";

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`loader-overlay${hidden ? " hidden" : ""}`}>
      <div className="loader-body">
        <img src="/profile.jpeg" alt="Loading" className="loader-svg" />
        <div className="loader-name">
          Awais<span> Ali</span>
        </div>
      </div>
    </div>
  );
}
