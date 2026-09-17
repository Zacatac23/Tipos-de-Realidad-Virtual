import React from "react";
import "./EticaRealidadVirtual.css";

const ISSUES = [
  {
    key: "privacidad",
    accent: "vr",
    title: "Privacidad y datos biométricos",
    text: "Los visores registran movimientos oculares, gestos, postura e incluso señales fisiológicas. Esa información puede revelar identidad, estado de ánimo y salud mental, y no siempre queda claro quién la almacena, la vende o la protege.",
  },
  {
    key: "salud",
    accent: "ar",
    title: "Adicción y salud mental",
    text: "Los entornos inmersivos se diseñan para retener la atención el mayor tiempo posible. Un uso excesivo puede derivar en aislamiento, dependencia o dificultad para distinguir la experiencia virtual de la vida real.",
  },
  {
    key: "acoso",
    accent: "mr",
    title: "Acoso en espacios virtuales",
    text: "Los avatares permiten una interacción social muy realista, pero también facilitan el acoso, el hostigamiento o el contacto no deseado entre usuarios, algo difícil de moderar en tiempo real.",
  },
  {
    key: "responsabilidad",
    accent: "vr",
    title: "Responsabilidad por lo que ocurre dentro",
    text: "Si una persona actúa de forma dañina o ilegal dentro de un entorno virtual, ¿quién es responsable: el usuario, la plataforma o el desarrollador? La ley todavía no tiene una respuesta clara.",
  },
  {
    key: "publicidad",
    accent: "ar",
    title: "Manipulación y publicidad inmersiva",
    text: "Cruzar datos de comportamiento con datos emocionales permite crear anuncios y experiencias hiperpersonalizadas que aprovechan la sensación de presencia para influir en decisiones de compra sin que el usuario lo note.",
  },
  {
    key: "brecha",
    accent: "mr",
    title: "Brecha digital y accesibilidad",
    text: "El costo de los equipos y la necesidad de alfabetización digital dejan fuera a buena parte de la población, y muchos diseños todavía no consideran a personas con discapacidad visual, motriz o auditiva.",
  },
];

function IssueIcon({ issueKey }) {
  const icons = {
    privacidad: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    salud: (
      <>
        <path d="M12 20c-4-2.5-8-5.7-8-10a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 4.3-4 7.5-8 10Z" />
      </>
    ),
    acoso: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
        <path d="M15 20c0-2.2 1.3-4 3.5-4.6" />
      </>
    ),
    responsabilidad: (
      <>
        <path d="M12 3v18" />
        <path d="M5 7h14" />
        <path d="M5 7 2.5 12a2.5 2.5 0 0 0 5 0Z" />
        <path d="M19 7l-2.5 5a2.5 2.5 0 0 0 5 0Z" />
      </>
    ),
    publicidad: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </>
    ),
    brecha: (
      <>
        <path d="M3 18c3-6 6-9 9-9s6 3 9 9" />
        <path d="M8 18v-3" />
        <path d="M16 18v-3" />
        <path d="M12 18v-6" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {icons[issueKey]}
    </svg>
  );
}

export default function EticaRealidadVirtual() {
  return (
    <div className="ethics-page">
      <div className="wrap">
        <header>
          <span className="eyebrow">Ética y tecnología</span>
          <h1>
            Ética en la <span>realidad virtual</span>
          </h1>
          <p className="subtitle">
            La RV no solo plantea retos técnicos: también abre preguntas sobre privacidad,
            salud, consentimiento y responsabilidad que todavía no tienen una respuesta
            definitiva.
          </p>
        </header>

        <section className="issues">
          {ISSUES.map((issue) => (
            <article className={`issue-card ${issue.accent}`} key={issue.key}>
              <div className="issue-icon">
                <IssueIcon issueKey={issue.key} />
              </div>
              <h2>{issue.title}</h2>
              <p>{issue.text}</p>
            </article>
          ))}
        </section>

        <section className="reflection">
          <span className="reflection-label">Reflexión personal</span>
          <p>
            Para mí, lo más delicado de la realidad virtual no es la tecnología en sí, sino
            la velocidad con la que avanza frente a lo lento que es crear reglas claras para
            usarla bien. Un visor puede saber, solo por cómo se mueven mis ojos, cosas de mí
            que ni yo había puesto en palabras, y eso me parece un tipo de intimidad que
            todavía no sabemos proteger.
          </p>
          <p>
            También creo que la inmersión cambia la responsabilidad: lo que hago o digo
            dentro de un entorno virtual se siente "sin consecuencias" porque no es físico,
            pero puede lastimar igual que en la vida real, sobre todo en espacios sociales
            donde hay otras personas detrás de cada avatar. Por eso pienso que la ética en
            la RV no debería ser un tema solo para abogados o empresas de tecnología: como
            usuarios también nos toca pensar qué estamos dispuestos a compartir, cómo
            tratamos a otros dentro de esos mundos y qué límites le ponemos al tiempo que
            pasamos ahí.
          </p>
        </section>

        <footer>Infografía educativa · Ética en la realidad virtual</footer>
      </div>
    </div>
  );
}
