import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useTransform,
  useInView,
  useMotionTemplate,
} from "framer-motion";
import type { ThemeConfig } from "@/types/portfolio";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
      }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] pointer-events-none"
    />
  );
}

export function AmbientAurora({
  enabled,
  intensity,
}: {
  enabled: boolean;
  intensity: ThemeConfig["animationIntensity"];
}) {
  if (!enabled) return null;
  const animate = intensity !== "minimal";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-dot-grid opacity-70" />
      <motion.div
        animate={
          animate
            ? {
                x: [0, 50, -30, 0],
                y: [0, -35, 45, 0],
                scale: [1, 1.12, 0.94, 1],
              }
            : undefined
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb), 0.22) 0%, transparent 70%)",
        }}
        className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full blur-3xl"
      />
      <motion.div
        animate={
          animate
            ? {
                x: [0, -60, 35, 0],
                y: [0, 50, -30, 0],
                scale: [1, 0.92, 1.14, 1],
              }
            : undefined
        }
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-secondary-rgb), 0.2) 0%, transparent 70%)",
        }}
        className="absolute top-1/3 -right-40 w-[640px] h-[640px] rounded-full blur-3xl"
      />
      <motion.div
        animate={
          animate
            ? {
                x: [0, 40, -40, 0],
                y: [0, -25, 25, 0],
              }
            : undefined
        }
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(var(--accent-primary-rgb), 0.12) 0%, transparent 68%)",
        }}
        className="absolute -bottom-48 left-1/3 w-[580px] h-[580px] rounded-full blur-3xl"
      />
    </div>
  );
}

export function CustomMagneticCursor({ enabled }: { enabled: boolean }) {
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [isPointerFine, setIsPointerFine] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    setIsPointerFine(fine);
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, textarea, select");
      setHoveringInteractive(Boolean(interactive));
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !isPointerFine || !visible) return null;

  return (
    <>
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: "var(--accent-primary)",
          backgroundColor: hoveringInteractive
            ? "rgba(var(--accent-primary-rgb), 0.14)"
            : "transparent",
        }}
        animate={{
          width: hoveringInteractive ? 46 : 30,
          height: hoveringInteractive ? 46 : 30,
          opacity: hoveringInteractive ? 0.95 : 0.55,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] pointer-events-none z-[999] mix-blend-screen hidden lg:block"
      />
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: "var(--accent-primary)",
        }}
        animate={{
          scale: hoveringInteractive ? 0.5 : 1,
        }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[999] hidden lg:block"
      />
    </>
  );
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  intensity = "full",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "scale";
  intensity?: ThemeConfig["animationIntensity"];
  className?: string;
}) {
  if (intensity === "minimal") {
    return <div className={className}>{children}</div>;
  }

  const dist = intensity === "full" ? 28 : 14;
  const initialMap = {
    up: { opacity: 0, y: dist },
    down: { opacity: 0, y: -dist },
    left: { opacity: 0, x: dist },
    right: { opacity: 0, x: -dist },
    scale: { opacity: 0, scale: 0.94 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: intensity === "full" ? 0.58 : 0.35,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({
  children,
  className = "",
  intensity = "full",
  accentHex,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: ThemeConfig["animationIntensity"];
  accentHex?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [0, 1], intensity === "full" ? [5, -5] : [0, 0]),
    { stiffness: 260, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [0, 1], intensity === "full" ? [-5, 5] : [0, 0]),
    { stiffness: 260, damping: 24 }
  );

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${spotX}px ${spotY}px, ${
    accentHex ? `${accentHex}24` : "rgba(var(--accent-primary-rgb), 0.16)"
  }, transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || intensity === "minimal") return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        intensity === "full"
          ? { rotateX, rotateY, transformPerspective: 1000 }
          : undefined
      }
      className={`group relative overflow-hidden theme-card ${className}`}
    >
      {intensity !== "minimal" && (
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

export function MagneticButton({
  children,
  className = "",
  disabled = false,
  onClick,
  href,
  target,
  rel,
  download,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.16);
    y.set(dy * 0.16);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          onClick={onClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function RotatingTypewriter({ roles }: { roles: string[] }) {
  const safeRoles = roles.length ? roles : ["Full-Stack Software Engineer"];
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = safeRoles[roleIdx % safeRoles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 52);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 28);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % safeRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx, safeRoles]);

  return (
    <span className="inline-flex items-center">
      <span>{text}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity }}
        style={{ backgroundColor: "var(--accent-primary)" }}
        className="inline-block w-[3px] h-[1.05em] ml-1 rounded-full"
      />
    </span>
  );
}
