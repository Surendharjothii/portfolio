import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const sectionVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function AnimatedSection({ children, reduceMotion }) {
  return (
    <motion.div
      className="section-reveal"
      variants={sectionVariants}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? "visible" : undefined}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.08 }}
    >
      {children}
    </motion.div>
  );
}

function AtmosphereEffect({ reduceMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!canvas || reduceMotion) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    let animationFrame;
    let lastFrameTime = 0;
    let width = 0;
    let height = 0;
    let drops = [];
    let embers = [];
    let sparks = [];
    let lastTrailTime = 0;
    let lastTrailPoint = null;
    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      isCoarsePointer ? 1 : 1.5,
    );

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const dropCount = Math.min(
        isCoarsePointer ? 45 : 150,
        Math.ceil((width * height) / (isCoarsePointer ? 22000 : 9000)),
      );
      drops = Array.from({ length: dropCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 16 + Math.random() * 22,
        speed: 48 + Math.random() * 58,
        drift: 5 + Math.random() * 14,
        opacity: 0.28 + Math.random() * 0.3,
      }));
      const emberCount = isCoarsePointer ? 10 : 34;
      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1 + Math.random() * 1.8,
        speed: 12 + Math.random() * 38,
        drift: 5 + Math.random() * 15,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.32 + Math.random() * 0.48,
      }));
    };

    const drawAtmosphere = (time) => {
      animationFrame = window.requestAnimationFrame(drawAtmosphere);
      if (time - lastFrameTime < (isCoarsePointer ? 40 : 24)) return;

      const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      context.clearRect(0, 0, width, height);

      drops.forEach((drop) => {
        drop.x -= drop.drift * delta;
        drop.y += drop.speed * delta;

        if (drop.y > height + drop.length) {
          drop.x = Math.random() * width;
          drop.y = -drop.length - Math.random() * 120;
        }

        context.beginPath();
        context.moveTo(drop.x, drop.y);
        context.lineTo(drop.x - 3, drop.y + drop.length);
        context.strokeStyle = `rgba(239, 67, 83, ${drop.opacity})`;
        context.lineWidth = 0.9;
        context.stroke();
      });

      embers.forEach((ember) => {
        ember.y -= ember.speed * delta;
        ember.x += Math.sin(time / 900 + ember.phase) * ember.drift * delta;

        if (ember.y < -8) {
          ember.x = Math.random() * width;
          ember.y = height + Math.random() * 60;
        }

        context.beginPath();
        context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 112, 48, ${ember.opacity})`;
        context.shadowColor = "rgba(255, 76, 35, 0.8)";
        context.shadowBlur = isCoarsePointer ? 4 : 9;
        context.fill();
      });
      context.shadowBlur = 0;

      sparks = sparks.filter((spark) => spark.life > 0);
      sparks.forEach((spark) => {
        spark.life -= delta;
        spark.x += spark.velocityX * delta;
        spark.y += spark.velocityY * delta;
        spark.velocityY += 54 * delta;

        const opacity = spark.opacity * Math.max(spark.life / spark.maxLife, 0);
        context.beginPath();
        context.arc(spark.x, spark.y, spark.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${spark.color}, ${opacity})`;
        context.shadowColor = `rgba(${spark.color}, ${opacity})`;
        context.shadowBlur = isCoarsePointer ? 5 : 12;
        context.fill();
      });
      context.shadowBlur = 0;
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      const point = { x: event.clientX, y: event.clientY };
      const movedEnough =
        !lastTrailPoint ||
        Math.hypot(point.x - lastTrailPoint.x, point.y - lastTrailPoint.y) > 10;

      if (movedEnough && now - lastTrailTime > 34) {
        sparks.push({
          ...point,
          velocityX: (Math.random() - 0.5) * 32,
          velocityY: -10 - Math.random() * 32,
          life: 0.28 + Math.random() * 0.24,
          maxLife: 0.52,
          radius: 1 + Math.random() * 1.5,
          opacity: 0.8,
          color: Math.random() > 0.35 ? "255, 117, 48" : "237, 38, 63",
        });
        if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
        lastTrailTime = now;
      }

      lastTrailPoint = point;
    };

    const handlePointerDown = (event) => {
      const sparkCount = isCoarsePointer ? 10 : 18;
      for (let index = 0; index < sparkCount; index += 1) {
        const angle = (Math.PI * 2 * index) / sparkCount;
        const speed = 45 + Math.random() * 130;
        const lifetime = 0.35 + Math.random() * 0.45;
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          velocityX: Math.cos(angle) * speed,
          velocityY: Math.sin(angle) * speed,
          life: lifetime,
          maxLife: lifetime,
          radius: 1 + Math.random() * 1.7,
          opacity: 0.9,
          color: index % 3 === 0 ? "255, 160, 62" : "242, 48, 62",
        });
      }
      if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    animationFrame = window.requestAnimationFrame(drawAtmosphere);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="atmosphere-canvas"
      aria-hidden="true"
    />
  );
}

