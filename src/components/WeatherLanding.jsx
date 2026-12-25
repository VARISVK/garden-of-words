import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { getWeather } from '../services/weatherApi';

// Pre-computed raindrop data — stable, no recalculation on re-render
// Each drop travels diagonally: xDrift mimics wind, varied speed & length for realism
const RAINDROPS = Array.from({ length: 55 }, (_, i) => {
  const speed = 1.4 + (i % 7) * 0.18; // slower: 1.4 – 2.5s per drop
  const drift = 80 + (i % 5) * 20; // horizontal travel per fall (px)
  return {
    id: i,
    left: ((i * 6.3 + 1) % 110) - 5, // spread across full width + overflow
    delay: (i * 0.11) % 3.2,
    duration: speed,
    drift,
    height: 55 + (i % 6) * 18, // 55 – 145px streak length
    opacity: 0.45 + (i % 4) * 0.12, // subtle opacity variation
  };
});

// ── Physics helpers ──────────────────────────────────────────────────────────
let _particleId = 0;

/**
 * Generate scatter particles with real physics:
 *  - random launch angle (mostly upward & sideways like water shaken off)
 *  - initial velocity magnitude varied per particle
 *  - gravity applied over time (quadratic y)
 *  - air-resistance damps horizontal component
 */
function spawnParticles(count = 20) {
  return Array.from({ length: count }, (_, i) => {
    // Launch angle: full circle so drops scatter all around umbrella rim
    const angleDeg = (360 / count) * i + (Math.random() - 0.5) * 28;
    const angleRad = (angleDeg * Math.PI) / 180;

    // Speed: varied — mimics rim fling
    const speed = 55 + Math.random() * 80;
    const vx = Math.cos(angleRad) * speed;
    const vy = Math.sin(angleRad) * speed; // negative = upward in screen coords

    // Gravity pulls drops down; drag damps horizontal
    const gravity = 220 + Math.random() * 100;
    const drag = 0.72 + Math.random() * 0.12;

    const size = 3 + Math.random() * 4;
    const dur = 0.55 + Math.random() * 0.35;

    // Pre-bake 3-keyframe positions: launch → peak → land
    const x1 = vx * drag * 0.4;
    const y1 = -vy * 0.4 + gravity * 0.16 * 0.4;
    const x2 = vx * drag;
    const y2 = -vy + gravity;

    return {
      id: _particleId++,
      x1,
      y1,
      x2,
      y2,
      size,
      dur,
      delay: Math.random() * 0.06,
    };
  });
}

