import React from 'react';
import Particles, { ParticlesProvider } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

const initializeParticles = async (engine) => {
  await loadSlim(engine);
};

const particleOptions = {
  fullScreen: { enable: false },
  fpsLimit: 60,
  detectRetina: false,
  particles: {
    number: {
      value: 55,
      density: { enable: true, area: 900 },
    },
    color: { value: '#69A1EF' },
    shape: { type: 'circle' },
    opacity: { value: { min: 0.16, max: 0.4 } },
    size: { value: { min: 0.8, max: 2.4 } },
    links: {
      enable: true,
      distance: 140,
      color: '#538EE0',
      opacity: 0.13,
      width: 0.8,
    },
    move: {
      enable: true,
      direction: 'none',
      speed: { min: 0.45, max: 0.9 },
      random: true,
      straight: false,
      outModes: { default: 'bounce' },
    },
  },
  interactivity: {
    detectsOn: 'window',
    events: {
      onHover: { enable: true, mode: ['grab', 'attract'] },
      resize: { enable: true },
    },
    modes: {
      grab: { distance: 155, links: { opacity: 0.34 } },
      attract: { distance: 145, duration: 0.65, factor: 0.45, speed: 0.6, maxSpeed: 1 },
    },
  },
};

const ParticleBackground = () => (
  <ParticlesProvider init={initializeParticles}>
    <Particles
      id="portfolio-particles"
      options={particleOptions}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  </ParticlesProvider>
);

export default ParticleBackground;
