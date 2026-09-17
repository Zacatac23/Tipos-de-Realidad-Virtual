import React, { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Stage, Center } from "@react-three/drei";
import "./TiposRealidadVirtual.css";

const CARDS = [
  {
    key: "vr",
    acronym: "VR",
    title: "Realidad virtual",
    def: "Sumerge al usuario en un entorno 100% digital, aislándolo por completo del mundo real. Se necesita un casco o visor dedicado.",
    icon: "vr",
    examples: [
      {
        name: "Meta Quest 3S",
        desc: "Casco de VR autónomo para juegos y simulaciones inmersivas.",
      },
      {
        name: "PlayStation VR2",
        desc: "Visor conectado a consola para videojuegos envolventes.",
      },
    ],
  },
  {
    key: "ar",
    acronym: "AR",
    title: "Realidad aumentada",
    def: "Superpone información o gráficos digitales sobre el mundo real, sin aislar al usuario. Funciona en dispositivos comunes como el celular.",
    icon: "ar",
    examples: [
      {
        name: "Filtros de Instagram",
        desc: "Efectos y máscaras en tiempo real sobre la cámara del celular.",
      },
      {
        name: "IKEA Place",
        desc: "App que muestra muebles virtuales a escala en tu sala real.",
      },
    ],
  },
  {
    key: "mr",
    acronym: "MR",
    title: "Realidad mixta",
    def: "Combina lo real y lo virtual: los objetos digitales reconocen el entorno físico y reaccionan a él, como apoyarse sobre una mesa real.",
    icon: "mr",
    examples: [
      {
        name: "Apple Vision Pro",
        desc: "Pantallas virtuales que se anclan e interactúan con el espacio real.",
      },
      {
        name: "Microsoft HoloLens",
        desc: "Hologramas interactivos usados en medicina, diseño e industria.",
      },
    ],
  },
];

function CardIcon({ type }) {
  if (type === "vr") {
    return (
      <div className="icon">
        <span className="ring r1" />
        <span className="ring r2" />
        <span className="ring r3" />
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="11" rx="4" />
          <circle cx="8" cy="12.5" r="1.6" />
          <circle cx="16" cy="12.5" r="1.6" />
        </svg>
      </div>
    );
  }
  if (type === "ar") {
    return (
      <div className="icon">
        <span className="scan" />
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M3 15l5-4 4 3 5-5 4 3" />
        </svg>
      </div>
    );
  }
  return (
    <div className="icon icon-mr">
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l4-9 4 5 3-7 5 11z" />
        <circle cx="8" cy="8" r="2.2" />
      </svg>
    </div>
  );
}

function Model3D({ scrollY }) {
  // Carga el modelo 3D del Samsung Gear VR guardado en la carpeta public
  const { scene } = useGLTF("/samsung_gear_vr.glb");
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();

      // Rotación sobre su propio eje (Y) basado en el scroll vertical de la ventana
      groupRef.current.rotation.y = -0.45 + scrollY.current * 0.0035;

      // Oscilación e inclinación sutil para dar la sensación de gravedad cero flotando en el fondo
      groupRef.current.rotation.x = 0.22 + Math.sin(time * 0.5) * 0.06;
      groupRef.current.rotation.z = Math.sin(time * 0.3) * 0.03 + (scrollY.current * 0.0002);
      groupRef.current.position.y = Math.sin(time * 1.0) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

function ScrollHeadset() {
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-headset-container" aria-hidden="true">
      <Suspense fallback={null}>
        <Canvas gl={{ alpha: true, antialias: true }}>
          {/* Luces personalizadas de colores para ambientar la silueta 3D del casco */}
          <ambientLight intensity={1.2} />
          <directionalLight position={[5, 5, 5]} intensity={2.0} />
          <directionalLight position={[-5, 5, -5]} intensity={1.0} />
          <pointLight position={[2, 3, 2]} intensity={1.5} color="#45d6c0" />
          <pointLight position={[-2, -3, 2]} intensity={1.5} color="#8c7ff0" />

          {/* Centrado y redimensionado automático por Drei Stage sin texturas de entorno extra */}
          <Stage intensity={1.0} environment={null} adjustCamera={true}>
            <Model3D scrollY={scrollY} />
          </Stage>
        </Canvas>
      </Suspense>
    </div>
  );
}

