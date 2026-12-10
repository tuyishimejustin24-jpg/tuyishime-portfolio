
import "./SolarSystem.jsx";

const planets = [
  { name: "Mercury", className: "mercury", orbit: "orbit-1" },
  { name: "Venus", className: "venus", orbit: "orbit-2" },
  { name: "Earth", className: "earth", orbit: "orbit-3" },
  { name: "Mars", className: "mars", orbit: "orbit-4" },
  { name: "Jupiter", className: "jupiter", orbit: "orbit-5" },
  { name: "Saturn", className: "saturn", orbit: "orbit-6" },
  { name: "Uranus", className: "uranus", orbit: "orbit-7" },
  { name: "Neptune", className: "neptune", orbit: "orbit-8" },
];

function SolarSystem() {
  return (
    <>
      <style>{`
.solar-system-container {
  width: 350px;
  min-height: 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle, #172554, #020617 75%);
  border-radius: 20px;
  padding: 10px;
}

   .solar-system {
  width: 350px;
  height: 350px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transform: scale(0.65);
}
        .sun {
          width: 65px;
          height: 65px;
          background: radial-gradient(circle, #fff7ae, #ffb300, #f97316);
          border-radius: 50%;
          box-shadow: 0 0 25px #fbbf24, 0 0 60px #f97316;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #111827;
          font-size: 11px;
          font-weight: bold;
          z-index: 5;
        }

        .planet-orbit {
          position: absolute;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          animation: solar-orbit 20s linear infinite;
        }

        .planet {
          position: absolute;
          top: 50%;
          right: -7px;
          transform: translateY(-50%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .planet-label {
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          color: white;
          font-size: 11px;
          white-space: nowrap;
          text-shadow: 0 1px 4px black;
        }

        .orbit-1 { width: 110px; height: 110px; animation-duration: 5s; }
        .orbit-2 { width: 160px; height: 160px; animation-duration: 8s; }
        .orbit-3 { width: 215px; height: 215px; animation-duration: 11s; }
        .orbit-4 { width: 270px; height: 270px; animation-duration: 15s; }
        .orbit-5 { width: 340px; height: 340px; animation-duration: 22s; }
        .orbit-6 { width: 410px; height: 410px; animation-duration: 28s; }
        .orbit-7 { width: 480px; height: 480px; animation-duration: 34s; }
        .orbit-8 { width: 550px; height: 550px; animation-duration: 40s; }

        .mercury { width: 10px; height: 10px; background: #a8a29e; }
        .venus { width: 16px; height: 16px; background: #eabf83; }
        .earth {
          width: 18px;
          height: 18px;
          background: #2563eb;
          box-shadow: inset -4px -3px 0 #166534;
        }
        .mars { width: 14px; height: 14px; background: #ef4444; }
        .jupiter {
          width: 30px;
          height: 30px;
          background: #d6a77a;
          box-shadow: inset -5px -2px 0 #9a6344;
        }
        .saturn {
          width: 25px;
          height: 25px;
          background: #e9d5a1;
        }
        .saturn::after {
          content: "";
          position: absolute;
          width: 42px;
          height: 12px;
          border: 3px solid #c4a46a;
          border-radius: 50%;
          transform: rotate(-25deg);
        }
        .uranus { width: 20px; height: 20px; background: #67e8f9; }
        .neptune { width: 19px; height: 19px; background: #2563eb; }

        @keyframes solar-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .solar-caption {
          color: #cbd5e1;
          font-size: 14px;
          text-align: center;
          margin-top: 10px;
        }

        @media (max-width: 650px) {
          .solar-system {
            transform: scale(0.55);
            margin: -120px 0;
          }
          .solar-system-container { min-height: 420px; }
        }
      `}</style>

      <div className="solar-system-container">
        <div className="solar-system">
          <div className="sun">Sun</div>

          {planets.map((planet) => (
            <div
              className={`planet-orbit ${planet.orbit}`}
              key={planet.name}
            >
              <div className={`planet ${planet.className}`}>
                <span className="planet-label">
                  {planet.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="solar-caption">
          Our Solar System — The Sun and Eight Planets
        </p>
      </div>
    </>
  );
}

export default SolarSystem;
