import { useEffect, useRef, useState } from "react";
import { profile } from "../data/portfolio";
import "./Hero.css";

const roles = profile.roles;

export default function Hero() {
  const canvasRef = useRef(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;
    if (!isDeleting && typed.length < current.length) {
      timeout = setTimeout(() => setTyped(current.slice(0, typed.length + 1)), 80);
    } else if (!isDeleting && typed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typed.length > 0) {
      timeout = setTimeout(() => setTyped(current.slice(0, typed.length - 1)), 40);
    } else if (isDeleting && typed.length === 0) {
      setIsDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [typed, isDeleting, roleIdx]);

  // Three.js scene
  useEffect(() => {
    let renderer, scene, camera, mesh, particles, animId;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const THREE = window.THREE;
    if (!THREE) return;

    // Setup
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 4;

    // Main icosahedron wireframe
    const geo = new THREE.IcosahedronGeometry(1.4, 1);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Inner solid with glow
    const innerGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x7b2fff,
      wireframe: false,
      transparent: true,
      opacity: 0.04,
    });
    scene.add(new THREE.Mesh(innerGeo, innerMat));

    // Particle system
    const pCount = 250;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 8;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f5ff,
      size: 0.025,
      transparent: true,
      opacity: 0.5,
    });
    particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Mouse parallax
    let mouse = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Resize
    const resize = () => {
      const w = canvas.parentElement?.clientWidth || 400;
      const h = canvas.parentElement?.clientHeight || 400;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      t += 0.005;
      mesh.rotation.x = t * 0.4 + mouse.y * 0.15;
      mesh.rotation.y = t * 0.6 + mouse.x * 0.15;
      particles.rotation.y = t * 0.05;
      particles.rotation.x = t * 0.03;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
      renderer.dispose();
    };
  }, []);

  return (
    <section className="hero" id="about">
      <div className="container hero-grid">
        {/* Left: Text */}
        <div className="hero-text">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            <span>Available for hire</span>
          </div>

          <h1 className="hero-name">
            <span>Imran</span>
            <br />
            <span className="gradient-text">Pasha</span>
          </h1>

          <div className="hero-role">
            <span className="role-prefix">{"// "}</span>
            <span className="role-typed">{typed}</span>
            <span className="cursor-blink">|</span>
          </div>

          <p className="hero-bio">{profile.brandStatement}</p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary" onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}>
              View My Work ↓
            </a>
            <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Live Portfolio ↗
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill" data-cursor>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.68 1.68 0 0 0-1.68 1.69c0 .93.75 1.68 1.68 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="social-pill" data-cursor>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email
            </a>
          </div>
        </div>

        {/* Right: Three.js */}
        <div className="hero-canvas-wrap">
          <canvas ref={canvasRef} className="hero-canvas" />
          <div className="canvas-glow" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
