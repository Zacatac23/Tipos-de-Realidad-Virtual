import React, { useState } from "react";
import "./NivelesInmersion.css";

const NIVELES_DATA = [
  {
    key: "baja",
    nivel: "Baja Inmersión",
    subtitulo: "No Inmersiva",
    colorClass: "baja",
    icono: "",
    descripcion:
      "El usuario interactúa con el entorno virtual a través de una pantalla convencional, sin ningún tipo de equipamiento especial ni aislamiento sensorial. El mundo físico permanece completamente visible y presente durante la experiencia.",
    caracteristicas: [
      "Pantalla convencional (monitor, TV, smartphone)",
      "Sin equipamiento especial requerido",
      "Mundo real siempre visible",
      "Interacción mediante teclado, ratón o pantalla táctil",
      "Bajo coste de acceso y alta disponibilidad",
    ],
    ventajas: [
      "Accesible para cualquier usuario",
      "Sin efectos secundarios (mareo, fatiga)",
      "Compatible con hardware convencional",
    ],
    limitaciones: [
      "Sensación de presencia mínima",
      "Sin retroalimentación espacial",
      "Sin tracking de movimiento corporal",
    ],
    ejemplos: [
      {
        nombre: "Simuladores de conducción en PC",
        descripcion:
          "Juegos como Microsoft Flight Simulator o Euro Truck Simulator 2 muestran entornos 3D realistas en pantallas convencionales. El usuario interactúa mediante teclado, ratón o volante físico, pero sin aislamiento del entorno real. Es la forma más accesible de experimentar mundos virtuales sin ningún equipamiento especial.",
        hardware: "PC / Consola · Monitor 2D · Teclado y Ratón / Mando",
        presencia: 20,
        tag: "Simulación",
        tagColor: "baja",
      },
      {
        nombre: "Recorridos virtuales en Google Arts & Culture",
        descripcion:
          "Plataformas web como Google Arts & Culture o museos digitales permiten explorar espacios 3D navegando con el ratón o pantalla táctil desde cualquier navegador web. Los museos, lugares históricos y galerías se recorren en primera persona desde una pantalla convencional sin ningún periférico adicional.",
        hardware: "Navegador Web · Smartphone o PC · Sin periféricos extra",
        presencia: 15,
        tag: "Educación",
        tagColor: "baja",
      },
    ],
  },
  {
    key: "semi",
    nivel: "Semi-Inmersiva",
    subtitulo: "Parcialmente Inmersiva",
    colorClass: "semi",
    icono: "",
    descripcion:
      "El usuario está parcialmente sumergido en el entorno virtual mediante pantallas de mayor tamaño, proyecciones o periféricos avanzados. El mundo real puede seguir siendo visible periféricamente, pero la experiencia visual y de interacción es significativamente más envolvente.",
    caracteristicas: [
      "Pantallas grandes, proyectores o sistemas multi-pantalla",
      "Periféricos avanzados (volante de fuerza, cabina simulada)",
      "Tracking parcial de movimiento corporal",
      "Audio envolvente espacial",
      "Sin aislamiento completo del mundo real",
    ],
    ventajas: [
      "Mayor sensación de presencia que la baja inmersión",
      "Permite interacción física real con dispositivos",
      "Menor coste que sistemas de alta inmersión",
    ],
    limitaciones: [
      "Presencia sensorial incompleta",
      "El usuario sigue consciente del entorno real",
      "Espacio físico requerido puede ser amplio",
    ],
    ejemplos: [
      {
        nombre: "Cabinas de simulación de vuelo (Flight Sim Cockpit)",
        descripcion:
          "Los simuladores de vuelo profesionales como los de Lockheed Martin o CAE utilizan cabinas físicas reales rodeadas de pantallas curvas de alta resolución o proyección esférica que reproducen el campo visual del piloto. Los mandos replican exactamente los de una aeronave real. El piloto puede ver el interior de la cabina real mientras el exterior proyectado crea inmersión visual periférica.",
        hardware:
          "Cabina física + Proyección panorámica 180° + Controles hápticos",
        presencia: 55,
        tag: "Aviación",
        tagColor: "semi",
      },
      {
        nombre: "Sala CAVE (Cave Automatic Virtual Environment)",
        descripcion:
          "Una sala CAVE proyecta imágenes estereoscópicas en las paredes, suelo y techo de una habitación cúbica. El usuario lleva gafas 3D pasivas y un rastreador de posición. Puede caminar físicamente dentro del espacio y ver sus propias manos reales. Es ampliamente usado en diseño arquitectónico, ingeniería y visualización científica donde se necesita colaboración grupal.",
        hardware:
          "Sala con proyección en 4–6 paredes + Gafas 3D + Tracker de posición",
        presencia: 65,
        tag: "Diseño & Ciencia",
        tagColor: "semi",
      },
    ],
  },
  {
    key: "alta",
    nivel: "Altamente Inmersiva",
    subtitulo: "Totalmente Inmersiva",
    colorClass: "alta",
    icono: "",
    descripcion:
      "El usuario queda completamente aislado del mundo físico mediante un casco o visor de RV que cubre todo el campo visual y, en sus versiones más avanzadas, integra háptica, audio espacial 360° y seguimiento de movimiento corporal completo. La sensación de presencia alcanza su máximo nivel tecnológico actual.",
    caracteristicas: [
      "Visor HMD (Head-Mounted Display) que cubre todo el campo visual",
      "Seguimiento de cabeza 6DoF (6 grados de libertad)",
      "Audio espacial binaural 360°",
      "Controladores con retroalimentación háptica",
      "Aislamiento completo del mundo real",
    ],
    ventajas: [
      "Máxima sensación de presencia y place illusion",
      "Seguimiento de movimiento completo",
      "Experiencias completamente interactivas",
    ],
    limitaciones: [
      "Mayor coste de hardware",
      "Riesgo de cinetosis (motion sickness)",
      "Requiere espacio físico despejado",
    ],
    ejemplos: [
      {
        nombre: "Meta Quest 3 / PlayStation VR2 — Juegos y experiencias inmersivas",
        descripcion:
          "Visores autónomos o conectados a consola/PC que aislan visualmente al usuario con pantallas duales de alta resolución (4K+ por ojo). Integran tracking de cabeza 6DoF, controladores hápticos con resistencia adaptativa y audio espacial. Juegos como Beat Saber, Half-Life: Alyx o Resident Evil Village VR generan una presencia sensorial que hace al usuario reaccionar instintivamente a estímulos virtuales como si fueran reales.",
        hardware:
          "HMD autónomo o tethered + Controladores 6DoF + Audio binaural integrado",
        presencia: 88,
        tag: "Gaming & Entretenimiento",
        tagColor: "alta",
      },
      {
        nombre: "Traje Háptico Completo + HMD (HaptX + Valve Index)",
        descripcion:
          "La combinación de un visor de alta gama como el Valve Index con un traje háptico como HaptX Gloves G1 y un chaleco como bHaptics TactSuit X40 representa el estado del arte de la inmersión actual. El usuario no solo ve y escucha el entorno virtual, sino que siente el peso de objetos, impactos y texturas en tiempo real. Se usa en entrenamiento médico, militar, industrial y en experiencias de entretenimiento premium.",
        hardware:
          "HMD 144Hz + Guantes hápticos de fuerza + Traje vibrotáctil de 40 puntos",
        presencia: 95,
        tag: "Entrenamiento Avanzado",
        tagColor: "alta",
      },
    ],
  },
];