function Butterfly({ className, flightClassName }) {
  const flightAnimation = useRef(null);

  useEffect(() => () => flightAnimation.current?.cancel(), []);

  const handleClick = (event) => {
    const button = event.currentTarget;
    const butterfly = button.firstElementChild;
    const computedStyle = window.getComputedStyle(butterfly);
    const [fromX = 0, fromY = 0] =
      computedStyle.translate === "none"
        ? []
        : computedStyle.translate.split(" ").map((value) => Number.parseFloat(value));
    const fromRotate =
      computedStyle.rotate === "none"
        ? 0
        : Number.parseFloat(computedStyle.rotate);
    const navBottom = document.querySelector("nav")?.getBoundingClientRect().bottom ?? 0;
    const minX = -button.offsetLeft;
    const maxX = window.innerWidth - button.offsetLeft - button.offsetWidth;
    const minY = Math.max(
      -button.offsetTop,
      navBottom + 12 - button.offsetTop,
    );
    const maxY = window.innerHeight - button.offsetTop - button.offsetHeight;
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const randomOffset = (current, min, max, distance) =>
      clamp(current + (Math.random() - 0.5) * distance * 2, min, max);
    let toX = randomOffset(fromX, minX, maxX, 180);
    let toY = randomOffset(fromY, minY, maxY, 140);

    if (Math.hypot(toX - fromX, toY - fromY) < 80) {
      toX = clamp(fromX + (Math.random() < 0.5 ? -110 : 110), minX, maxX);
      toY = clamp(fromY + (Math.random() < 0.5 ? -80 : 80), minY, maxY);
    }

    const waypoint = (progress, spreadX, spreadY) => ({
      x: clamp(
        fromX + (toX - fromX) * progress + (Math.random() - 0.5) * spreadX,
        minX,
        maxX,
      ),
      y: clamp(
        fromY + (toY - fromY) * progress + (Math.random() - 0.5) * spreadY,
        minY,
        maxY,
      ),
    });
    const firstWaypoint = waypoint(0.32, 110, 150);
    const secondWaypoint = waypoint(0.72, 90, 110);
    const firstBank =
      (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 12);
    const secondBank =
      (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 14);

    butterfly.style.translate = `${fromX}px ${fromY}px`;
    butterfly.style.rotate = `${fromRotate}deg`;
    flightAnimation.current?.cancel();
    button.classList.add("butterfly-flight--active");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const animation = butterfly.animate(
      [
        {
          translate: `${fromX}px ${fromY}px`,
          rotate: `${fromRotate}deg`,
          offset: 0,
          easing: "cubic-bezier(0.3, 0, 0.7, 1)",
        },
        {
          translate: `${firstWaypoint.x}px ${firstWaypoint.y}px`,
          rotate: `${firstBank}deg`,
          offset: 0.34,
          easing: "cubic-bezier(0.35, 0, 0.65, 1)",
        },
        {
          translate: `${secondWaypoint.x}px ${secondWaypoint.y}px`,
          rotate: `${secondBank}deg`,
          offset: 0.72,
          easing: "cubic-bezier(0.35, 0, 0.65, 1)",
        },
        {
          translate: `${toX}px ${toY}px`,
          rotate: "0deg",
          offset: 1,
        },
      ],
      {
        duration: prefersReducedMotion ? 0 : 3000,
        fill: "forwards",
      },
    );
    flightAnimation.current = animation;
    animation.onfinish = () => {
      if (flightAnimation.current !== animation) return;
      butterfly.style.translate = `${toX}px ${toY}px`;
      butterfly.style.rotate = "0deg";
      button.classList.remove("butterfly-flight--active");
      animation.cancel();
      if (flightAnimation.current === animation) {
        flightAnimation.current = null;
      }
    };
  };

  return (
    <button
      className={`butterfly-flight ${flightClassName}`}
      type="button"
      aria-label="Make butterfly fly"
      onClick={handleClick}
    >
      <svg
        className={`butterfly ${className}`}
        viewBox="0 0 64 64"
        aria-hidden="true"
        focusable="false"
      >
        <g className="butterfly-wing butterfly-wing--left">
          <path d="M31 29C23 8 6 8 5 22c-1 10 10 15 25 14z" />
          <path d="M30 36C17 31 10 40 16 49c5 7 12 4 15-7z" />
        </g>
        <g className="butterfly-wing butterfly-wing--right">
          <path d="M33 29C41 8 58 8 59 22c1 10-10 15-25 14z" />
          <path d="M34 36c13-5 20 4 14 13-5 7-12 4-15-7z" />
        </g>
        <path className="butterfly-body" d="M31 27h2v22h-2z" />
        <path className="butterfly-antenna" d="M31 28c-6-5-7-8-7-11m9 11c6-5 7-8 7-11" />
      </svg>
    </button>
  );
}

