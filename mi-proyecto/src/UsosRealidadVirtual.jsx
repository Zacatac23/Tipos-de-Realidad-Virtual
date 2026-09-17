import React, { useState } from "react";
import "./UsosRealidadVirtual.css";

const CATEGORIES = [
  { id: "todos", label: "Todas" },
  { id: "educacion", label: "Educación" },
  { id: "salud", label: "Medicina y Salud" },
  { id: "entretenimiento", label: "Entretenimiento" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "simulacion", label: "Simulación" },
  { id: "industria", label: "Industria" },
];

const APPLICATIONS = [
  {
    key: "educacion",
    category: "educacion",
    accent: "vr",
    title: "Educación y Aulas Virtuales",
    desc: "Transforma la enseñanza abstracta en experiencia directa. Estudiantes de todo el mundo pueden explorar civilizaciones del pasado, viajar al interior de una célula o manipular compuestos moleculares sin riesgos.",
    example: {
      lead: "Labster & VictoryXR",
      text: "Laboratorios virtuales donde alumnos de bachillerato y universidad realizan experimentos de química avanzada y disección anatómica sin necesidad de reactivos peligrosos ni costosos insumos físicos.",
    },
    impact: "+400% de retención y mayor empatía frente al aprendizaje tradicional en aula.",
    specs: ["Meta Quest for Education", "Controladores 6DoF", "Aulas multiusuario", "Seguimiento de manos"],
    deepDive: "Permite a instituciones educativas democratizar el acceso a laboratorios de millones de dólares, reduciendo la brecha técnica en escuelas con presupuestos limitados.",
  },
  {
    key: "salud",
    category: "salud",
    accent: "ar",
    title: "Medicina, Cirugía y Terapia",
    desc: "Entrenamiento quirúrgico inmersivo y rehabilitación neuromuscular. Los cirujanos pueden ensayar procedimientos complejos sobre réplicas tridimensionales exactas de pacientes reales antes de intervenir.",
    example: {
      lead: "Osso VR & Precision OS",
      text: "Plataforma de entrenamiento ortopédico utilizada por hospitales universitarios para practicar inserción de implantes y osteotomías complejas con retroalimentación háptica táctil.",
    },
    impact: "Hasta 60% de reducción en errores procedimentales durante las primeras intervenciones reales.",
    specs: ["Gemelos digitales de anatomía", "Guantes con respuesta háptica", "Resolución 4K por ojo"],
    deepDive: "Además de la cirugía, se emplea en Terapia de Exposición (VRET) para tratar fobias, estrés postraumático (PTSD) y desensibilización al dolor crónico.",
  },
  {
    key: "entretenimiento",
    category: "entretenimiento",
    accent: "mr",
    title: "Videojuegos y Narrativa Inmersiva",
    desc: "Supera el marco de la pantalla plana transportando al espectador al epicentro de la acción. El usuario deja de controlar un personaje para convertirse físicamente en el protagonista dentro del mundo simulado.",
    example: {
      lead: "Half-Life: Alyx & PlayStation VR2",
      text: "Videojuego insignia con física realista en cada objeto, recarga manual de armas con gestos reales y renderizado foveado que rastrea con precisión la mirada del jugador.",
    },
    impact: "Interacción física 1:1 y sonido binaural 3D con sensación de presencia fisiológica completa.",
    specs: ["Pantallas OLED 120Hz", "Audio espacial 360°", "Seguimiento ocular", "Gatillos adaptativos"],
    deepDive: "El sector del entretenimiento también incluye transmisiones de conciertos en vivo en 360°, teatro virtual interactivo y experiencias cinemáticas inmersivas premiadas internacionalmente.",
  },
  {
    key: "arquitectura",
    category: "arquitectura",
    accent: "vr",
    title: "Arquitectura, Urbanismo y Diseño 3D",
    desc: "Permite a arquitectos, clientes e ingenieros recorrer edificios, hospitales y espacios públicos a escala humana 1:1 mucho antes de colocar los primeros cimientos.",
    example: {
      lead: "Enscape VR & Autodesk Revit",
      text: "Software que convierte modelos BIM en mundos virtuales transitables al instante, permitiendo evaluar la entrada de luz solar según la hora del día y la ergonomía de accesibilidad.",
    },
    impact: "-30% en sobrecostos de construcción gracias a la detección temprana de errores espaciales.",
    specs: ["Integración BIM en tiempo real", "Simulación lumínica física", "Recorridos colaborativos"],
    deepDive: "Facilita la toma de decisiones con clientes no especializados, quienes pueden percibir techos, distancias y acabados de forma intuitiva sin necesidad de interpretar planos técnicos en 2D.",
  },
  {
    key: "simulacion",
    category: "simulacion",
    accent: "mr",
    title: "Entrenamiento de Alto Riesgo y Defensa",
    desc: "Capacitación intensiva para pilotos, operadores de maquinaria pesada, bomberos y personal militar. Permite someterse a emergencias críticas y situaciones de estrés extremo sin poner en riesgo vidas humanas.",
    example: {
      lead: "Simuladores de vuelo CAE y Boeing",
      text: "Simulación de fallos de motor en pleno vuelo, condiciones de aterrizaje con tormentas severas y pérdida de instrumentación que serían imposibles o suicidas de recrear en aviones reales.",
    },
    impact: "0% riesgo vital en maniobras extremas y ahorro de miles de toneladas de combustible fósil.",
    specs: ["Cabinas réplica a escala", "Actuadores de movimiento", "Simulación climática dinámica"],
    deepDive: "También se aplica en plantas nucleares, plataformas petrolíferas marítimas y rescate minero, donde la memoria muscular adquirida salva vidas en accidentes reales.",
  },
  {
    key: "industria",
    category: "industria",
    accent: "vr",
    title: "Industria 4.0 y Manufactura",
    desc: "Optimización de procesos de ensamblaje, prototipado rápido y mantenimiento predictivo. Las fábricas inteligentes utilizan gemelos digitales para diseñar líneas de producción eficientes.",
    example: {
      lead: "BMW Group & NVIDIA Omniverse",
      text: "Simulación y validación previa de líneas completas de ensamblaje robótico en fábricas automotrices, probando la ergonomía de los operarios antes de instalar la maquinaria física.",
    },
    impact: "-25% de tiempo en el ciclo de planificación e ingeniería de nuevas plantas de producción.",
    specs: ["Plataformas OpenUSD", "Tracking espacial submimétrico", "Colaboración remota global"],
    deepDive: "Permite que ingenieros en Alemania, Japón o México interactúen en el mismo entorno digital sobre el chasis de un vehículo sin incurrir en viajes intercontinentales.",
  },
  {
    key: "turismo",
    category: "entretenimiento",
    accent: "ar",
    title: "Turismo Virtual y Patrimonio Cultural",
    desc: "Preserva y democratiza el patrimonio de la humanidad. Permite a cualquier persona caminar por las tumbas del Antiguo Egipto, visitar museos lejanos o bucear en la Gran Barrera de Coral desde su hogar.",
    example: {
      lead: "Google Arts & Culture y Museo del Louvre",
      text: "Modelos fotogramétricos milimétricos que permiten inspeccionar de cerca obras de arte y yacimientos arqueológicos cerrados al público general por motivos de conservación.",
    },
    impact: "Acceso universal a la cultura global y preservación digital frente a desastres o deterioro.",
    specs: ["Fotogrametría de alta resolución", "Guías inmersivas narradas", "Visualización 360°"],
    deepDive: "Herramienta clave para la documentación patrimonial ante conflictos bélicos o cambio climático, creando un respaldo digital perenne de maravillas históricas.",
  },
];