const WeatherLanding = ({ onStart }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [spinDeg, setSpinDeg] = useState(0);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const fetchWeather = async () => {
      let lat = 51.5074,
        lon = -0.1278;
      if ('geolocation' in navigator) {
        try {
          const pos = await new Promise((res, rej) =>
            navigator.geolocation.getCurrentPosition(res, rej),
          );
          lat = pos.coords.latitude;
          lon = pos.coords.longitude;
        } catch (e) {}
      }
      const data = await getWeather(lat, lon);
      if (data) setWeather(data);
      setLoading(false);
    };
    fetchWeather();
  }, []);

  // ── Click handler ────────────────────────────────────────────────────────
  const handleUmbrellaClick = () => {
    if (spinning) return;

    setSpinDeg((prev) => prev + 360);
    setSpinning(true);
    setParticles(spawnParticles(20));

    setTimeout(() => {
      setParticles([]);
      setSpinning(false);
    }, 950);
  };

  return (
    <div
      style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '2rem',
        background: 'linear-gradient(170deg, #14532d 0%, #166534 50%, #15803d 100%)',
      }}
    >
      {/* ─── RAIN — diagonal wind-blown drops ─── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 999,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {RAINDROPS.map((drop) => (
          <motion.div
            key={drop.id}
            initial={{ x: 0, y: -150 }}
            animate={{ x: drop.drift, y: 980 }}
            transition={{
              duration: drop.duration,
              repeat: Infinity,
              delay: drop.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              left: `${drop.left}%`,
              width: '1.5px',
              height: `${drop.height}px`,
              background: `linear-gradient(to bottom, transparent, rgba(255,255,255,${drop.opacity}))`,
              borderRadius: '0 0 2px 2px',
              transform: `rotate(${Math.atan2(drop.drift, 980) * (180 / Math.PI)}deg)`,
              filter: 'blur(0.5px)',
            }}
          />
        ))}
      </div>

      {/* ─── HEADER ─── */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ zIndex: 10, textAlign: 'center', marginTop: '2.5rem' }}
      >
        <h1
          style={{
            fontSize: '3.5rem',
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: '-0.04em',
            textShadow: '0 4px 24px rgba(0,0,0,0.5)',
            marginBottom: '0.4rem',
          }}
        >
          Garden of words
        </h1>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            color: 'rgba(255,255,255,0.45)',
            fontSize: '0.65rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.25em',
          }}
        >
          <MapPin size={11} />
          <span>Weather Intelligence</span>
        </div>
      </motion.div>

      {/* ─── UMBRELLA + SCATTER PARTICLES ─── */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        {/* Soft ambient glow */}
        <div
          style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', width: '300px', height: '300px' }}>
          {/* ── SCATTER PARTICLES (physics droplets) ── */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
              animate={{
                x: [0, p.x1, p.x2],
                y: [0, p.y1, p.y2],
                opacity: [0.9, 0.7, 0],
                scale: [1, 0.85, 0.4],
              }}
              transition={{
                duration: p.dur,
                delay: p.delay,
                ease: 'easeIn',
                times: [0, 0.38, 1],
              }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '45%',
                width: `${p.size}px`,
                height: `${p.size}px`,
                marginLeft: `-${p.size / 2}px`,
                marginTop: `-${p.size / 2}px`,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95), rgba(180,220,255,0.7))',
                boxShadow: '0 0 5px rgba(180,220,255,0.5)',
                pointerEvents: 'none',
                zIndex: 50,
              }}
            />
          ))}

          {/* ── UMBRELLA — idle float + click spin ── */}
          <motion.div
            onClick={handleUmbrellaClick}
            animate={spinning ? { rotate: spinDeg } : { y: [0, -18, 0], rotate: [-2, 2, -2] }}
            transition={
              spinning
                ? { duration: 0.5, ease: [0.15, 0.85, 0.35, 1.1] }
                : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{
              position: 'absolute',
              inset: 0,
              cursor: 'pointer',
              transformOrigin: '50% 48%',
            }}
            whileHover={!spinning ? { scale: 1.05 } : {}}
            whileTap={!spinning ? { scale: 0.95 } : {}}
          >
            <img
              src="/wagasa-transparent.png"
              alt="Transparent Japanese Umbrella"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                display: 'block',
                userSelect: 'none',
                WebkitUserDrag: 'none',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>

        {/* Temperature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', marginTop: '1.2rem' }}
        >
          <span
            style={{
              fontSize: '5rem',
              fontWeight: 900,
              color: '#ffffff',
              textShadow: '0 2px 16px rgba(0,0,0,0.3)',
              lineHeight: 1,
            }}
          >
            {weather?.temperature ?? '--'}°
          </span>
          <p
            style={{
              color: 'rgba(255,255,255,0.45)',
              fontWeight: 700,
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.22em',
              marginTop: '0.5rem',
            }}
          >
            {loading ? 'Detecting...' : 'Scattered Rain · Cool Breeze'}
          </p>
        </motion.div>
      </div>

      {/* ─── BOTTOM CTA ─── */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        style={{
          width: '100%',
          maxWidth: '360px',
          zIndex: 10,
          marginBottom: '3rem',
        }}
      >
        <button
          onClick={onStart}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.97)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
          style={{
            width: '100%',
            padding: '1.2rem',
            background: '#ffffff',
            color: '#14532d',
            border: 'none',
            borderRadius: '20px',
            fontSize: '1.15rem',
            fontWeight: 900,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
            transition: 'transform 0.15s',
            fontFamily: 'inherit',
          }}
        >
          Get Started
          <ArrowRight size={22} />
        </button>
        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button
            onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.35)',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              transition: 'color 0.2s',
              fontFamily: 'inherit',
            }}
          >
            Already have an account? Sign In
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default WeatherLanding;
