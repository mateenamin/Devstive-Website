// components/AnimatedBackground.tsx

import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadLinksPreset } from "tsparticles-preset-links";
import type { Engine } from "tsparticles-engine";

const AnimatedBackground = () => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadLinksPreset(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        preset: "links",
        background: {
          color: {
            value: "transparent",
          },
        },
        fullScreen: {
          enable: true,
          zIndex: -1,
        },
        particles: {
          number: {
            value: 60,
            density: {
              enable: true,
              area: 800,
            },
          },
          color: {
            value: "#999",
          },
          links: {
            enable: true,
            distance: 120,
            color: "#999",
            opacity: 0.4,
            width: 1,
          },
          move: {
            enable: true,
            speed: 1,
            random: true,
            direction: "none",
            outModes: {
              default: "bounce",
            },
          },
          size: {
            value: 2,
            random: true,
          },
          opacity: {
            value: 0.6,
          },
        },
        detectRetina: true,
      }}
    />
  );
};

export default AnimatedBackground;