function App() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    const updatePointer = (event) => {
      if (event.pointerType !== "mouse") return;
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      root.classList.add("has-pointer");
      const target = event.target;
      root.classList.toggle(
        "cursor-hovering",
        target instanceof Element &&
          Boolean(target.closest("a, button, input, textarea, select, label")),
      );
    };

    const updateScrollProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
      root.style.setProperty("--scroll-progress", String(progress));
    };

    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();

    return () => {
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      root.classList.remove("has-pointer", "cursor-hovering");
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll(
      ".detail-card, .skills-category, .project-card, .contact-form-box, .contact-detail-item",
    );

    const handleCardMove = (event) => {
      if (event.pointerType !== "mouse") return;

      const card = event.currentTarget;
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;

      card.style.setProperty("--spotlight-x", `${x}px`);
      card.style.setProperty("--spotlight-y", `${y}px`);
      card.style.setProperty(
        "--tilt-x",
        `${((x / bounds.width) * 2 - 1) * 2}deg`,
      );
      card.style.setProperty(
        "--tilt-y",
        `${(1 - (y / bounds.height) * 2) * 2}deg`,
      );
    };

    const resetCard = (event) => {
      event.currentTarget.style.removeProperty("--spotlight-x");
      event.currentTarget.style.removeProperty("--spotlight-y");
      event.currentTarget.style.removeProperty("--tilt-x");
      event.currentTarget.style.removeProperty("--tilt-y");
    };

    cards.forEach((card) => {
      card.addEventListener("pointermove", handleCardMove, { passive: true });
      card.addEventListener("pointerleave", resetCard);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointermove", handleCardMove);
        card.removeEventListener("pointerleave", resetCard);
      });
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    const targetId = window.location.hash.slice(1);
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView();
    });
  }, []);

  return (
    <>
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-orb ambient-orb--red" />
        <span className="ambient-orb ambient-orb--ember" />
      </div>
      <div className="fire-glow" aria-hidden="true" />
      <AtmosphereEffect reduceMotion={reduceMotion} />
      <div className="butterfly-layer">
        <Butterfly className="butterfly--one" flightClassName="butterfly-flight--one" />
        <Butterfly className="butterfly--two" flightClassName="butterfly-flight--two" />
        <Butterfly className="butterfly--three" flightClassName="butterfly-flight--three" />
      </div>
      <div className="scanline-overlay" aria-hidden="true" />
      <div className="cursor-aura" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />
      <main className="page-container">
        <AnimatedSection reduceMotion={reduceMotion}>
          <Hero />
        </AnimatedSection>
        <AnimatedSection reduceMotion={reduceMotion}>
          <About />
        </AnimatedSection>
        <AnimatedSection reduceMotion={reduceMotion}>
          <Experience />
        </AnimatedSection>
        <AnimatedSection reduceMotion={reduceMotion}>
          <Skills />
        </AnimatedSection>
        <AnimatedSection reduceMotion={reduceMotion}>
          <Projects />
        </AnimatedSection>
        <AnimatedSection reduceMotion={reduceMotion}>
          <Contact />
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
}

export default App;