function AppIcon({ type }) {
  if (type === "educacion") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 3 6 3 6 3s6 0 6-3v-5" />
      </svg>
    );
  }
  if (type === "salud") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M12 7v6M9 10h6" />
      </svg>
    );
  }
  if (type === "entretenimiento") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="4" />
        <path d="M6 12h4M8 10v4M15 13h.01M18 11h.01" />
      </svg>
    );
  }
  if (type === "arquitectura") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
        <circle cx="6" cy="6" r="1" />
      </svg>
    );
  }
  if (type === "simulacion") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (type === "industria") {
    return (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="m2 9 8-5 8 5-8 5-8-5Z" />
        <path d="M10 14v7" />
        <path d="m18 9 4 2.5V18l-8 5" />
        <path d="m2 9 4 2.5V18l8 5" />
      </svg>
    );
  }
  // turismo u otros
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export default function UsosRealidadVirtual() {
  const [selectedCat, setSelectedCat] = useState("todos");
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (key) => {
    setExpandedCards((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const filteredApps =
    selectedCat === "todos"
      ? APPLICATIONS
      : APPLICATIONS.filter((app) => app.category === selectedCat);

  return (
    <div className="usos-page">
      <div className="wrap">
        {/* Header / Hero */}
        <header className="usos-header">
          <span className="eyebrow">Ámbitos de impacto · XR</span>
          <h1>
            Usos y aplicaciones de la <span>Realidad Virtual</span>
          </h1>
          <p className="subtitle">
            Más allá del ocio digital: cómo la inmersión sensorial total está
            revolucionando la formación médica, el diseño espacial, el aprendizaje
            y la seguridad operativa en la industria contemporánea.
          </p>
        </header>

        {/* Sección conceptual: ¿Qué es la Realidad Virtual? */}
        <section className="intro-card">
          <div className="intro-header">
            <span className="intro-badge">Fundamento Tecnológico</span>
            <h2>¿Qué es la Realidad Virtual (RV)?</h2>
          </div>
          <p>
            La <strong>Realidad Virtual</strong> es una tecnología informática que genera
            un entorno sintético tridimensional en el cual el usuario se siente
            físicamente inmerso. Mediante visores con pantallas estereoscópicas y
            sensores de posición (<strong>6 Grados de Libertad o 6DoF</strong>), el sistema
            sustituye por completo el campo visual del mundo real por un mundo digital,
            respondiendo en tiempo real a los movimientos de cabeza y cuerpo del usuario.
          </p>
          <div className="intro-features">
            <div className="intro-feature-item">
              <div className="feature-title">
                <span /> Inmersión Sensorial
              </div>
              <p>Aislamiento visual y auditivo tridimensional que induce la sensación de presencia real.</p>
            </div>
            <div className="intro-feature-item">
              <div className="feature-title">
                <span /> Interacción Natural
              </div>
              <p>Rastreo de manos y controladores que permiten tocar, manipular y ensamblar objetos virtuales.</p>
            </div>
            <div className="intro-feature-item">
              <div className="feature-title">
                <span /> Entornos sin Riesgo
              </div>
              <p>Posibilidad de repetir errores críticos miles de veces con coste operativo y peligro nulo.</p>
            </div>
          </div>
        </section>

        {/* Filtros interactivos */}
        <div className="filters-wrap">
          <span className="filter-heading">Filtrar por sector</span>
          <div className="filters-list">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${selectedCat === cat.id ? "active" : ""}`}
                onClick={() => setSelectedCat(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cuadrícula de Aplicaciones */}
        <section className="apps-grid">
          {filteredApps.map((app) => {
            const isExpanded = !!expandedCards[app.key];
            return (
              <article className={`app-card ${app.accent}`} key={app.key}>
                <div className="app-card-top">
                  <div className="app-icon">
                    <AppIcon type={app.key} />
                  </div>
                  <div className="app-card-tags">
                    <span className="app-cat-badge">{app.category}</span>
                  </div>
                </div>

                <div className="app-card-titles">
                  <h2>{app.title}</h2>
                  <p className="app-card-desc">{app.desc}</p>
                </div>

                {/* Bloque de Caso Real */}
                <div className="app-example-box">
                  <div className="example-tag-row">
                    <span className="example-pill">Ejemplo real</span>
                    <span className="example-lead">{app.example.lead}</span>
                  </div>
                  <p className="example-text">{app.example.text}</p>
                </div>

                {/* Impacto comprobado */}
                <div className="impact-badge">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                  <span>{app.impact}</span>
                </div>

                {/* Botón de despliegue interactivo */}
                <button
                  className={`expand-btn ${isExpanded ? "is-open" : ""}`}
                  onClick={() => toggleCard(app.key)}
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? "Ocultar especificaciones" : "Ver detalles técnicos y hardware"}</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Información expandida */}
                {isExpanded && (
                  <div className="expanded-detail">
                    <h4>Impacto y aplicaciones avanzadas</h4>
                    <p>{app.deepDive}</p>
                    <h4>Hardware y tecnologías involucradas</h4>
                    <ul className="tech-spec-list">
                      {app.specs.map((spec) => (
                        <li key={spec} className="tech-spec-tag">
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Sección de Conclusión */}
        <section className="usos-conclusion">
          <span className="conclusion-label">Conclusión analítica</span>
          <h3>El papel transformador de la Realidad Virtual</h3>
          <p>
            La Realidad Virtual ha superado definitivamente la etapa de curiosidad tecnológica
            o entretenimiento exclusivo para consolidarse como una <strong>infraestructura estratégica</strong>
            de conocimiento, productividad y seguridad. Su valor diferenciador reside en la
            <strong> inmersión activa</strong>: no observamos información en una pantalla, sino que
            la experimentamos y habitamos físicamente.
          </p>
          <p>
            Al suprimir el riesgo físico, la distancia geográfica y las limitaciones de costes en
            materiales reales, la RV permite a profesionales de la medicina, la aviación, la ingeniería
            y las aulas académicas aprender de sus propios errores en un bucle continuo de práctica deliberada.
            A medida que el hardware avanza hacia formatos más ligeros, con óptica de mayor nitidez y
            retroalimentación táctil más precisa, su adopción multiplicará su impacto en toda la sociedad.
          </p>
        </section>

        {/* Footer */}
        <footer>
          <p>Infografía interactiva · Usos y aplicaciones de la Realidad Virtual</p>
          <p className="sources">
            Fuentes de referencia: PwC XR Healthcare &amp; Learning Studies · Stanford Virtual Human Interaction Lab (VHIL) ·
            Documentación técnica de software médico Osso VR · Casos de estudio en ingeniería de Boeing y BMW Group.
          </p>
        </footer>
      </div>
    </div>
  );
}
