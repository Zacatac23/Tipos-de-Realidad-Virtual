import React, { useState } from "react";
import "./InmersionSentidos.css";

const SENSES_DATA = [
  {
    key: "vista",
    name: "Vista (Visión)",
    organ: "Ojos · Retina y Fotorreceptores",
    colorClass: "vista",
    maturity: "Alta (95%)",
    maturityLevel: 95,
    status: "Estándar Consolidado",
    summary:
      "Es el sentido predominante en la realidad virtual actual. La inmersión visual engaña al córtex occipital generando una reconstrucción tridimensional completa del espacio circundante.",
    mechanism:
      "La inmersión se logra proyectando dos imágenes simultáneas ligeramente desplazadas (renderizado estereoscópico binocular) calculadas para emular la distancia interpupilar (IPD) del usuario. Mediante lentes de óptica avanzada (como lentes Pancake) y pantallas duales de alta densidad de píxeles, se recrea la disparidad retiniana. Se combinan altas tasas de refresco (90 a 120 Hz) con una latencia de movimiento a fotón (Motion-to-Photon) menor a 20 ms para evitar el mareo cinético. Las últimas generaciones incorporan seguimiento ocular (Eye Tracking) y renderizado foveado, concentrando la máxima resolución gráfica exclusivamente donde la fóvea enfoca la mirada, tal como lo hace el ojo biológico.",
    hardware: [
      { name: "Apple Vision Pro", desc: "Pantallas Micro-OLED duales con 23 millones de píxeles y seguimiento ocular infrarrojo." },
      { name: "Meta Quest 3", desc: "Lentes Pancake de perfil delgado y resolución 4K+ Infinite Display." },
      { name: "Varjo XR-4", desc: "Monitores biónicos con resolución de retina humana (>50 PPD) y enfoque dinámico." },
    ],
    specs: [
      "FOV 110° a 120° (Campo de visión)",
      "Tasa de refresco 90 - 120 Hz",
      "Latencia < 15 ms Motion-to-Photon",
      "Renderizado foveado activo",
      "Densidad > 25 PPD (Píxeles por grado)",
    ],
    challenges:
      "Conflicto de Vergencia-Acomodación (VAC): los ojos convergen en objetos a distintas profundidades virtuales, pero el cristalino debe enfocar siempre a la distancia focal fija de las lentes. Además, emular los 200° de visión periférica humana sin distorsión óptica sigue siendo un reto de ingeniería.",
    simulation: {
      modes: [
        { id: "basico", label: "Pantalla Convencional" },
        { id: "vr", label: "Estereoscopía Foveada 3D" },
      ],
      descriptions: {
        basico:
          "Visión plana 2D a distancia fija: El cerebro percibe claramente los bordes de la pantalla, sin profundidad estereoscópica real ni paralaje binocular.",
        vr:
          "Inmersión estereoscópica 3D: Dos vistas independientes a 120Hz con renderizado foveado. El cerebro percibe volumen, escala 1:1 y acomodación óptica dinámica.",
      },
    },
  },
  {
    key: "oido",
    name: "Oído (Audición)",
    organ: "Oídos · Cóclea y Células Ciliadas",
    colorClass: "oido",
    maturity: "Muy Alta (90%)",
    maturityLevel: 90,
    status: "Estándar Consolidado",
    summary:
      "El audio es el 50% de la inmersión: sitúa al usuario espacialmente, delata la velocidad de los objetos y genera una sensación visceral de escala arquitectónica.",
    mechanism:
      "Se fundamenta en el Audio Espacial 360° y la acústica binaural basada en HRTF (Head-Related Transfer Functions / Funciones de Transferencia Relativas a la Cabeza). El motor sonoro calcula matemáticamente cómo las ondas sonoras rebotan en los hombros, el cráneo y los pliegues de la oreja (pinna) antes de alcanzar el tímpano, modificando el retardo interaural (ITD) y la diferencia de intensidad interaural (ILD) según la posición tridimensional de la fuente sonora. Además, algoritmos de trazado de rayos acústicos (ray-traced audio) simulan la oclusión, reflexión en muros y reverberación del material (madera, concreto, metal) en sincronía con el tracking cefálico 6DoF.",
    hardware: [
      { name: "Valve Index (Off-Ear BMR)", desc: "Altavoces de campo cercano ultraplanos que no tocan la oreja, preservando la resonancia acústica natural." },
      { name: "Meta Spatial Audio SDK", desc: "Simulación de oclusión geométrica y propagación acústica en tiempo real con modelado HRTF." },
      { name: "Steam Audio & Dolby Atmos VR", desc: "Motores de acústica física basados en física de ondas para Unity y Unreal Engine." },
    ],
    specs: [
      "Audio binaural 360° esférico",
      "Modelado HRTF paramétrico",
      "Latencia de audio < 10 ms",
      "Trazado de rayos acústicos dinámico",
      "Respuesta en frecuencia 20Hz - 20kHz",
    ],
    challenges:
      "Universalización de la HRTF: la forma del pabellón auricular y el cráneo es única en cada persona (como una huella dactilar). Los perfiles HRTF genéricos pueden provocar errores en la localización de fuentes de sonido arriba o abajo del usuario.",
    simulation: {
      modes: [
        { id: "basico", label: "Audio Estéreo Clásico" },
        { id: "vr", label: "Audio Espacial Binaural HRTF" },
      ],
      descriptions: {
        basico:
          "Paneo estéreo estándar (Izquierda / Derecha): El sonido suena 'dentro de la cabeza', sin sensación de distancia real ni de elevación vertical.",
        vr:
          "Acústica espacial 3D inmersiva: Las ondas se filtran por la geometría de tu cabeza. Si alguien susurra a tus espaldas a 3 metros, lo identificas con precisión milimétrica.",
      },
    },
  },
  {
    key: "tacto",
    name: "Tacto (Háptica y Somatosensorial)",
    organ: "Piel · Mecanorreceptores, Corpúsculos y Músculos",
    colorClass: "tacto",
    maturity: "Media-Alta (65%)",
    maturityLevel: 65,
    status: "En Rápida Expansión",
    summary:
      "Permite cerrar la brecha entre ver un objeto y sentir su masa, fricción, textura o temperatura. Transforma la experiencia de observador a actor físico tangible.",
    mechanism:
      "La inmersión táctil moderna no se limita a simples vibraciones; comprende tres dimensiones físicas: (1) Retroalimentación vibrotáctil mediante actuadores de resonancia lineal (LRA) y transductores de bobina de voz capaces de replicar microtexturas y rugosidades con frecuencias desde 10Hz hasta 300Hz; (2) Retroalimentación de fuerza (Kinestésica / Force Feedback) a través de exoesqueletos mecánicos con frenos magnéticos o cables tensores que bloquean el movimiento de los dedos al agarrar un objeto virtual rígido aplicando hasta 20 N de resistencia; y (3) Estimulación térmica mediante celdas termoeléctricas Peltier que calientan o enfrían la superficie de la piel para simular fuego, metales o hielo.",
    hardware: [
      { name: "bbhaptics TactSuit X40", desc: "Chaleco háptico inalámbrico con 40 puntos de vibración individual para impactos y retroalimentación corporal." },
      { name: "SenseGlove Nova 2", desc: "Guante háptico con resistencia kinestésica activa por dedo y emulación de dureza en tiempo real." },
      { name: "OWO Haptic Suit", desc: "Traje con electroestimulación neuromuscular (EMS) que hace sentir peso, punzadas y viento en el torso." },
      { name: "HaptX Gloves G1", desc: "Guantes industriales con cientos de microfluidos neumáticos que desplazan físicamente la piel del usuario." },
    ],
    specs: [
      "Fuerza resistiva hasta 20 N por dedo",
      "40+ actuadores hápticos en torso",
      "Actuadores LRA de amplio rango frecuencial",
      "Gradiente térmico Peltier (15°C a 42°C)",
      "Sensación de impacto submimétrica",
    ],
    challenges:
      "La masa y el peso de los exoesqueletos mecánicos dificultan la ergonomía prolongada. Asimismo, la física humana impide simular el apoyo sobre una pared o mesa virtual: los dedos pueden frenarse, pero el cuerpo entero se caería si intenta apoyarse en un objeto puramente digital sin soporte físico.",
    simulation: {
      modes: [
        { id: "basico", label: "Vibración Clásica (Rumble)" },
        { id: "vr", label: "Háptica Avanzada + Force Feedback" },
      ],
      descriptions: {
        basico:
          "Zumbido genérico de motor de control: Una vibración uniforme que no transmite ni la forma, ni la elasticidad, ni la temperatura del material.",
        vr:
          "Resistencia mecánica y textura viva: Sientes cómo la copa virtual frena tus dedos, su superficie fría de vidrio y la vibración líquida al llenarse de agua.",
      },
    },
  },
  {
    key: "olfato",
    name: "Olfato (Sistema Olfativo)",
    organ: "Nariz · Epitelio Olfatorio y Bulbo Olfatorio",
    colorClass: "olfato",
    maturity: "Emergente (35%)",
    maturityLevel: 35,
    status: "Fase Comercial Inicial / Pionera",
    summary:
      "El olfato tiene conexión directa con el sistema límbico (amígdala e hipocampo), siendo el sentido con mayor capacidad para evocar recuerdos y emociones profundas de inmersión.",
    mechanism:
      "Se implementa mediante micro-difusores periféricos sincronizados por Bluetooth o cable acoplados al visor o al cuello del usuario. Estos dispositivos incorporan microcartuchos con esencias aromáticas sintéticas concentradas y no tóxicas (humo, pólvora, lluvia, vegetación, café, tierra mojada). Microválvulas piezoeléctricas liberan ráfagas microscópicas de olor canalizadas directamente hacia las fosas nasales en ventanas de 100 milisegundos cuando el avatar entra en contacto con un elemento aromático. Para evitar la mezcla y persistencia de olores, incorporan ventiladores de extracción y purga rápida que evacuan las partículas aromáticas antes del siguiente evento.",
    hardware: [
      { name: "OVR Technology (ION3 & Whisper)", desc: "Cartuchos de aromas de grado médico con micro-dispensación inalámbrica adaptados a visores XR." },
      { name: "Aromajoin Aroma Shooter Wearable", desc: "Dispositivo de cuello que dispara ráfagas de aromas secos dirigidos sin emitir aceites ni vapores residuales." },
      { name: "Feelreal Sensory Mask", desc: "Máscara modular diseñada para añadir olores, calor, viento y micro-gotas de agua a cascos VR." },
    ],
    specs: [
      "Cartuchos intercambiables de 8 a 32 aromas",
      "Pulsos dosificados en ~100 milisegundos",
      "Ráfagas neumáticas sin partículas líquidas grasas",
      "Sincronización API con motores Unity / Unreal",
      "Extracción activa por micro-ventiladores",
    ],
    challenges:
      "La 'fatiga olfativa' y la persistencia de las moléculas en el aire: a diferencia de la luz o el sonido, las partículas aromáticas se disipan lentamente en el ambiente. Además, no existe un modelo RGB para olores (no se pueden sintetizar millones de fragancias mezclando solo 3 esencias primarias).",
    simulation: {
      modes: [
        { id: "basico", label: "Sin Estímulo Olfativo" },
        { id: "vr", label: "Micro-dosificación Aromática OVR" },
      ],
      descriptions: {
        basico:
          "Ausencia de estímulo químico: Estás en una cabaña de pino junto a una fogata en RV, pero tu nariz solo percibe el aire acondicionado de tu habitación real.",
        vr:
          "Ráfaga olfativa contextual: Al acercarte al fuego, percibes notas de leña quemada y resina fresca, activando la memoria sensorial del cerebro de inmediato.",
      },
    },
  },
  {
    key: "gusto",
    name: "Gusto (Sistema Gustativo)",
    organ: "Lengua · Papilas Gustativas y Receptores Linguales",
    colorClass: "gusto",
    maturity: "Experimental (15%)",
    maturityLevel: 15,
    status: "Fase de Investigación Académica",
    summary:
      "El último bastión sensorial de la inmersión virtual. Es el más complejo de reproducir debido a barreras higiénicas, deglución y su estrecha interdependencia con el olfato retronasal.",
    mechanism:
      "La inmersión gustativa en laboratorios de computación no requiere comer alimentos reales. Se investigan dos vías principales: (1) Estimulación eléctrica y térmica lingual directa: microcorrientes galvánicas (entre 10 y 50 microamperios) combinadas con celdas de cambio térmico ultra-rápido en una boquilla o piruleta electrónica que estimulan los canales iónicos de las papilas gustativas, provocando sensaciones verificadas de sabor dulce, salado, ácido, amargo y umami; y (2) Síntesis gustativa con microgeles electrolíticos: dispositivos como el Norimaki Synthesizer de la Universidad de Meiji, que utilizan cinco tubos de gel con sales y aminoácidos que tocan la lengua y modulan la intensidad de cada sabor mediante microcorrientes controladas.",
    hardware: [
      { name: "Norimaki Synthesizer (Univ. Meiji)", desc: "Sintetizador gustativo de 5 geles electrolíticos que recrea el sabor de alimentos (como sushi o gomitas) sin masticar." },
      { name: "Electric Sweet / Sour Lollipop (Univ. Maine)", desc: "Piruleta digital que modula estímulos galvánicos e impulsos térmicos en la punta de la lengua para evocar sabores." },
      { name: "Chew-Bite Haptic Simulators (Univ. Tokio)", desc: "Módulos de estimulación eléctrica en los músculos maseteros para recrear la resistencia elástica de masticar alimentos duros o blandos." },
    ],
    specs: [
      "Microcorriente galvánica lingual < 50 µA",
      "Modulación térmica de sabor (20°C a 40°C)",
      "5 canales gustativos básicos (Dulce, Salado, Ácido, Amargo, Umami)",
      "Dispositivos orales experimentales en investigación",
      "Consumo cero de calorías o sustratos reales",
    ],
    challenges:
      "Higiene, salivación e invasividad: colocar electrodos o boquillas en la boca resulta incómodo para usuarios comunes y plantea retos de esterilización en dispositivos compartidos. Además, el 'sabor' real de la comida es un 80% olfato retronasal y textura física en dientes y paladar.",
    simulation: {
      modes: [
        { id: "basico", label: "Solo Gráficos (Sin Sabor)" },
        { id: "vr", label: "Estimulación Gustativa Digital" },
      ],
      descriptions: {
        basico:
          "Alimento virtual hueco: Tu avatar bebe una poción de manzana en un juego, pero tu boca solo percibe la saliva natural de tu propia lengua.",
        vr:
          "Pulso electrolítico en papilas: Una microcorriente activa los canales ácidos y dulces en la lengua, engañando a las neuronas para percibir una limonada fresca.",
      },
    },
  },
];