function NivelIcon({ colorClass }) {
  if (colorClass === "baja") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }
  if (colorClass === "semi") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="3" />
        <circle cx="8.5" cy="12" r="1.5" />
        <circle cx="15.5" cy="12" r="1.5" />
        <path d="M2 10h2M20 10h2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="11" rx="4" />
      <circle cx="8" cy="12.5" r="1.6" />
      <circle cx="16" cy="12.5" r="1.6" />
      <path d="M2 10c-1 0-1 4 0 4M22 10c1 0 1 4 0 4" />
    </svg>
  );
}

function PresenceBar({ value, colorClass }) {
  return (
    <div className="presence-bar-wrap">
      <div className="presence-bar-labels">
        <span className="presence-bar-label">Nivel de presencia</span>
        <span className={`presence-bar-pct nivel-${colorClass}`}>{value}%</span>
      </div>
      <div className="presence-bar-track">
        <div
          className={`presence-bar-fill nivel-fill-${colorClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function NivelesInmersion() {
  const [activeNivel, setActiveNivel] = useState(null);

  return (
    <div className="niveles-page">
      <div className="wrap">
        {/* Header */}
        <header className="niveles-header">
          <span className="eyebrow">Sistemas de Realidad Virtual · Clasificación</span>
          <h1>
            Niveles de inmersión de <span>Sistemas de Realidad Virtual</span>
          </h1>
          <p className="subtitle">
            Clasificación de los sistemas de realidad virtual según su grado de aislamiento
            sensorial, equipamiento requerido y la sensación de presencia que generan en el
            usuario. Desde experiencias en pantalla convencional hasta entornos totalmente inmersivos.
          </p>
        </header>

        {/* Tarjeta introductoria — Espectro de Inmersión */}
        <section className="niveles-intro-card">
          <div className="niveles-intro-top">
            <span className="niveles-badge-pill">Fundamento Conceptual</span>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Basado en el modelo de Burdea & Coiffet (1994) · Sherman & Craig (2003)
            </span>
          </div>
          <h2>¿Qué determina el nivel de inmersión?</h2>
          <p>
            El nivel de inmersión de un sistema de RV se determina por el <strong>grado de exclusión
            del mundo real</strong> y la <strong>fidelidad de los estímulos sensoriales</strong> que el sistema
            puede generar. A mayor cobertura sensorial y menor percepción del entorno físico, mayor
            es la ilusión de presencia en el mundo virtual.
          </p>

          <div className="niveles-spectrum">
            <div className="spectrum-track">
              <div className="spectrum-fill" />
              <div className="spectrum-markers">
                <div className="spectrum-marker baja">
                  <div className="marker-dot" />
                  <span>Baja</span>
                </div>
                <div className="spectrum-marker semi">
                  <div className="marker-dot" />
                  <span>Semi</span>
                </div>
                <div className="spectrum-marker alta">
                  <div className="marker-dot" />
                  <span>Alta</span>
                </div>
              </div>
            </div>
            <div className="spectrum-labels">
              <span>Pantalla convencional</span>
              <span>Presencia total (HMD)</span>
            </div>
          </div>
        </section>

        {/* Dashboard comparativo de los 3 niveles */}
        <section className="niveles-dashboard">
          <div className="dashboard-title-row">
            <h3>Comparativa de los tres niveles de inmersión</h3>
            <span className="dashboard-meta">Haz clic para explorar cada nivel</span>
          </div>

          <div className="niveles-bars-grid">
            {NIVELES_DATA.map((nivel) => (
              <div
                key={nivel.key}
                className={`nivel-bar-card ${activeNivel === nivel.key ? "active" : ""} nivel-card-${nivel.colorClass}`}
                onClick={() => setActiveNivel(activeNivel === nivel.key ? null : nivel.key)}
              >
                <div className="nivel-bar-icon">
                  <NivelIcon colorClass={nivel.colorClass} />
                </div>
                <span className="nivel-bar-name">{nivel.nivel}</span>
                <span className="nivel-bar-sub">{nivel.subtitulo}</span>
                <div className="nivel-bar-track">
                  <div
                    className={`nivel-bar-fill nivel-fill-${nivel.colorClass}`}
                    style={{
                      width: nivel.key === "baja" ? "25%" : nivel.key === "semi" ? "60%" : "95%",
                    }}
                  />
                </div>
                <div className="nivel-bar-examples-count">
                  {nivel.ejemplos.length} ejemplos
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tarjetas principales de cada nivel */}
        <section className="niveles-list">
          {NIVELES_DATA.map((nivel) => (
            <article key={nivel.key} className={`nivel-card nivel-card-${nivel.colorClass}`}>
              {/* Cabecera del nivel */}
              <div className="nivel-card-header">
                <div className="nivel-identity">
                  <div className={`nivel-icon-bubble nivel-bubble-${nivel.colorClass}`}>
                    <NivelIcon colorClass={nivel.colorClass} />
                  </div>
                  <div className="nivel-titles">
                    <div className={`nivel-tag nivel-tag-${nivel.colorClass}`}>{nivel.subtitulo}</div>
                    <h2>{nivel.nivel}</h2>
                  </div>
                </div>
                <span className="nivel-icono-emoji" aria-hidden="true" style={{ display: "none" }}>{nivel.icono}</span>
              </div>

              {/* Descripción general */}
              <div className="nivel-description-box">
                <div className={`nivel-desc-label nivel-label-${nivel.colorClass}`}>
                  <span className="label-dot" />
                  Descripción del sistema
                </div>
                <p>{nivel.descripcion}</p>
              </div>

              {/* Características + Ventajas/Limitaciones en grid */}
              <div className="nivel-details-grid">
                <div className="detail-box">
                  <span className="detail-box-title">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                      <polyline points="9 11 12 14 22 4" />
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                    </svg>
                    Características principales
                  </span>
                  <ul className="nivel-features-list">
                    {nivel.caracteristicas.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="detail-box-vert">
                  <div className="detail-box">
                    <span className="detail-box-title">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                        <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      Ventajas
                    </span>
                    {nivel.ventajas.map((v, i) => (
                      <p key={i} className="ventaja-item">✓ {v}</p>
                    ))}
                  </div>
                  <div className="detail-box">
                    <span className="detail-box-title">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      Limitaciones
                    </span>
                    {nivel.limitaciones.map((l, i) => (
                      <p key={i} className="limitacion-item">⚠ {l}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ejemplos de cada nivel */}
              <div className="nivel-ejemplos-section">
                <div className={`nivel-ejemplos-header nivel-label-${nivel.colorClass}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                  2 Ejemplos de {nivel.nivel}
                </div>

                <div className="nivel-ejemplos-grid">
                  {nivel.ejemplos.map((ejemplo, idx) => (
                    <div key={idx} className={`ejemplo-card ejemplo-card-${nivel.colorClass}`}>
                      <div className="ejemplo-card-top">
                        <div className="ejemplo-numero">{String(idx + 1).padStart(2, "0")}</div>
                        <span className={`ejemplo-tag ejemplo-tag-${ejemplo.tagColor}`}>{ejemplo.tag}</span>
                      </div>
                      <h3 className="ejemplo-nombre">{ejemplo.nombre}</h3>
                      <p className="ejemplo-descripcion">{ejemplo.descripcion}</p>
                      <div className="ejemplo-hardware">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" width="12" height="12">
                          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                          <line x1="6" y1="6" x2="6.01" y2="6" />
                          <line x1="6" y1="18" x2="6.01" y2="18" />
                        </svg>
                        <span>{ejemplo.hardware}</span>
                      </div>
                      <PresenceBar value={ejemplo.presencia} colorClass={nivel.colorClass} />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Tabla comparativa */}
        <section className="niveles-matrix-section">
          <div className="matrix-header">
            <h3>Tabla Comparativa de los Tres Niveles de Inmersión</h3>
            <p>Resumen de diferencias clave entre los sistemas de baja, semi y alta inmersión</p>
          </div>

          <div className="matrix-table-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Nivel</th>
                  <th>Equipamiento</th>
                  <th>Aislamiento</th>
                  <th>Tracking</th>
                  <th>Presencia</th>
                  <th>Coste</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="nivel-td-name baja">Baja</span></td>
                  <td>Monitor / Smartphone</td>
                  <td>Ninguno</td>
                  <td>Ratón / Táctil</td>
                  <td><span className="badge-tag-mature experimental">~15–25%</span></td>
                  <td>Muy bajo</td>
                </tr>
                <tr>
                  <td><span className="nivel-td-name semi">Semi</span></td>
                  <td>Cabina / Sala CAVE / Proyectores</td>
                  <td>Parcial (visual)</td>
                  <td>Tracker de posición</td>
                  <td><span className="badge-tag-mature media">~50–70%</span></td>
                  <td>Medio-Alto</td>
                </tr>
                <tr>
                  <td><span className="nivel-td-name alta">Alta</span></td>
                  <td>HMD + Controladores + Háptica</td>
                  <td>Total (visual + audio)</td>
                  <td>6DoF completo</td>
                  <td><span className="badge-tag-mature alta">~85–95%</span></td>
                  <td>Alto</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Bloque final: El futuro de la inmersión */}
        <section className="future-niveles-card">
          <span className="future-badge">Perspectiva Futura</span>
          <h3>Hacia la Inmersión Total: más allá del nivel alto</h3>
          <p>
            Los tres niveles actuales están limitados por los periféricos físicos que estimulan los sentidos de forma indirecta.
            La siguiente frontera son las <strong>Interfaces Cerebro-Computadora (BCI)</strong>, que aspiran a enviar señales
            directamente a las áreas sensoriales del córtex, eliminando la necesidad de cualquier pantalla, auricular o traje háptico.
          </p>
          <p>
            Proyectos como <strong>Neuralink</strong>, <strong>OpenBCI Galea</strong> y el concepto de <em>Full Dive VR</em>
            explorado en la ficción (como en <em>Sword Art Online</em>) representan un hipotético <strong>nivel 4 de inmersión</strong>
            donde la experiencia virtual sería indistinguible de la realidad física para todos los sentidos simultáneamente.
          </p>
        </section>

        {/* Footer */}
        <footer>
          Infografía Educativa · Niveles de Inmersión de Sistemas de Realidad Virtual · Clasificación según Burdea & Coiffet
        </footer>
      </div>
    </div>
  );
}

