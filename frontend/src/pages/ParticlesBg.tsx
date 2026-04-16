// components/ParticlesBg.tsx
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Engine } from "@tsparticles/engine";

export default function ParticlesBg() {
  const init = async (main: Engine) => await loadFull(main);

  return (
    <Particles
      init={init}
      options={{
        particles: {
          number: { value: 60 },
          move: { enable: true, speed: 1 },
          links: { enable: true, color: "#6366f1" },
          size: { value: 2 },
          opacity: { value: 0.4 },
        },
      }}
      className="absolute inset-0 -z-10"
    />
  );
}