const MATRIX_DATA = [
  {
    sense: "Vista",
    organ: "Fotorreceptores (Retina)",
    inputTech: "Micro-OLED / Fast-LCD 4K + Pancake Lenses",
    latency: "< 20 ms",
    maturity: "Alta (95%)",
    badgeType: "alta",
    impact: "Crucial / Pilar Principal",
  },
  {
    sense: "Oído",
    organ: "Células Ciliadas (Cóclea)",
    inputTech: "Audio Espacial 360° + Filtros HRTF Binaural",
    latency: "< 10 ms",
    maturity: "Alta (90%)",
    badgeType: "alta",
    impact: "Crucial / Anclaje Espacial",
  },
  {
    sense: "Tacto",
    organ: "Mecanorreceptores dérmicos",
    inputTech: "Exoesqueletos Force-Feedback, LRA, Chalecos hápticos",
    latency: "< 15 ms",
    maturity: "Media (65%)",
    badgeType: "media",
    impact: "Muy Alto / Interactividad Física",
  },
  {
    sense: "Olfato",
    organ: "Epitelio Olfatorio",
    inputTech: "Micro-difusores piezoeléctricos de esencias OVR",
    latency: "~ 100 ms",
    maturity: "Emergente (35%)",
    badgeType: "experimental",
    impact: "Alto / Memoria y Emoción",
  },
  {
    sense: "Gusto",
    organ: "Papilas Gustativas",
    inputTech: "Estimulación galvánica lingual y geles electrolíticos",
    latency: "~ 200 ms",
    maturity: "Laboratorio (15%)",
    badgeType: "experimental",
    impact: "En Desarrollo / Realismo Total",
  },
];

