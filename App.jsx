import { useEffect, useRef, useState } from "react";

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const sections = {
    hero: useRef(null),
    missions: useRef(null),
    academy: useRef(null),
    ranking: useRef(null),
  };

  // Mouse tracking (for parallax)
  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // CTRL + K command palette
  useEffect(() => {
    const key = (e) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setCommandOpen(false);
  };

  return (
    <div style={styles.app}>
      <AnimatedBackground />

      {/* COMMAND PALETTE */}
      {commandOpen && (
        <div style={styles.command}>
          <div style={styles.commandBox}>
            <p style={{ opacity: 0.6 }}>Navigate Academy</p>
            <div onClick={() => scrollTo(sections.hero)}>🏠 Hero</div>
            <div onClick={() => scrollTo(sections.missions)}>⚔ Missions</div>
            <div onClick={() => scrollTo(sections.academy)}>🧠 Academy</div>
            <div onClick={() => scrollTo(sections.ranking)}>🏆 Ranking</div>
          </div>
        </div>
      )}

      {/* HERO */}
      <section ref={sections.hero} style={styles.section}>
        <div
          style={{
            ...styles.hero,
            transform: `translate(${mouse.x}px, ${mouse.y}px)`,
          }}
        >
          <h1 style={styles.title}>
            DARK <span style={styles.glow}>ACADEMY</span>
          </h1>

          <p style={styles.subtitle}>
            A next-generation knowledge system for elite learners.
          </p>

          <div style={styles.buttonRow}>
            <button
              style={styles.button}
              onClick={() => scrollTo(sections.missions)}
            >
              Enter System
            </button>

            <button
              style={styles.buttonGhost}
              onClick={() => setCommandOpen(true)}
            >
              CTRL + K
            </button>
          </div>
        </div>
      </section>

      {/* MISSIONS */}
      <section ref={sections.missions} style={styles.sectionDark}>
        <h2 style={styles.sectionTitle}>⚔ Missions</h2>

        <div style={styles.grid}>
          <Card title="Build UI System" desc="Advanced React dashboard" />
          <Card title="Design Thinking" desc="UI psychology mastery" />
          <Card title="AI Integration" desc="Smart assistant layer" />
        </div>
      </section>

      {/* ACADEMY */}
      <section ref={sections.academy} style={styles.section}>
        <h2 style={styles.sectionTitle}>🧠 Academy Core</h2>

        <div style={styles.split}>
          <HoverCard
            title="Neural UI System"
            desc="Learn futuristic interface architecture"
          />
          <HoverCard
            title="Cognitive Design"
            desc="Design based on human perception systems"
          />
        </div>
      </section>

      {/* RANKING */}
      <section ref={sections.ranking} style={styles.sectionDark}>
        <h2 style={styles.sectionTitle}>🏆 Ranking</h2>

        <div style={styles.rankCard}>
          <h1 style={{ fontSize: 60, margin: 0 }}>#01</h1>
          <p style={{ opacity: 0.7 }}>Top 1% Elite Scholar</p>
        </div>
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function Card({ title, desc }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p style={{ opacity: 0.7 }}>{desc}</p>
    </div>
  );
}

function HoverCard({ title, desc }) {
  const ref = useRef();

  const move = (e) => {
    const x = e.nativeEvent.offsetX;
    const y = e.nativeEvent.offsetY;
    ref.current.style.transform = `rotateX(${(y - 100) / 10}deg) rotateY(${
      (x - 100) / 10
    }deg)`;
  };

  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() =>
        (ref.current.style.transform = "rotateX(0deg) rotateY(0deg)")
      }
      style={styles.hoverCard}
    >
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}

function AnimatedBackground() {
  useEffect(() => {
    const c = document.getElementById("bg");
    const ctx = c.getContext("2d");

    c.width = window.innerWidth;
    c.height = window.innerHeight;

    let particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      r: Math.random() * 2,
      dx: (Math.random() - 0.5) * 0.6,
      dy: (Math.random() - 0.5) * 0.6,
    }));

    function draw() {
      ctx.clearRect(0, 0, c.width, c.height);

      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > c.width) p.dx *= -1;
        if (p.y < 0 || p.y > c.height) p.dy *= -1;

        ctx.fillStyle = "rgba(124,92,255,0.4)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    draw();
  }, []);

  return <canvas id="bg" style={styles.canvas} />;
}

/* ================= STYLES ================= */

const styles = {
  app: {
    background: "#05060a",
    color: "white",
    fontFamily: "sans-serif",
    overflowX: "hidden",
  },

  canvas: {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 0,
  },

  section: {
    minHeight: "100vh",
    padding: "120px 10%",
    position: "relative",
    zIndex: 2,
  },

  sectionDark: {
    minHeight: "100vh",
    padding: "120px 10%",
    background: "rgba(255,255,255,0.02)",
    position: "relative",
    zIndex: 2,
  },

  hero: {
    padding: 60,
    borderRadius: 25,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    transition: "0.2s",
  },

  title: {
    fontSize: 70,
    margin: 0,
  },

  glow: {
    color: "#7c5cff",
    textShadow: "0 0 20px #7c5cff",
  },

  subtitle: {
    opacity: 0.7,
    marginTop: 10,
  },

  buttonRow: {
    marginTop: 30,
    display: "flex",
    gap: 10,
  },

  button: {
    padding: "12px 20px",
    background: "#7c5cff",
    border: "none",
    color: "white",
    borderRadius: 10,
    cursor: "pointer",
  },

  buttonGhost: {
    padding: "12px 20px",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    borderRadius: 10,
    cursor: "pointer",
  },

  sectionTitle: {
    fontSize: 40,
    marginBottom: 30,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 20,
  },

  card: {
    padding: 20,
    borderRadius: 15,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
  },

  split: {
    display: "flex",
    gap: 20,
  },

  hoverCard: {
    flex: 1,
    padding: 30,
    borderRadius: 20,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    transition: "0.2s",
    transformStyle: "preserve-3d",
  },

  rankCard: {
    textAlign: "center",
    padding: 50,
    borderRadius: 20,
    background: "rgba(124,92,255,0.1)",
    border: "1px solid rgba(124,92,255,0.3)",
  },

  command: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },

  commandBox: {
    width: 400,
    background: "#111",
    padding: 20,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.1)",
  },
};