export default function TiposRealidadVirtual() {
  return (
    <div className="xr-page">
      {/* Modelo 3D del Samsung Gear VR en capa z-index: 1 */}
      <ScrollHeadset />

      {/* Contenido textual en capa z-index: 2 */}
      <div className="wrap">
        <header>
          <span className="eyebrow">Realidad extendida · XR</span>
          <h1>
            Tipos de <span>realidad virtual</span>
          </h1>
          <p className="subtitle">
            Del mundo físico al mundo digital: así se ubican la realidad virtual, la
            aumentada y la mixta en el espectro de la realidad extendida.
          </p>

          <div className="hero-visual">
            <svg viewBox="0 0 192 190" fill="none">
              <path
                className="hero-wave w1"
                d="M96 78 m-26,0 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0"
                stroke="#8c7ff0"
                strokeWidth="1.5"
              />
              <path
                className="hero-wave w2"
                d="M96 78 m-26,0 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0"
                stroke="#45d6c0"
                strokeWidth="1.5"
              />
              <path
                className="hero-wave w3"
                d="M96 78 m-26,0 a26,26 0 1,0 52,0 a26,26 0 1,0 -52,0"
                stroke="#f2895f"
                strokeWidth="1.5"
              />
              <circle cx="96" cy="52" r="24" fill="#161c2c" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
              <path
                d="M58 190 C58 148 74 130 96 130 C118 130 134 148 134 190"
                fill="#161c2c"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1.5"
              />
              <rect x="72" y="66" width="48" height="22" rx="8" fill="#1c2338" stroke="#8c7ff0" strokeWidth="1.6" />
              <rect x="79" y="72" width="14" height="10" rx="3" fill="#8c7ff0" opacity="0.5" />
              <rect x="99" y="72" width="14" height="10" rx="3" fill="#8c7ff0" opacity="0.5" />
              <path d="M72 74 C64 74 64 84 72 84" stroke="#8c7ff0" strokeWidth="1.6" fill="none" />
              <path d="M120 74 C128 74 128 84 120 84" stroke="#8c7ff0" strokeWidth="1.6" fill="none" />
            </svg>
          </div>
        </header>

        <section className="continuum">
          <p className="continuum-title">
            Basado en el <strong>continuo realidad-virtualidad</strong> de Milgram y Kishino (1994)
          </p>
          <div className="track-row">
            <span className="end-label left">Mundo real</span>
            <span className="end-label right">Mundo virtual</span>
            <div className="marker ar" />
            <div className="marker mr" />
            <div className="marker vr" />
            <span className="marker-label ar">AR</span>
            <span className="marker-label mr">MR</span>
            <span className="marker-label vr">VR</span>
          </div>
        </section>

        <section className="cards">
          {CARDS.map((card) => (
            <article className={`card ${card.key}`} key={card.key}>
              <div className="card-head">
                <CardIcon type={card.icon} />
                <div className="card-titles">
                  <div className="acronym">{card.acronym}</div>
                  <h2>{card.title}</h2>
                </div>
              </div>
              <p className="card-def">{card.def}</p>
              <div className="examples">
                {card.examples.map((ex) => (
                  <div className="example" key={ex.name}>
                    <div className="example-name">{ex.name}</div>
                    <div className="example-desc">{ex.desc}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        <footer>
          <p>Infografía educativa · Tipos de realidad extendida (VR · AR · MR)</p>
          <p className="sources">
            Fuentes de información: Milgram &amp; Kishino (1994) "A Taxonomy of Mixed
            Reality Visual Displays" · Especificaciones de hardware de Meta, Sony,
            Apple y Microsoft.
          </p>
        </footer>
      </div>
    </div>
  );
}

useGLTF.preload("/samsung_gear_vr.glb");