function SenseSvgIcon({ senseKey }) {
  if (senseKey === "vista") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="13" cy="11" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  if (senseKey === "oido") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 5-3.5 7-4.5 9-1 2-2 3.5-3.5 3.5S8 19.5 8 18" />
        <path d="M11 8.5a2.5 2.5 0 0 1 5 0c0 2-1.5 3-2.5 4" />
      </svg>
    );
  }
  if (senseKey === "tacto") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 11V6a2 2 0 0 0-4 0v4" />
        <path d="M14 10V4a2 2 0 0 0-4 0v6" />
        <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
        <path d="M6 14v-2a2 2 0 0 0-4 0v4a8 8 0 0 0 8 8h3a8 8 0 0 0 8-8v-3a2 2 0 0 0-3-1.7" />
      </svg>
    );
  }
  if (senseKey === "olfato") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 3a5 5 0 0 1 4 8c.5 1 2 2.5 2 4.5 0 2-1.5 3.5-4 3.5s-4-1.5-4-3.5c0-2 1.5-3.5 2-4.5a5 5 0 0 1 0-8Z" />
        <path d="M8 19c-1 0-2.5-.5-3-1.5" />
        <path d="M16 19c1 0 2.5-.5 3-1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a8 8 0 0 0-8 8c0 4.4 3.6 8 8 8s8-3.6 8-8a8 8 0 0 0-8-8Z" />
      <path d="M12 18v3a3 3 0 0 1-6 0" />
      <path d="M9 10c0 2 1.3 3 3 3s3-1 3-3" />
    </svg>
  );
}

export default function InmersionSentidos() {
  const [activeFilter, setActiveFilter] = useState("todos");
  const [simModes, setSimModes] = useState({
    vista: "vr",
    oido: "vr",
    tacto: "vr",
    olfato: "vr",
    gusto: "vr",
  });

  const handleSimToggle = (senseKey, mode) => {
    setSimModes((prev) => ({ ...prev, [senseKey]: mode }));
  };

  const filteredSenses =
    activeFilter === "todos"
      ? SENSES_DATA
      : SENSES_DATA.filter((s) => s.key === activeFilter);

  return (
    <div className="sensory-page">
      <div className="wrap">
        {/* Cabecera */}
        <header className="sensory-header">
          <span className="eyebrow">Neurociencia y Tecnologías Inmersivas</span>
          <h1>
            La inmersión de los sentidos en la <span>realidad virtual</span>
          </h1>
          <p className="subtitle">
            Infografía educativa sobre cómo la tecnología engaña, estimula y sincroniza
            el sistema nervioso humano (vista, oído, tacto, olfato y gusto) para generar
            la ilusión neurobiológica de presencia absoluta.
          </p>
        </header>

        {/* Tarjeta Introductoria: Los 3 Pilares Neurocientíficos */}
        <section className="sensory-intro-card">
          <div className="sensory-intro-top">
            <span className="sensory-badge-pill">Fundamento Científico</span>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              Teoría de Presencia de Mel Slater · UCL
            </span>
          </div>
          <h2>¿Cómo se logra la inmersión multisensorial?</h2>
          <p>
            El cerebro humano no percibe la realidad de forma directa; construye una hipótesis
            predictiva constante sobre el mundo unificando los estímulos que recibe por cada canal
            sensorial. En la Realidad Virtual, la <strong>inmersión</strong> se produce cuando los
            estímulos artificiales coinciden con las expectativas biomecánicas del cuerpo en un tiempo
            inferior a <strong>20 milisegundos</strong>, provocando que el sistema nervioso suspenda
            la incredulidad y asuma que el entorno simulado es su espacio físico actual.
          </p>

          <div className="sensory-pillars">
            <div className="sensory-pillar-item">
              <div className="pillar-title">
                <span className="pillar-dot" style={{ background: "var(--vista)" }} />
                Place Illusion (PI)
              </div>
              <p>
                La sensación inequívoca de estar físicamente en un lugar virtual, lograda principalmente
                a través de la vista y el oído espacial dinámico.
              </p>
            </div>
            <div className="sensory-pillar-item">
              <div className="pillar-title">
                <span className="pillar-dot" style={{ background: "var(--tacto)" }} />
                Plausibility Illusion (Psi)
              </div>
              <p>
                La certeza cognitiva de que los eventos del mundo virtual realmente están sucediendo y
                reaccionan a las acciones del usuario (háptica y tacto).
              </p>
            </div>
            <div className="sensory-pillar-item">
              <div className="pillar-title">
                <span className="pillar-dot" style={{ background: "var(--olfato)" }} />
                Sensory Anchoring
              </div>
              <p>
                El anclaje emocional y contextual generado cuando el olfato y el gusto activan el
                sistema límbico y la memoria episódica involuntaria.
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard de Madurez Sensorial */}
        <section className="sensory-dashboard">
          <div className="dashboard-title-row">
            <h3>Estado de Madurez Tecnológica por Sentido</h3>
            <span className="dashboard-meta">Nivel de integración comercial en 2026</span>
          </div>

          <div className="sensory-bars-grid">
            {SENSES_DATA.map((item) => (
              <div
                key={item.key}
                className={`sensory-bar-card ${activeFilter === item.key ? "active" : ""}`}
                style={{
                  "--card-color": `var(--${item.colorClass})`,
                  "--card-dim": `var(--${item.colorClass}-dim)`,
                }}
                onClick={() => setActiveFilter(item.key)}
              >
                <div className="sensory-bar-icon">
                  <SenseSvgIcon senseKey={item.key} />
                </div>
                <span className="sensory-bar-name">{item.name.split(" ")[0]}</span>
                <div className="sensory-bar-track">
                  <div
                    className="sensory-bar-fill"
                    style={{ width: `${item.maturityLevel}%` }}
                  />
                </div>
                <span className="sensory-bar-val">{item.maturityLevel}%</span>
                <span className="sensory-bar-tag">{item.status.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Filtros por Sentido */}
        <div className="filters-wrap">
          <span className="filter-heading">Explorar sentido específico:</span>
          <div className="filters-list">
            <button
              className={`filter-btn ${activeFilter === "todos" ? "active" : ""}`}
              onClick={() => setActiveFilter("todos")}
            >
              Todos los sentidos (5)
            </button>
            {SENSES_DATA.map((sense) => (
              <button
                key={sense.key}
                className={`filter-btn ${activeFilter === sense.key ? "active" : ""}`}
                style={{
                  "--btn-color": `var(--${sense.colorClass})`,
                  "--btn-dim": `var(--${sense.colorClass}-dim)`,
                }}
                onClick={() => setActiveFilter(sense.key)}
              >
                {sense.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Tarjetas Detalladas por Cada Sentido */}
        <section className="senses-list">
          {filteredSenses.map((sense) => {
            const currentSimMode = simModes[sense.key] || "vr";
            return (
              <article key={sense.key} className={`sense-card ${sense.colorClass}`}>
                {/* Cabecera */}
                <div className="sense-card-header">
                  <div className="sense-identity">
                    <div className="sense-icon-bubble">
                      <SenseSvgIcon senseKey={sense.key} />
                    </div>
                    <div className="sense-titles">
                      <h2>{sense.name}</h2>
                      <div className="sense-organ-tag">
                        Receptor biológico: <span>{sense.organ}</span>
                      </div>
                    </div>
                  </div>

                  <div className="sense-header-badges">
                    <span className="status-badge">{sense.status}</span>
                    <span className="immersion-score-badge">
                      Madurez: <strong>{sense.maturity}</strong>
                    </span>
                  </div>
                </div>

                {/* Explicación del Mecanismo */}
                <div className="sense-mechanism">
                  <div className="mechanism-label">
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "currentColor",
                      }}
                    />
                    ¿Cómo se ve inmerso en la Realidad Virtual?
                  </div>
                  <p>{sense.mechanism}</p>
                </div>

                {/* Hardware y Retos en Grid */}
                <div className="sense-details-grid">
                  <div className="detail-box">
                    <span className="detail-box-title">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                      Tecnologías y Dispositivos Clave
                    </span>
                    {sense.hardware.map((hw, i) => (
                      <p key={i}>
                        <strong>{hw.name}:</strong> {hw.desc}
                      </p>
                    ))}
                  </div>

                  <div className="detail-box">
                    <span className="detail-box-title">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                      </svg>
                      Retos y Desafíos Biomecánicos
                    </span>
                    <p>{sense.challenges}</p>
                  </div>
                </div>

                {/* Chips de especificaciones */}
                <div className="sense-specs">
                  {sense.specs.map((spec, i) => (
                    <span key={i} className="spec-chip">
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Simulador Interactivo de Percepción */}
                <div className="sense-simulator-box">
                  <div className="simulator-top">
                    <div className="simulator-label">
                      <span />
                      Simulador Comparativo de Percepción
                    </div>
                    <div className="simulator-buttons">
                      {sense.simulation.modes.map((mode) => (
                        <button
                          key={mode.id}
                          className={`sim-btn ${
                            currentSimMode === mode.id ? "active" : ""
                          }`}
                          onClick={() => handleSimToggle(sense.key, mode.id)}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="simulator-preview">
                    <div className="sim-preview-icon">
                      {currentSimMode === "vr" ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" style={{ color: "var(--card-accent)" }}>
                          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18" style={{ color: "var(--text-muted)" }}>
                          <rect x="2" y="3" width="20" height="14" rx="2" />
                          <line x1="8" y1="21" x2="16" y2="21" />
                          <line x1="12" y1="17" x2="12" y2="21" />
                        </svg>
                      )}
                    </div>
                    <div>{sense.simulation.descriptions[currentSimMode]}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Matriz Comparativa Infográfica */}
        <section className="sensory-matrix-section">
          <div className="matrix-header">
            <h3>Matriz Comparativa de los Cinco Sentidos en RV</h3>
            <p>
              Análisis comparativo de canales fisiológicos, requerimientos de latencia y nivel de impacto sensorial
            </p>
          </div>

          <div className="matrix-table-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th>Sentido</th>
                  <th>Receptor Biológico</th>
                  <th>Tecnología de Entrada</th>
                  <th>Latencia Crítica</th>
                  <th>Madurez Actual</th>
                  <th>Impacto en Presencia</th>
                </tr>
              </thead>
              <tbody>
                {MATRIX_DATA.map((row, idx) => (
                  <tr key={idx}>
                    <td className="sense-td-name">{row.sense}</td>
                    <td>{row.organ}</td>
                    <td>{row.inputTech}</td>
                    <td>{row.latency}</td>
                    <td>
                      <span className={`badge-tag-mature ${row.badgeType}`}>
                        {row.maturity}
                      </span>
                    </td>
                    <td>{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bloque: Desconexión Vestibular y Cinetosis */}
        <section className="sensory-conflict-box">
          <div className="conflict-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
              <path d="M12 2v4" />
              <path d="m4.93 4.93 2.83 2.83" />
              <path d="M2 12h4" />
              <path d="m4.93 19.07 2.83-2.83" />
              <path d="M12 22v-4" />
              <path d="m19.07 19.07-2.83-2.83" />
              <path d="M22 12h-4" />
              <path d="m19.07 4.93-2.83 2.83" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <div className="conflict-content">
            <h3>El 'Sexto Sentido': Conflicto Vestibular y Cinetosis (Motion Sickness)</h3>
            <p>
              Aunque clásicamente se estudian 5 sentidos, el <strong>sistema vestibular</strong> (ubicado en los canales semicirculares del oído interno) detecta la gravedad y la aceleración corporal. Cuando los ojos del usuario ven una aceleración en montaña rusa o vuelo espacial pero el líquido vestibular no siente movimiento físico real, se produce un <strong>conflicto de disonancia sensorial</strong>.
            </p>
            <p>
              El cerebro ancestral interpreta esta contradicción como síntoma de una intoxicación por neurotoxinas (alucinación) y reacciona provocando náuseas o mareo. La sincronización milimétrica entre la vista, el audio espacial y plataformas de movimiento cinético es la clave científica para erradicar este efecto.
            </p>
          </div>
        </section>

        {/* Bloque: El Futuro - BCI y Full Dive */}
        <section className="future-bci-card">
          <span className="future-badge">El Horizonte Tecnológico</span>
          <h3>Hacia la Inmersión Total (Full Dive) y las Interfaces Cerebro-Computadora (BCI)</h3>
          <p>
            Actualmente, la realidad virtual estimula los receptores periféricos externos (pantallas para los ojos, altavoces para los oídos, actuadores para la piel). Sin embargo, el límite físico de esta aproximación es la saturación de periféricos pesados y cables.
          </p>
          <p>
            La frontera final que exploran proyectos de neurotecnología como <strong>OpenBCI Galea</strong>, <strong>Emotiv</strong> y <strong>Neuralink</strong> es la lectura y modulación directa de la corteza sensorial. En lugar de simular olores con cartuchos o sabores con electrodos en la lengua, las interfaces BCI del futuro aspiran a traducir paquetes de datos digitales directamente a potenciales de acción en el tálamo y la corteza cerebral, haciendo posible una inmersión sensorial del 100% indistinguible de la realidad física.
          </p>
        </section>

        {/* Footer */}
        <footer>
          Infografía Educativa · La Inmersión de los Sentidos en la Realidad Virtual (XR)
        </footer>
      </div>
    </div>
  );
}
