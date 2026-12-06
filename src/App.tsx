import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import AssistantIA from "./components/AssistantIA";

type View =
  | "landing"
  | "login"
  | "dashboard"
  | "new"
  | "tickets"
  | "history"
  | "detail"
  | "notifications"
  | "profile"
  | "admin";

type IconName =
  | "home"
  | "plus"
  | "ticket"
  | "history"
  | "bell"
  | "user"
  | "logout"
  | "search"
  | "chevron"
  | "arrow"
  | "check"
  | "clock"
  | "headset"
  | "spark"
  | "shield"
  | "paperclip"
  | "send"
  | "eye"
  | "menu"
  | "calendar"
  | "filter"
  | "users"
  | "book"
  | "settings"
  | "close";

const iconPaths: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="m3 11 9-8 9 8" />
      <path d="M5 10v10h14V10M9 20v-6h6v6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4Z" />
      <path d="M13 5v2m0 3v2m0 3v2m0 2v-1" />
    </>
  ),
  history: (
    <>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5M12 7v5l3 2" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-2h2v7H6a2 2 0 0 1-2-2Zm16 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2ZM16 19c0 2-2 2-4 2" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.2 4.2L17 9l-3.8 1.8L12 15l-1.2-4.2L7 9l3.8-1.8ZM19 15l.6 2.1 1.9.9-1.9.9L19 21l-.6-2.1-1.9-.9 1.9-.9Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  paperclip: (
    <path d="m21 11-8.5 8.5a6 6 0 0 1-8.5-8.5L13 2a4 4 0 0 1 5.7 5.7l-9 9a2 2 0 0 1-2.8-2.8L15 5.8" />
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  filter: <path d="M4 5h16l-6 7v5l-4 2v-7Z" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  book: (
    <>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5Z" />
      <path d="M4 6v13.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({
  name,
  size = 20,
  strokeWidth = 1.8,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

async function copyTextToClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  textArea.remove();
  if (!copied) throw new Error("El navegador no permitió copiar el texto.");
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <button
      className={`brand ${light ? "brand-light" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="IDAT Te Acompaña - Ir al inicio"
    >
      <img
        src="/idat-logo.jpg"
        alt="Logo institucional IDAT"
        className="brand-logo"
      />

      <span className="brand-subtitle">
        TE ACOMPAÑA
      </span>
    </button>
  );
}

type TicketMessage = { sender: "student" | "advisor"; text: string; time: string; attachment?: { name: string; dataUrl: string } };

type Ticket = {
  code: string;
  subject: string;
  category: string;
  date: string;
  priority: string;
  status: string;
  advisor?: string;
  description?: string;
  student?: string;
  studentEmail?: string;
  notes?: string;
  history?: { date: string; action: string; by: string }[];
  createdAt?: string;
  updatedAt?: string;
  updatedAtEpoch?: number;
  messages?: TicketMessage[];
  studentConfirmed?: boolean;
  area?: string;
  response?: string;
  nextStep?: string;
  attachmentNames?: string[];
  attachments?: { name: string; dataUrl: string }[];
};

const initialTickets: Ticket[] = [
  {
    code: `IDT-${new Date().getFullYear()}-0482`,
    subject: "Error en nota de evaluación final",
    category: "Académico",
    date: new Date(Date.now() - 2 * 86400000).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
    priority: "Alta",
    status: "En atención",
  },
  {
    code: `IDT-${new Date().getFullYear()}-0467`,
    subject: "Validación de pago de matrícula",
    category: "Pagos y matrícula",
    date: new Date(Date.now() - 5 * 86400000).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
    priority: "Pendiente de evaluación",
    status: "Recibido",
  },
  {
    code: `IDT-${new Date().getFullYear()}-0421`,
    subject: "Acceso bloqueado a plataforma EVA",
    category: "Plataforma EVA",
    date: new Date(Date.now() - 9 * 86400000).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
    priority: "Urgente",
    status: "Derivada",
  },
  {
    code: `IDT-${new Date().getFullYear()}-0398`,
    subject: "Solicitud de constancia de estudios",
    category: "Administrativo",
    date: new Date(Date.now() - 16 * 86400000).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
    priority: "Baja",
    status: "Atendida",
  },
  {
    code: `IDT-${new Date().getFullYear()}-0376`,
    subject: "Actualización de datos personales",
    category: "Administrativo",
    date: new Date(Date.now() - 24 * 86400000).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
    priority: "Media",
    status: "Atendida",
  },
];

function Status({ value }: { value: string }) {
  const type = value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
  const statusEmoji: Record<string, string> = {
    "Recibido": "📩",
    "En revisión": "🔎",
    "En atención": "🛠️",
    "Derivada": "↗️",
    "Atendida": "✅",
    "Pendiente": "⏳",
  };
  return (
    <span className={`status status-${type}`}>
      <i />
      <span className="status-emoji" aria-hidden="true">{statusEmoji[value] ?? "📌"}</span>
      {value}
    </span>
  );
}

function Priority({ value }: { value: string }) {
  const priorityEmoji: Record<string, string> = {
    "Baja": "🟢",
    "Media": "🔵",
    "Alta": "🟠",
    "Urgente": "🔴",
  };
  return <span className={`priority priority-${value.toLowerCase()}`}><span className="priority-emoji" aria-hidden="true">{priorityEmoji[value] ?? "📍"}</span>{value}</span>;
}

function Landing({ go }: { go: (view: View) => void }) {
  return (
    <div className="landing">
      <header className="landing-nav shell">
        <Brand />
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#como-funciona">¿Cómo funciona?</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#faq">Preguntas frecuentes</a>
        </nav>
        <button className="btn btn-outline" onClick={() => go("login")}>
          Iniciar sesión <Icon name="arrow" size={17} />
        </button>
      </header>

      <main>
        <section className="hero shell" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow">
              <Icon name="spark" size={15} /> Estamos para acompañarte
            </div>
            <h1>
              Tu atención académica,
              <br />
              <span>más fácil</span> y sin complicaciones
            </h1>
            <p>
              Registra tus consultas, realiza el seguimiento de tus solicitudes y recibe respuestas
              sin tener que explicar tu problema varias veces.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => go("new")}>
                Registrar una solicitud <Icon name="arrow" size={18} />
              </button>
              <button className="btn btn-quiet btn-lg" onClick={() => go("tickets")}>
                <Icon name="search" size={18} /> Consultar mi ticket
              </button>
            </div>
            <div className="trust-row">
              <span>
                <Icon name="check" size={14} /> Seguimiento en tiempo real
              </span>
              <span>
                <Icon name="check" size={14} /> Atención centralizada
              </span>
            </div>
          </div>
          <HeroIllustration />
        </section>

        <section className="steps-section" id="como-funciona">
          <div className="shell">
            <div className="section-heading">
              <span>Simple y transparente</span>
              <h2>Resuelve tus solicitudes en 3 pasos</h2>
              <p>Un proceso claro para que siempre sepas qué sucede con tu caso.</p>
            </div>
            <div className="steps-grid">
              {[
                [
                  "01",
                  "Cuéntanos tu caso",
                  "Registra tu solicitud y adjunta la información necesaria.",
                  "book",
                ],
                [
                  "02",
                  "Sigue el progreso",
                  "Recibe notificaciones y conoce quién atiende tu caso.",
                  "clock",
                ],
                [
                  "03",
                  "Obtén una solución",
                  "Conversa con tu asesor y confirma cuando esté resuelto.",
                  "check",
                ],
              ].map(([n, title, text, icon]) => (
                <div className="step-card" key={n}>
                  <span className="step-number">{n}</span>
                  <div className="step-icon">
                    <Icon name={icon as IconName} size={25} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="benefits shell" id="beneficios">
          <div className="benefit-panel">
            <div>
              <span className="section-kicker">Todo en un solo lugar</span>
              <h2>
                Tu tiempo importa.
                <br />
                Tu tranquilidad también.
              </h2>
              <p>Una experiencia pensada para acompañarte durante toda tu vida académica.</p>
            </div>
            <div className="benefit-list">
              <div>
                <Icon name="clock" />
                <span>
                  <b>Respuesta más rápida</b>
                  <small>Tu solicitud llega directamente al área correcta.</small>
                </span>
              </div>
              <div>
                <Icon name="shield" />
                <span>
                  <b>Información segura</b>
                  <small>Toda tu conversación queda registrada y protegida.</small>
                </span>
              </div>
              <div>
                <Icon name="bell" />
                <span>
                  <b>Siempre informado</b>
                  <small>Recibe alertas cada vez que tu caso avance.</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="faq shell" id="faq">
          <div className="section-heading">
            <span>Preguntas frecuentes</span>
            <h2>Estamos para ayudarte</h2>
          </div>
          {[
            "¿Necesito ser estudiante activo para registrar una solicitud?",
            "¿Cuánto demora la atención de mi ticket?",
            "¿Puedo adjuntar capturas o documentos?",
          ].map((q, i) => (
            <details key={q} open={i === 0}>
              <summary>
                {q}
                <Icon name="plus" />
              </summary>
              <p>
                {i === 0
                  ? "Sí, ingresa con tu correo institucional para validar tus datos y brindarte una atención personalizada."
                  : "Encontrarás toda la información y actualizaciones dentro del detalle de tu solicitud."}
              </p>
            </details>
          ))}
        </section>
      </main>
      <footer>
        <div className="shell">
          <Brand light />
          <p>Una iniciativa para acompañar a la comunidad estudiantil IDAT.</p>
          <small>© 2025 IDAT. Todos los derechos reservados.</small>
        </div>
      </footer>
    </div>
  );
}

function HeroIllustration() {
  return (
    <div className="hero-visual">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="floating-card float-ticket">
        <span>
          <Icon name="ticket" size={20} />
        </span>
        <div>
          <small>Ticket actualizado</small>
          <b>En atención</b>
        </div>
        <Icon name="check" size={17} />
      </div>
      <div className="floating-card float-message">
        <span>
          <Icon name="bell" size={20} />
        </span>
        <div>
          <small>Nueva respuesta</small>
          <b>Hace 2 minutos</b>
        </div>
      </div>
      <svg
        className="student-art"
        viewBox="0 0 540 430"
        role="img"
        aria-label="Estudiante usando una laptop para recibir soporte académico"
      >
        <ellipse cx="280" cy="399" rx="190" ry="18" fill="#bddcf6" opacity=".48" />
        <path d="M163 336c8-64 40-100 87-113 52-14 109 10 131 65l18 80H145Z" fill="#fff" />
        <path
          d="M206 240c11-18 35-27 55-27 41 0 70 24 80 61l18 94H170l13-79c4-23 11-38 23-49Z"
          fill="#0868c9"
        />
        <path d="M258 213c7 11 27 11 35 0v32c-8 10-29 10-37 0Z" fill="#f3b18c" />
        <ellipse cx="275" cy="178" rx="43" ry="51" fill="#ffc7a6" />
        <path
          d="M233 174c-5-33 11-58 43-58 26 0 45 16 46 46-11-9-22-20-30-31-12 16-33 27-59 31Z"
          fill="#19385b"
        />
        <path
          d="M233 170c-10-4-13 6-8 16 3 8 10 11 14 6M319 170c10-4 13 6 8 16-3 8-10 11-14 6"
          fill="#ffc7a6"
        />
        <circle cx="258" cy="177" r="2.4" fill="#19385b" />
        <circle cx="294" cy="177" r="2.4" fill="#19385b" />
        <path
          d="M267 196c6 4 12 4 18 0"
          stroke="#c87465"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M181 278c-18 11-33 31-41 61l40 10 35-66ZM337 278c20 7 36 28 43 56l-36 12-34-61Z"
          fill="#ffc7a6"
        />
        <path d="M117 290h211l32 105H150Z" fill="#d7ebfa" stroke="#8bbde6" strokeWidth="3" />
        <path
          d="M328 290h20l31 103c2 6-2 10-8 10H152c-7 0-12-3-14-9l-29-94c-2-6 2-10 8-10Z"
          fill="#eff8ff"
        />
        <circle cx="245" cy="344" r="18" fill="#0a70d7" opacity=".14" />
        <path
          d="m239 344 5 5 9-11"
          stroke="#0a70d7"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M100 395h298" stroke="#0b4c8d" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M413 139c-9-22 1-51 27-58 26-7 52 10 58 36 6 26-11 51-37 57-10 2-20 1-29-3l-23 11 6-25c-1-6-2-12-2-18Z"
          fill="#fff"
          stroke="#9ecff0"
          strokeWidth="3"
        />
        <path d="M438 130h36M438 142h24" stroke="#0a70d7" strokeWidth="5" strokeLinecap="round" />
        <circle cx="143" cy="129" r="40" fill="#e8f5ff" />
        <path d="M125 131h36M143 113v36" stroke="#44a0e6" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

type DemoRole = "student" | "advisor" | "admin";
type SessionUser = { name: string; email: string; role: DemoRole; program: string; studentCode?: string; campus?: string };
const demoAccounts: { email: string; passwordHash: string; user: SessionUser }[] = [
  { email: "estudiante@idat.edu.pe", passwordHash: "bb4887e3846d85fc6008be58de293a0f156802eb1ebf5793a19a99462433bdbb", user: { name: "Valeria Quispe", email: "estudiante@idat.edu.pe", role: "student", program: "Marketing", studentCode: "2023104582", campus: "Lima Centro" } },
  { email: "asesor@idat.edu.pe", passwordHash: "73a04569ea028fcca804985cad7bb1fcebc5ecca39cbbaeccab7cdf8546c0313", user: { name: "María Paredes", email: "asesor@idat.edu.pe", role: "advisor", program: "Área académica" } },
  { email: "admin@idat.edu.pe", passwordHash: "04445e6487736590d1ef50186b414e737e0164683cbbec64e00e73c000fd3bef", user: { name: "Carlos León", email: "admin@idat.edu.pe", role: "admin", program: "Administración" } },
];
async function hashPassword(value: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value)
  );

  return Array.from(new Uint8Array(digest))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

function Login({
  go,
  onLogin
}: {
  go: (view: View) => void;
  onLogin: (user: SessionUser) => void;
}) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("estudiante@idat.edu.pe");
  const [password, setPassword] = useState("Idat2026!");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const account = demoAccounts.find(
        a => a.email === email.trim().toLowerCase()
      );

      const hash = await hashPassword(password);

      if (!account || account.passwordHash !== hash) {
        setError("Correo o contraseña incorrectos.");
        return;
      }

      onLogin(account.user);
    } catch {
      setError("No se pudo validar el acceso en este navegador.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-aside">
        <button
          className="back-link"
          onClick={() => go("landing")}
        >
          <span>←</span> Volver al inicio
        </button>

        <div className="auth-aside-copy">
          <Brand light />

          <h2>
            Estamos contigo
            <br />
            en cada paso.
          </h2>

          <p>
            Centraliza tus consultas, conversa con tu asesor
            y sigue el avance de tus solicitudes.
          </p>

          <div className="auth-quote">
            “Ahora puedo saber exactamente quién está atendiendo mi solicitud.”
            <small>— IDAT Te Acompaña</small>
          </div>
        </div>

        <div className="auth-shape" />
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <div className="mobile-brand">
            <Brand />
          </div>

          <span className="auth-kicker">
            Portal académico
          </span>

          <h1>Inicia sesión</h1>

          <p>
            Ingresa con una cuenta de demostración.
          </p>

          <label>
            Correo institucional

            <div className="input-box">
              <span className="at-icon">@</span>

              <input
                type="email"
                autoComplete="username"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </label>

          <label>
            Contraseña

            <div className="input-box">
              <input
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label="Mostrar contraseña"
              >
                <Icon name="eye" size={19} />
              </button>
            </div>
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="btn btn-primary btn-submit"
            disabled={busy}
          >
            {busy ? "Validando..." : "Iniciar sesión"}
            <Icon name="arrow" size={18} />
          </button>

          <div className="secure-note">
            <Icon name="shield" size={16} />
            Simulación académica con almacenamiento local
          </div>
        </form>
      </div>
    </div>
  );
}
const navItems: { view: View; label: string; icon: IconName }[] = [
  { view: "dashboard", label: "Inicio", icon: "home" },
  { view: "new", label: "Crear solicitud", icon: "plus" },
  { view: "tickets", label: "Mis tickets", icon: "ticket" },
  { view: "history", label: "Historial", icon: "history" },
  { view: "notifications", label: "Notificaciones", icon: "bell" },
  { view: "profile", label: "Mi perfil", icon: "user" },
];

function AppShell({
  view,
  go,
  title,
  subtitle,
  children,
  user,
}: {
  view: View;
  go: (v: View) => void;
  title: string;
  subtitle: string;
  children: ReactNode;
  user?: SessionUser;
}) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const titleEmoji: Partial<Record<View, string>> = {
    dashboard: "👋", new: "📝", tickets: "🎫", history: "🗂️", detail: "🔎",
    notifications: "🔔", profile: "👤", admin: "📊",
  };
  return (
    <div className="app-shell">
      <aside className={mobileMenu ? "sidebar open" : "sidebar"}>
        <div className="side-top">
          <Brand light />
          <button className="mobile-close" onClick={() => setMobileMenu(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="student-mini">
          <div className="avatar">{user?.name?.split(" ").map((part) => part[0]).join("").slice(0, 2) ?? "VQ"}</div>
          <div>
            <b>{user?.name ?? "Valeria Quispe"}</b>
            <small>Estudiante · {user?.program ?? "Ingeniería de Sistemas"}</small>
          </div>
        </div>
        <nav>
          {navItems.map((item, i) => (
            <button
              key={`${item.label}-${i}`}
              className={
                view === item.view
                  ? "active"
                  : ""
              }
              onClick={() => {
                go(item.view);
                setMobileMenu(false);
              }}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="support-card">
          <span>
            <Icon name="headset" />
          </span>
          <b>¿Necesitas ayuda?</b>
          <small>Revisa nuestras preguntas frecuentes.</small>
          <button onClick={() => setHelpOpen(true)}>Centro de ayuda</button>
        </div>
        <button className="logout-button" onClick={() => go("landing")}>
          <Icon name="logout" /> Cerrar sesión
        </button>
      </aside>
      {mobileMenu && (
        <button
          className="backdrop"
          onClick={() => setMobileMenu(false)}
          aria-label="Cerrar menú"
        />
      )}
      <main className="app-main">
        <header className="app-header">
          <button className="menu-button" onClick={() => setMobileMenu(true)}>
            <Icon name="menu" />
          </button>
          <div>
            <h1><span className="page-title-emoji" aria-hidden="true">{titleEmoji[view] ?? "✨"}</span>{title}</h1>
            <p>{subtitle}</p>
          </div>
          <div className="header-actions">
            <button className="icon-button" onClick={() => go("notifications")}>
              <Icon name="bell" />
            </button>
            <button className="header-profile" onClick={() => go("profile")}>
              <span className="avatar">{user?.name?.split(" ").map(part => part[0]).join("").slice(0, 2) ?? "VQ"}</span>
              <span>
                <b>{user?.name?.split(" ")[0] ?? "Valeria"}</b>
                <small>Estudiante</small>
              </span>
              <span>⌄</span>
            </button>
          </div>
        </header>
        <div className="app-content">{children}</div>
      </main>
      {helpOpen && (
        <div className="help-modal-backdrop" role="presentation" onClick={() => setHelpOpen(false)}>
          <section className="help-modal content-card" role="dialog" aria-modal="true" aria-labelledby="help-modal-title" onClick={(event) => event.stopPropagation()}>
            <div className="card-heading"><div><span className="auth-kicker">CENTRO DE AYUDA</span><h2 id="help-modal-title">¿Cómo podemos ayudarte? 💜</h2><p>Resuelve dudas rápidas o crea una solicitud para recibir atención personalizada.</p></div><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Cerrar ayuda"><Icon name="close" /></button></div>
            <div className="help-faq-list">
              <details><summary>¿Cómo registro una solicitud?</summary><p>Ingresa a “Crear solicitud”, selecciona la categoría y describe lo ocurrido. Recibirás un código para hacer seguimiento.</p></details>
              <details><summary>¿Dónde consulto el avance?</summary><p>Abre “Mis tickets” o “Notificaciones” y pulsa la solicitud para ver su estado, historial y respuesta.</p></details>
              <details><summary>¿Quién define la prioridad?</summary><p>La prioridad la evalúa el asesor de acuerdo con la información que compartas. El estudiante no necesita asignarla.</p></details>
            </div>
            <div className="help-modal-actions"><button className="btn btn-outline" onClick={() => setHelpOpen(false)}>Cerrar</button><button className="btn btn-primary" onClick={() => { setHelpOpen(false); go("new"); }}>Crear una solicitud <Icon name="arrow" size={16} /></button></div>
          </section>
        </div>
      )}
    </div>
  );
}

function Dashboard({ go, tickets, user, onOpen }: { go: (v: View) => void; tickets: Ticket[]; user?: SessionUser; onOpen?: (ticket: Ticket) => void }) {
  const resolvedCount = tickets.filter((ticket) => ticket.status === "Atendida").length;
  const stats = [
    ["Total de solicitudes", String(tickets.length), "ticket", "blue", "Registradas"],
    ["Pendientes", String(tickets.filter((ticket) => ["Recibido", "En revisión"].includes(ticket.status)).length), "clock", "orange", "Requieren atención"],
    ["En atención", String(tickets.filter((ticket) => ["En revisión", "En atención"].includes(ticket.status)).length), "headset", "cyan", "En proceso"],
    ["Atendidas", String(resolvedCount), "check", "green", tickets.length ? `${Math.round(resolvedCount / tickets.length * 100)}% del total` : "Sin solicitudes"],
  ];
  return (
    <AppShell
      view="dashboard"
      go={go}
      title={`¡Hola, ${user?.name?.split(" ")[0] ?? "estudiante"}!`}
      subtitle="Aquí tienes un resumen de tus solicitudes."
      user={user}
    >
      <div className="welcome-banner">
        <div>
          <span>{new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" }).toUpperCase()}</span>
          <h2><span className="heading-emoji" aria-hidden="true">🌟</span>¿En qué podemos ayudarte hoy, {user?.name?.split(" ")[0] ?? "Valeria"}?</h2>
          <p>Nuestro equipo está listo para resolver tus consultas académicas y administrativas.</p>
          <button className="btn btn-white dashboard-create-cta" onClick={() => go("new")} aria-label="Crear mi solicitud">
            <Icon name="plus" size={18} /> Crear mi solicitud
          </button>
          <button className="btn btn-white dashboard-secondary-action" onClick={() => go("tickets")}>
            <Icon name="ticket" size={18} /> Consultar mis tickets
          </button>
        </div>
        <div className="banner-art">
          <Icon name="headset" size={78} strokeWidth={1.2} />
          <span className="signal s1" />
          <span className="signal s2" />
          <span className="signal s3" />
        </div>
      </div>
      <div className="stats-grid">
        {stats.map(([label, value, icon, color, note]) => (
          <div className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}>
              <Icon name={icon as IconName} />
            </div>
            <div className="stat-value">{value}</div>
            <b>{label}</b>
            <small>{note}</small>
          </div>
        ))}
      </div>
      <section className="content-card">
        <div className="card-heading">
          <div>
            <h2><span className="heading-emoji" aria-hidden="true">📌</span>Solicitudes recientes</h2>
            <p>Revisa el estado de tus últimos tickets.</p>
          </div>
          <button className="text-button" onClick={() => go("tickets")}>
            Ver todas <Icon name="arrow" size={16} />
          </button>
        </div>
        <TicketTable rows={tickets.slice(0, 4)} go={go} onOpen={onOpen} />
      </section>
      <div className="dashboard-bottom">
        <div className="tip-card">
          <div className="tip-icon">
            <Icon name="spark" />
          </div>
          <div>
            <span>CONSEJO IDAT</span>
            <h3>Describe tu solicitud con claridad</h3>
            <p>Incluye fechas, cursos y capturas. Así podremos ayudarte mucho más rápido.</p>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function TicketTable({
  rows,
  go,
  admin = false,
  onManage,
  onOpen,
  emptyText,
}: {
  rows: Ticket[];
  go: (v: View) => void;
  admin?: boolean;
  onManage?: (code: string) => void;
  onOpen?: (ticket: Ticket) => void;
  emptyText?: string;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Código</th>
            {admin && <th>Estudiante</th>}
            <th>Asunto</th>
            <th>Categoría</th>
            <th>Fecha</th>
            <th>Prioridad</th>
            <th>Estado</th>
            {admin && <th>Asesor</th>}
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((ticket, i) => (
            <tr key={ticket.code}>
              <td>
                <b className="ticket-code">{ticket.code}</b>
              </td>
              {admin && (
                <td>
                  <div className="student-cell">
                    <span>{["VQ", "JM", "AR", "LC", "FS"][i]}</span>
                    {
                      [
                        "Valeria Quispe",
                        "Jorge Muñoz",
                        "Ana Rojas",
                        "Luis Castro",
                        "Fiorella Soto",
                      ][i]
                    }
                  </div>
                </td>
              )}
              <td>
                <b>{ticket.subject}</b>
              </td>
              <td>{ticket.category}</td>
              <td>{ticket.date}</td>
              <td>
                {ticket.priority === "Pendiente de evaluación"
                  ? <span className="priority">Pendiente de evaluación</span>
                  : <Priority value={ticket.priority} />}
              </td>
              <td>
                <Status value={ticket.status} />
              </td>
              {admin && (
                <td>
                  {ticket.advisor ?? (i === 1
                    ? "Sin asignar"
                    : ["María Paredes", "—", "Carlos León", "Ana Torres", "María Paredes"][i])}
                </td>
              )}
              <td>
                <button className="row-action" onClick={() => admin ? onManage?.(ticket.code) : (onOpen ? onOpen(ticket) : go("detail"))}>
                  <span>{admin ? "Gestionar" : "Ver detalle"}</span>
                  <Icon name="chevron" size={17} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && <p className="empty-state" role="status">{emptyText ?? "Todavía no tienes solicitudes registradas. Selecciona “Crear mi solicitud” para registrar tu primer ticket."}</p>}
    </div>
  );
}

function NewTicket({ go, onCreate, onViewCreated, user }: { go: (v: View) => void; onCreate: (ticket: Ticket) => void; onViewCreated?: (code: string) => void; user: SessionUser }) {
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("");
  const [createdCode, setCreatedCode] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [availableCategories] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("idat-admin-categories") || "[]") as Array<string | { name?: string }>;
      const names = saved.map((item) => typeof item === "string" ? item : item.name ?? "").filter(Boolean);
      return names.length ? names : ["Académico", "Administrativo", "Pagos y matrícula", "Plataforma EVA", "Soporte técnico", "Otros"];
    } catch { return ["Académico", "Administrativo", "Pagos y matrícula", "Plataforma EVA", "Soporte técnico", "Otros"]; }
  });
  if (submitted)
    return (
      <AppShell
        view="new"
        go={go}
        title="Crear solicitud"
        subtitle="Cuéntanos qué necesitas y te ayudaremos."
        user={user}
      >
        <div className="success-panel">
          <div className="success-rings">
            <div>
              <Icon name="check" size={44} strokeWidth={2.4} />
            </div>
          </div>
          <span className="success-kicker">SOLICITUD REGISTRADA</span>
          <h2>¡Recibimos tu solicitud!</h2>
          <p>
            Tu caso fue registrado correctamente. Guarda tu código y consulta aquí el avance de tu solicitud.
          </p>
          <div className="ticket-receipt">
            <small>CÓDIGO DE SEGUIMIENTO</small>
            <strong>{createdCode}</strong>
            <small>Registrado el {createdAt} · Estado inicial: Recibido</small>
            <button onClick={async () => { try { await copyTextToClipboard(createdCode); setCopyFeedback(true); window.setTimeout(() => setCopyFeedback(false), 2200); } catch { window.alert("No se pudo copiar el código en este navegador."); } }}>
              {copyFeedback ? "¡Código copiado!" : "Copiar código"}
            </button>
          </div>
          <div className="success-info">
            <Icon name="clock" />
            <span>
              <b>Tiempo estimado de respuesta</b>
              <small>Entre 24 y 48 horas hábiles</small>
            </span>
          </div>
          <div className="success-actions">
            <button className="btn btn-primary" onClick={() => onViewCreated?.(createdCode)}>
              Ver mi solicitud <Icon name="arrow" size={17} />
            </button>
            <button className="btn btn-outline" onClick={() => go("dashboard")}>Volver al dashboard</button>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSubmitted(false);
                window.scrollTo(0, 0);
              }}
            >
              Crear otra solicitud
            </button>
          </div>
        </div>
      </AppShell>
    );
  return (
    <AppShell
      view="new"
      go={go}
      title="Crear una solicitud"
      subtitle="Completa la información para que podamos ayudarte mejor."
      user={user}
    >
      <div className="form-layout">
        <form
          className="ticket-form content-card"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            const now = new Date();
            const code = `IDT-${now.getFullYear()}-${String(Date.now()).slice(-5)}`;
            const created = now.toLocaleString("es-PE");
            const files = Array.from((form.elements.namedItem("attachments") as HTMLInputElement | null)?.files ?? []);
            if (files.reduce((total, file) => total + file.size, 0) > 2 * 1024 * 1024) {
              window.alert("El peso total de las evidencias no puede superar 2 MB en esta versión de demostración.");
              return;
            }
            let attachments: { name: string; dataUrl: string }[] = [];
            try {
              attachments = await Promise.all(files.map(file => new Promise<{ name: string; dataUrl: string }>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve({ name: file.name, dataUrl: String(reader.result) });
                reader.onerror = () => reject(new Error("No se pudo leer el archivo adjunto."));
                reader.readAsDataURL(file);
              })));
            } catch {
              window.alert("No se pudieron leer las evidencias seleccionadas. Intenta nuevamente.");
              return;
            }
            const category = String(data.get("category"));
            const area = category === "Académico" ? "Coordinación Académica" : category === "Administrativo" || category === "Pagos y matrícula" ? "Área Administrativa" : "Soporte técnico";
            onCreate({ code, subject: String(data.get("subject")).trim(), category, description: String(data.get("description")).trim(), date: now.toLocaleDateString("es-PE"), createdAt: created, updatedAt: created, updatedAtEpoch: now.getTime(), area, nextStep: "El equipo encargado revisará tu solicitud. Puedes consultar aquí las actualizaciones.", attachmentNames: files.map(file => file.name), attachments, priority: "Pendiente de evaluación", status: "Recibido", student: user.name, studentEmail: user.email, history: [{ date: created, action: "Solicitud registrada", by: user.name }] });
            setCreatedCode(code); setCreatedAt(created); setSubmitted(true); window.scrollTo(0, 0);
          }}
        >
          <div className="form-section-heading">
            <span>1</span>
            <div>
              <h2><span className="heading-emoji" aria-hidden="true">🎓</span>Datos del estudiante</h2>
              <p>Verifica que tus datos sean correctos.</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Nombre del estudiante
              <input value={user.name} readOnly />
            </label>
            <label>
              Código de estudiante
              <input value={user.studentCode ?? "Pendiente de asignación"} readOnly />
            </label>
            <label className="wide">
              Correo institucional
              <input value={user.email} readOnly />
            </label>
          </div>
          <hr />
          <div className="form-section-heading">
            <span>2</span>
            <div>
              <h2><span className="heading-emoji" aria-hidden="true">✍️</span>Cuéntanos sobre tu solicitud</h2>
              <p>Mientras más detalles incluyas, mejor podremos orientarte.</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Categoría
              <select name="category" required value={category} onChange={e => setCategory(e.target.value)} aria-describedby="category-help">
                <option value="" disabled>
                  Selecciona una categoría
                </option>
                {availableCategories.map((item) => <option key={item}>{item}</option>)}
              </select>
              <small id="category-help" className="field-help">{category === "Académico" ? "Consultas sobre cursos, notas, evaluaciones, docentes u horarios." : category === "Administrativo" ? "Constancias, certificados, actualización de datos y trámites institucionales." : category === "Pagos y matrícula" ? "Matrícula, cuotas, comprobantes, pagos y validaciones económicas." : category === "Plataforma EVA" ? "Dificultades para ingresar, visualizar cursos o utilizar las herramientas de EVA." : category === "Soporte técnico" ? "Errores técnicos, fallas del equipo, navegador o problemas de acceso." : category === "Otros" ? "Consultas generales que no correspondan a las categorías anteriores." : "Selecciona una categoría para conocer qué tipo de consultas atiende cada área."}</small>
            </label>
            <label className="wide">
              Asunto
              <input name="subject" placeholder="Ej. No puedo visualizar mi nota final" required />
            </label>
            <label className="wide">
              Descripción detallada
              <textarea
                name="description"
                placeholder="Describe tu problema indicando qué ocurrió, desde cuándo sucede y qué solución necesitas. Si es posible, agrega información que ayude a comprender tu caso."
                maxLength={1000}
                minLength={20}
                required
              />
              <small className="field-help">Incluye qué ocurrió, desde cuándo sucede, qué intentaste hacer y qué necesitas. Mínimo 20 caracteres · Máximo 1000.</small>
            </label>
            <label className="wide">
              Archivos adjuntos <small>(opcional)</small>
              <div className="drop-zone">
                <Icon name="paperclip" size={24} />
                <b>
                  Arrastra tus archivos aquí o <span>selecciónalos</span>
                </b>
                <small>PNG, JPG o PDF · Máximo 2 MB en total</small>
                <input name="attachments" type="file" multiple accept=".png,.jpg,.jpeg,.pdf" />
              </div>
            </label>
          </div>
          <div className="form-footer">
            <span>
              <Icon name="shield" size={17} /> Tus datos están protegidos
            </span>
            <button className="btn btn-primary btn-lg">
              Enviar solicitud <Icon name="send" size={18} />
            </button>
          </div>
        </form>
        <aside className="form-help">
          <div className="help-icon">
            <Icon name="spark" />
          </div>
          <h3><span className="heading-emoji" aria-hidden="true">✅</span>Antes de enviar</h3>
          <ul>
            <li>
              <Icon name="check" /> Elige la categoría correcta.
            </li>
            <li>
              <Icon name="check" /> Describe el problema con detalle.
            </li>
            <li>
              <Icon name="check" /> Adjunta evidencia si la tienes.
            </li>
          </ul>
          <div className="help-separator" />
          <b>¿Cómo se define la prioridad?</b>
          <p>Un asesor revisará tu solicitud y determinará si es baja, media, alta o una emergencia, según la situación que describas.</p>
        </aside>
      </div>
    </AppShell>
  );
}

function Tickets({ go, tickets, user, onOpen, historyOnly = false }: { go: (v: View) => void; tickets: Ticket[]; user: SessionUser; onOpen: (ticket: Ticket) => void; historyOnly?: boolean }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Todos los estados");
  const [category, setCategory] = useState("Todas las categorías");
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const categories = Array.from(new Set(tickets.map((ticket) => ticket.category))).sort();
  const filtered = useMemo(() => tickets.filter((ticket) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = !normalizedQuery || `${ticket.code} ${ticket.subject} ${ticket.category}`.toLowerCase().includes(normalizedQuery);
    const matchesStatus = status === "Todos los estados" || ticket.status === status;
    const matchesCategory = category === "Todas las categorías" || ticket.category === category;
    const matchesHistory = !historyOnly || ["Atendida", "Derivada"].includes(ticket.status);
    return matchesQuery && matchesStatus && matchesCategory && matchesHistory;
  }), [tickets, query, status, category, historyOnly]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  const clearFilters = () => { setQuery(""); setStatus("Todos los estados"); setCategory("Todas las categorías"); setPage(1); };
  return (
    <AppShell view={historyOnly ? "history" : "tickets"} go={go} title={historyOnly ? "Historial de solicitudes" : "Mis tickets"} subtitle={historyOnly ? "Consulta tus solicitudes derivadas y atendidas." : "Consulta y da seguimiento a todas tus solicitudes."} user={user}>
      <div className="page-actions">
        <div className="mini-summary">
          <b>{tickets.length}</b><span>Solicitudes totales</span><i />
          <b>{tickets.filter((ticket) => ["En revisión", "En atención"].includes(ticket.status)).length}</b><span>En proceso</span>
        </div>
        {!historyOnly && <button className="btn btn-primary" onClick={() => go("new")}><Icon name="plus" size={18} /> Nueva solicitud</button>}
      </div>
      <section className="content-card">
        <div className="filters">
          <div className="search-input"><Icon name="search" size={19} /><input placeholder="Buscar por código o asunto..." value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} /></div>
          <select aria-label="Filtrar por categoría" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}>
            <option>Todas las categorías</option>{categories.map((item) => <option key={item}>{item}</option>)}
          </select>
          <select aria-label="Filtrar por estado" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}>
            <option>Todos los estados</option>{(historyOnly ? ["Atendida", "Derivada"] : ["Recibido", "En revisión", "En atención", "Atendida", "Derivada"]).map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        <div className="result-meta"><span>Mostrando <b>{visibleRows.length}</b> de {filtered.length} solicitudes</span><button onClick={clearFilters}><Icon name="filter" size={16} /> Limpiar filtros</button></div>
        <TicketTable rows={visibleRows} go={go} onOpen={onOpen} emptyText={historyOnly ? "Todavía no tienes solicitudes atendidas o derivadas." : undefined} />
        {pageCount > 1 && <div className="pagination" aria-label="Paginación de solicitudes">
          <button disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} aria-label="Página anterior">←</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} className={page === number ? "active" : ""} aria-current={page === number ? "page" : undefined} onClick={() => setPage(number)}>{number}</button>)}
          <button disabled={page === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} aria-label="Página siguiente">→</button>
        </div>}
      </section>
    </AppShell>
  );
}

function TicketDetail({ go, ticket, user, onUpdateTicket }: { go: (v: View) => void; ticket: Ticket | null; user: SessionUser; onUpdateTicket: (code: string, changes: Partial<Ticket>, action: string) => void }) {
  const [message, setMessage] = useState("");
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copiar código");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const steps = [
    ["Recibido", "Hemos registrado correctamente tu solicitud."],
    ["En revisión", "El equipo encargado está evaluando tu caso."],
    ["En atención", "El equipo está trabajando en una solución."],
    ["Derivada", "Tu solicitud fue enviada al área correspondiente."],
    ["Atendida", "Ya se brindó una respuesta a tu solicitud."],
  ];
  const activeIndex = Math.max(0, steps.findIndex(([label]) => label === ticket?.status));
  const copyCode = async () => {
    if (!ticket) return;
    try {
      await copyTextToClipboard(ticket.code);
      setCopyLabel("¡Código copiado!");
    } catch {
      setCopyLabel("No se pudo copiar");
    }
    window.setTimeout(() => setCopyLabel("Copiar código"), 2200);
  };
  const sendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ticket || sending || (!message.trim() && !pendingFile)) return;
    setSending(true);
    try {
      let attachment: TicketMessage["attachment"];
      if (pendingFile) {
        if (pendingFile.size > 1024 * 1024) {
          window.alert("El archivo adjunto no puede superar 1 MB en esta versión de demostración.");
          return;
        }
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
          reader.readAsDataURL(pendingFile);
        });
        attachment = { name: pendingFile.name, dataUrl };
      }
      const time = new Date().toLocaleString("es-PE");
      const newMessage: TicketMessage = { sender: "student", text: message.trim(), time, ...(attachment ? { attachment } : {}) };
      onUpdateTicket(ticket.code, { messages: [...(ticket.messages ?? []), newMessage] }, "Nuevo mensaje enviado por el estudiante");
      setMessage("");
      setPendingFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch {
      window.alert("No se pudo adjuntar el archivo. Inténtalo nuevamente.");
    } finally {
      setSending(false);
    }
  };
  if (!ticket) return <AppShell view="detail" go={go} title="Detalle de solicitud" subtitle="Selecciona un ticket para consultar su avance." user={user}><button className="btn btn-primary" onClick={() => go("tickets")}>Consultar mis tickets</button></AppShell>;
  const conversation = ticket.messages ?? [];
  return (
    <AppShell view="detail" go={go} title="Detalle de solicitud" subtitle="Consulta el avance y conversa con tu asesor." user={user}>
      <button className="back-to-list" onClick={() => go("tickets")}>← Volver a mis tickets</button>
      <div className="detail-header content-card">
        <div>
          <div className="detail-code"><span>{ticket.code}</span><Status value={ticket.status} /></div>
          <h2>{ticket.subject}</h2>
          <p>Registrado el {ticket.createdAt ?? ticket.date} · Última actualización: {ticket.updatedAt ?? ticket.date}</p>
        </div>
        <button className="more-button" onClick={copyCode} title="Copiar código de seguimiento">{copyLabel}</button>
        <div className="detail-facts">
          <div><small>CATEGORÍA</small><b>{ticket.category}</b></div>
          <div><small>PRIORIDAD</small>{ticket.priority === "Pendiente de evaluación" ? <b>Pendiente de evaluación</b> : <Priority value={ticket.priority} />}</div>
          <div><small>ASESOR RESPONSABLE</small><span className="advisor"><i>{(ticket.advisor ?? "Por asignar").split(" ").map((part) => part[0]).join("").slice(0, 2)}</i><b>{ticket.advisor ?? "Por asignar"}</b></span></div>
          <div><small>ÁREA RESPONSABLE</small><b>{ticket.area ?? "Por asignar"}</b></div>
        </div>
      </div>
      <div className="detail-layout">
        <div>
          <section className="content-card progress-card">
            <div className="card-heading"><div><h2><span className="heading-emoji" aria-hidden="true">📈</span>Progreso de tu solicitud</h2><p>{ticket.nextStep ?? "Consulta aquí las actualizaciones de tu solicitud."}</p></div><span className="progress-percent">{Math.round((activeIndex + 1) / steps.length * 100)}% del proceso</span></div>
            <div className="timeline">{steps.map(([step, description], index) => <div className={`timeline-step ${index <= activeIndex ? "done" : ""} ${index === activeIndex ? "current" : ""}`} key={step}><span>{index < activeIndex ? <Icon name="check" size={15} /> : index + 1}</span><b>{step}</b><small>{index <= activeIndex ? (index === activeIndex ? (ticket.updatedAt ?? ticket.date) : "Etapa completada") : "Pendiente"}</small><small className="timeline-description">{description}</small></div>)}</div>
          </section>
          {(ticket.attachmentNames?.length ?? 0) > 0 && <section className="content-card attachment-list"><h3>📎 Evidencias adjuntas</h3>{ticket.attachments?.length ? ticket.attachments.map((file) => <p key={file.name}><Icon name="paperclip" size={16} /> <a href={file.dataUrl} download={file.name}>{file.name} · Descargar</a></p>) : ticket.attachmentNames?.map((name) => <p key={name}><Icon name="paperclip" size={16} /> {name}</p>)}</section>}
          <section className="content-card conversation">
            <div className="card-heading"><div><h2><span className="heading-emoji" aria-hidden="true">💬</span>Conversación</h2><p>Los mensajes quedan guardados en el historial de esta solicitud.</p></div></div>
            <div className="message student-message"><div className="message-avatar">{user.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div><div><div className="message-meta"><b>Tú</b><span>{ticket.createdAt ?? ticket.date}</span></div><div className="message-bubble">{ticket.description || "No se añadió una descripción."}</div>{ticket.attachments?.map((file) => <div className="attachment" key={file.name}><Icon name="paperclip" size={16} /><span><b>{file.name}</b><small>Evidencia adjunta</small></span><a href={file.dataUrl} download={file.name}>Descargar</a></div>)}</div></div>
            {ticket.response && !conversation.some((item) => item.sender === "advisor" && item.text === ticket.response) && <div className="message advisor-message"><div className="message-avatar">AS</div><div><div className="message-meta"><b>{ticket.advisor ?? "Asesor IDAT"}</b><span>{ticket.updatedAt ?? ticket.date}</span></div><div className="message-bubble">{ticket.response}</div></div></div>}
            {conversation.map((item, index) => <div className={`message ${item.sender === "advisor" ? "advisor-message" : "student-message"} compact`} key={`${ticket.code}-message-${index}`}><div className="message-avatar">{item.sender === "advisor" ? "AS" : user.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div><div><div className="message-meta"><b>{item.sender === "advisor" ? (ticket.advisor ?? "Asesor IDAT") : user.name}</b><span>{item.time}</span></div>{item.text && <div className="message-bubble">{item.text}</div>}{item.attachment && <div className="attachment"><Icon name="paperclip" size={16} /><span><b>{item.attachment.name}</b><small>Archivo adjunto</small></span><a href={item.attachment.dataUrl} download={item.attachment.name}>Descargar</a></div>}</div></div>)}
            <form className="reply-box" onSubmit={sendMessage}>
              <textarea placeholder="Escribe un mensaje para tu asesor..." value={message} onChange={(event) => setMessage(event.target.value)} aria-label="Mensaje para el asesor" />
              {pendingFile && <div className="pending-attachment">📎 {pendingFile.name} <button type="button" onClick={() => { setPendingFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }} aria-label="Quitar archivo adjunto">×</button></div>}
              <input ref={fileInputRef} hidden type="file" accept=".png,.jpg,.jpeg,.pdf" onChange={(event) => setPendingFile(event.target.files?.[0] ?? null)} />
              <div><button type="button" className="attach-button" onClick={() => fileInputRef.current?.click()}><Icon name="paperclip" size={18} /> Adjuntar archivo</button><button className="btn btn-primary" disabled={sending || (!message.trim() && !pendingFile)}>{sending ? "Enviando..." : "Enviar mensaje"} <Icon name="send" size={16} /></button></div>
            </form>
          </section>
        </div>
        <aside>
          <div className="side-info-card"><h3><span className="heading-emoji" aria-hidden="true">📋</span>Resumen del caso</h3><div><small>Categoría</small><b>{ticket.category}</b></div><div><small>Fecha de registro</small><b>{ticket.date}</b></div><div><small>Estudiante</small><b>{ticket.student ?? user.name}</b></div><div><small>Área responsable</small><b>{ticket.area ?? "Por asignar"}</b></div></div>
          <div className="solution-card"><div><Icon name="shield" /></div><h3>¿Tu caso ya fue resuelto?</h3><p>{ticket.status === "Atendida" ? "Confirma que la respuesta del equipo resolvió tu consulta." : "Esta opción estará disponible cuando el asesor marque la solicitud como atendida."}</p><button className="btn btn-outline" disabled={ticket.status !== "Atendida" || Boolean(ticket.studentConfirmed)} onClick={() => onUpdateTicket(ticket.code, { studentConfirmed: true }, "El estudiante confirmó que la solicitud fue resuelta")}>{ticket.studentConfirmed ? "✅ Solución confirmada" : "Confirmar solución"}</button></div>
        </aside>
      </div>
    </AppShell>
  );
}

function Notifications({ go, tickets, user, onOpen }: { go: (v: View) => void; tickets: Ticket[]; user: SessionUser; onOpen: (ticket: Ticket) => void }) {
  const storageKey = `idat-read-notifications-${user.email}`;
  const [readKeys, setReadKeys] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(storageKey) || "[]") as string[]; }
    catch { return []; }
  });
  const items = tickets.map((ticket) => {
    const revision = String(ticket.updatedAtEpoch ?? ticket.updatedAt ?? ticket.createdAt ?? ticket.date);
    const readKey = `${ticket.code}:${revision}`;
    return {
      ticket,
      readKey,
      title: (ticket.history?.[ticket.history.length - 1]?.action ?? "").toLowerCase().includes("respuesta") ? "Nueva respuesta del asesor" : (ticket.history?.[ticket.history.length - 1]?.action ?? "").toLowerCase().includes("mensaje") ? "Actividad en la conversación" : ticket.status === "Derivada" ? "Solicitud derivada" : ticket.status === "Atendida" ? "Solicitud atendida" : ticket.status === "Recibido" ? "Solicitud registrada" : "Actualización de solicitud",
      text: `${ticket.code} · ${ticket.subject} · Estado actual: ${ticket.status}.`,
      time: ticket.updatedAt ?? ticket.createdAt ?? ticket.date,
      sortValue: ticket.updatedAtEpoch ?? 0,
      unread: !readKeys.includes(readKey),
    };
  }).sort((a, b) => b.sortValue - a.sortValue);
  const persistReadKeys = (next: string[]) => {
    setReadKeys(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  };
  const markAllRead = () => persistReadKeys([...new Set([...readKeys, ...items.map((item) => item.readKey)])]);
  return (
    <AppShell view="notifications" go={go} title="Notificaciones" subtitle="Mantente al día con el avance de tus solicitudes." user={user}>
      <div className="page-actions"><div className="tabs"><span className="notification-count">{items.length} actualizaciones</span><span className="notification-count">{items.filter((item) => item.unread).length} sin leer</span></div><button className="text-button" onClick={markAllRead} disabled={!items.some((item) => item.unread)}><Icon name="check" size={16} /> Marcar todas como leídas</button></div>
      <section className="content-card notification-list">
        {items.length === 0 ? <p className="empty-state">Todavía no tienes notificaciones. Cuando registres una solicitud o el asesor la actualice, aparecerá aquí.</p> : items.map(({ ticket, title, text, time, unread, readKey }) => <button className={unread ? "notification unread" : "notification"} key={readKey} onClick={() => { if (unread) persistReadKeys([...new Set([...readKeys, readKey])]); onOpen(ticket); }}><span className={`notification-icon ${ticket.status === "Atendida" ? "green" : ticket.status === "Derivada" ? "purple" : "blue"}`}><Icon name={ticket.status === "Atendida" ? "check" : ticket.status === "Derivada" ? "arrow" : "ticket"} /></span><span className="notification-copy"><b>{title}</b><small>{text}</small><em>{time}</em></span>{unread && <i className="unread-dot" />}<Icon name="chevron" /></button>)}
      </section>
    </AppShell>
  );
}

function Profile({ go, user }: { go: (v: View) => void; user: SessionUser }) {
  const preferenceKey = `idat-profile-prefs-${user.email}`;
  const [preferences, setPreferences] = useState(() => {
    try { return JSON.parse(localStorage.getItem(preferenceKey) || '{"email":true,"reminders":true}') as { email: boolean; reminders: boolean }; }
    catch { return { email: true, reminders: true }; }
  });
  const [editInfoOpen, setEditInfoOpen] = useState(false);
  const initials = user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const updatePreference = (key: "email" | "reminders", value: boolean) => {
    const next = { ...preferences, [key]: value };
    setPreferences(next);
    localStorage.setItem(preferenceKey, JSON.stringify(next));
  };
  return (
    <AppShell view="profile" go={go} title="Mi perfil" subtitle="Consulta tu información y administra tus preferencias." user={user}>
      <div className="profile-grid">
        <aside className="content-card profile-summary"><div className="profile-photo">{initials}<button type="button" onClick={() => setEditInfoOpen(true)} aria-label="Consultar edición de perfil">✎</button></div><h2>{user.name}</h2><p>{user.program}</p><span className="student-status"><i /> Cuenta de demostración</span><hr /><div><small>CÓDIGO DE ESTUDIANTE</small><b>{user.studentCode ?? "No asignado"}</b></div><div><small>SEDE</small><b>{user.campus ?? "No especificada"}</b></div><div><small>PERIODO</small><b>Información de demostración</b></div></aside>
        <div className="content-card profile-form">
          <div className="card-heading"><div><h2>Información personal</h2><p>Datos de la cuenta con la que iniciaste sesión.</p></div><button className="btn btn-outline" onClick={() => setEditInfoOpen(true)}>Editar datos</button></div>
          <div className="form-grid"><label>Nombre completo<input value={user.name} readOnly /></label><label>Programa académico<input value={user.program} readOnly /></label><label className="wide">Correo institucional<input value={user.email} readOnly /></label></div>
          <hr />
          <div className="card-heading"><div><h2>Preferencias de notificación</h2><p>Estas opciones se guardan en este navegador para la demostración.</p></div></div>
          <div className="preference"><span><b>Notificaciones por correo</b><small>Preferencia para recibir actualizaciones de tus tickets.</small></span><label className="switch"><input type="checkbox" checked={preferences.email} onChange={(event) => updatePreference("email", event.target.checked)} /><i /></label></div>
          <div className="preference"><span><b>Recordatorios de seguimiento</b><small>Mostrar recordatorios cuando haya novedades.</small></span><label className="switch"><input type="checkbox" checked={preferences.reminders} onChange={(event) => updatePreference("reminders", event.target.checked)} /><i /></label></div>
        </div>
      </div>
      {editInfoOpen && <div className="help-modal-backdrop" role="presentation" onClick={() => setEditInfoOpen(false)}><section className="help-modal content-card" role="dialog" aria-modal="true" aria-labelledby="profile-edit-title" onClick={(event) => event.stopPropagation()}><div className="card-heading"><div><span className="auth-kicker">DATOS INSTITUCIONALES</span><h2 id="profile-edit-title">Solicitud de actualización</h2></div><button className="icon-button" onClick={() => setEditInfoOpen(false)} aria-label="Cerrar"><Icon name="close" /></button></div><p>En esta versión de demostración, los datos institucionales son de solo lectura. Para solicitar una corrección, registra un ticket en la categoría <b>Administrativo</b> y describe qué información debe actualizarse.</p><div className="help-modal-actions"><button className="btn btn-outline" onClick={() => setEditInfoOpen(false)}>Cerrar</button><button className="btn btn-primary" onClick={() => { setEditInfoOpen(false); go("new"); }}>Crear solicitud <Icon name="arrow" size={16} /></button></div></section></div>}
    </AppShell>
  );
}

function Admin({
  go,
  tickets,
  setTickets,
}: {
  go: (v: View) => void;
  tickets: Ticket[];
  setTickets: React.Dispatch<React.SetStateAction<Ticket[]>>;
}) {
  const [filter, setFilter] = useState("Todos");
  const [adminSection, setAdminSection] = useState("Resumen");
  const [searchTerm, setSearchTerm] = useState("");
  const [newAdvisor, setNewAdvisor] = useState("");
  const [newAdvisorArea, setNewAdvisorArea] = useState("Académico");
  const [advisors, setAdvisors] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("idat-admin-advisors") || "null"); if (Array.isArray(saved)) return saved as { name: string; area: string }[]; } catch { /* use defaults */ }
    return [{ name: "María Paredes", area: "Académico" }, { name: "Carlos León", area: "Soporte técnico" }, { name: "Ana Torres", area: "Administrativo" }, { name: "Luis Castro", area: "Matrícula y pagos" }];
  });
  const [categories, setCategories] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem("idat-admin-categories") || "null"); if (Array.isArray(saved)) return saved as { name: string; description: string }[]; } catch { /* use defaults */ }
    return [{ name: "Académico", description: "Notas, cursos y evaluaciones" }, { name: "Administrativo", description: "Constancias y datos personales" }, { name: "Pagos y matrícula", description: "Pagos, cuotas y matrícula" }, { name: "Plataforma EVA", description: "Acceso y problemas de plataforma" }, { name: "Soporte técnico", description: "Problemas técnicos y equipos" }, { name: "Otros", description: "Consultas generales" }];
  });
  const [newCategory, setNewCategory] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const selectedTicket = tickets.find((ticket) => ticket.code === selectedCode) ?? null;
  useEffect(() => { localStorage.setItem("idat-admin-advisors", JSON.stringify(advisors)); }, [advisors]);
  useEffect(() => { localStorage.setItem("idat-admin-categories", JSON.stringify(categories)); }, [categories]);

  const updateTicket = (code: string, changes: Partial<Ticket>) => {
    const now = new Date();
    const time = now.toLocaleString("es-PE");
    setTickets((current) => current.map((ticket) => ticket.code === code ? {
      ...ticket, ...changes, updatedAt: time, updatedAtEpoch: now.getTime(),
      nextStep: changes.status === "Atendida" ? "Tu solicitud ya cuenta con una respuesta. Revisa las observaciones del asesor." : changes.status === "Derivada" ? "Tu solicitud fue enviada al área responsable. Espera una actualización." : ticket.nextStep,
      history: [...(ticket.history ?? []), { date: time, action: "Actualización realizada desde administración", by: "Administración" }],
    } : ticket));
  };

  const rows = tickets.filter((ticket) => {
    const matchesFilter = filter === "Todos" || ticket.status === filter || ticket.priority === filter;
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = !query || [
      ticket.code, ticket.subject, ticket.category, ticket.advisor ?? "",
    ].some((value) => value.toLowerCase().includes(query));
    return matchesFilter && matchesSearch;
  });

  const addAdvisor = () => {
    const name = newAdvisor.trim();
    if (!name || advisors.some((advisor) => advisor.name.toLowerCase() === name.toLowerCase())) return;
    setAdvisors((current) => [...current, { name, area: newAdvisorArea }]);
    setNewAdvisor("");
  };

  const addCategory = () => {
    const name = newCategory.trim();
    if (!name || categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) return;
    setCategories((current) => [...current, { name, description: "Nueva categoría de atención" }]);
    setNewCategory("");
  };

  const exportTickets = () => {
    const header = ["Código", "Asunto", "Categoría", "Fecha", "Prioridad", "Estado", "Asesor"];
    const csvRows = tickets.map((ticket) => [
      ticket.code, ticket.subject, ticket.category, ticket.date,
      ticket.priority, ticket.status, ticket.advisor ?? "Sin asignar",
    ]);
    const csv = [header, ...csvRows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "reporte-idat-te-acompana.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Brand light />
        <div className="admin-label">PANEL DE GESTIÓN</div>
        <nav>
          {[
            ["Resumen", "home"],
            ["Solicitudes", "ticket"],
            ["Asesores", "users"],
            ["Áreas y categorías", "book"],
            ["Reportes", "history"],
            ["Configuración", "settings"],
          ].map(([label, icon]) => (
            <button
              key={label}
              className={adminSection === label ? "active" : ""}
              onClick={() => setAdminSection(label)}
            >
              <Icon name={icon as IconName} /> {label}
              {label === "Solicitudes" && <span>{tickets.filter((t) => t.status !== "Atendida").length}</span>}
            </button>
          ))}
        </nav>
        <button className="student-return" onClick={() => go("landing")}>
          <Icon name="logout" />
          <span>
            <b>Cerrar sesión</b>
            <small>Salir del sistema</small>
          </span>
        </button>
        <div className="admin-user">
          <span>CL</span>
          <div>
            <b>Carlos León</b>
            <small>Administrador</small>
          </div>
          <Icon name="chevron" />
        </div>
      </aside>
      <main className="admin-main">
        <header>
          <div>
            <h1><span className="heading-emoji" aria-hidden="true">📊</span>Panel de gestión</h1>
            <p>{new Date().toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
          </div>
          <div className="header-actions" style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <input
              aria-label="Buscar solicitudes"
              placeholder="Buscar ticket..."
              value={searchTerm}
              onChange={(event) => { setSearchTerm(event.target.value); setAdminSection("Solicitudes"); }}
              style={{ maxWidth: 190, padding: "10px 12px", border: "1px solid #d7e2ec", borderRadius: 10 }}
            />
            <button className="icon-button" title="Ver solicitudes pendientes" onClick={() => { setFilter("Recibido"); setAdminSection("Solicitudes"); }}>
              <Icon name="bell" />
            </button>
          </div>
        </header>
        <div className="admin-content">
          {adminSection === "Resumen" && (
            <>
              <div className="admin-welcome">
                <div>
                  <span>RESUMEN GENERAL</span>
                  <h2><span className="heading-emoji" aria-hidden="true">🌤️</span>Panel general de administración</h2>
                  <p>
                    Hay <b>{tickets.filter((ticket) => ticket.status !== "Atendida").length} solicitudes</b> que necesitan atención hoy.
                  </p>
                </div>
                <button className="btn btn-white" onClick={() => setAdminSection("Asesores")}>
                  <Icon name="users" /> Gestionar asesores
                </button>
              </div>
              <div className="admin-stats">
                {[
                  ["Total recibidos", String(tickets.length), "Tickets registrados", "ticket", "blue"],
                  ["Pendientes", String(tickets.filter((t) => ["Recibido", "En revisión"].includes(t.status)).length), "Por revisar", "clock", "orange"],
                  ["En atención", String(tickets.filter((t) => t.status === "En atención").length), "En proceso", "headset", "cyan"],
                  ["Solucionados", String(tickets.filter((t) => t.status === "Atendida").length), "Casos cerrados", "check", "green"],
                  ["Urgentes", String(tickets.filter((t) => t.priority === "Urgente").length), "Revisar primero", "spark", "red"],
                ].map(([label, val, note, icon, color]) => (
                  <div key={label}>
                    <span className={`stat-icon ${color}`}>
                      <Icon name={icon as IconName} />
                    </span>
                    <small>{label}</small>
                    <strong>{val}</strong>
                    <em>{note}</em>
                  </div>
                ))}
              </div>
              <section className="content-card admin-table-card">
                <div className="card-heading">
                  <div>
                    <h2><span className="heading-emoji" aria-hidden="true">🎫</span>Gestión de solicitudes</h2>
                    <p>Supervisa y asigna los casos; el asesor evalúa su prioridad.</p>
                  </div>
                  <button className="btn btn-outline" onClick={() => setAdminSection("Solicitudes")}>
                    <Icon name="filter" size={17} /> Ver filtros de solicitudes
                  </button>
                </div>
                <div className="admin-tabs">
                  {["Todos", "Recibido", "En revisión", "En atención", "Urgente", "Atendida", "Derivada"].map((x) => (
                    <button
                      className={filter === x ? "active" : ""}
                      onClick={() => setFilter(x)}
                      key={x}
                    >
                      {x}
                      {x === "Recibido" && <span>{tickets.filter((ticket) => ticket.status === "Recibido").length}</span>}
                    </button>
                  ))}
                </div>
                <TicketTable
                  rows={rows}
                  go={go}
                  admin
                  onManage={setSelectedCode}
                />
              </section>
            </>
          )}

          {adminSection === "Solicitudes" && (
            <section className="content-card admin-table-card">
              <div className="card-heading">
                <div>
                  <h2><span className="heading-emoji" aria-hidden="true">📂</span>Todas las solicitudes</h2>
                  <p>Revisa, evalúa y asigna los tickets registrados.</p>
                </div>
                <button className="btn btn-outline" onClick={exportTickets}>Exportar CSV</button>
              </div>
              <div className="admin-tabs">
                {["Todos", "Recibido", "En revisión", "En atención", "Urgente", "Atendida", "Derivada"].map((x) => (
                  <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x}</button>
                ))}
              </div>
              <TicketTable rows={rows} go={go} admin onManage={setSelectedCode} />
            </section>
          )}

          {adminSection === "Asesores" && (
            <section className="content-card admin-table-card">
              <div className="card-heading">
                <div><h2><span className="heading-emoji" aria-hidden="true">👥</span>Gestión de asesores</h2><p>Personal disponible para atender solicitudes.</p></div>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", padding: 20, alignItems: "center" }}>
                <input value={newAdvisor} onChange={(e) => setNewAdvisor(e.target.value)} placeholder="Nombre del nuevo asesor" style={{ padding: 11, border: "1px solid #d7e2ec", borderRadius: 9, flex: "1 1 190px" }} />
                <select value={newAdvisorArea} onChange={(e) => setNewAdvisorArea(e.target.value)} style={{ padding: 11, border: "1px solid #d7e2ec", borderRadius: 9 }}>
                  {["Académico", "Soporte técnico", "Administrativo", "Matrícula y pagos"].map(area => <option key={area}>{area}</option>)}
                </select>
                <button className="btn btn-primary" onClick={addAdvisor}>Agregar asesor</button>
              </div>
              <div className="admin-stats">
                {advisors.map((advisor) => {
                  const assigned = tickets.filter((ticket) => ticket.advisor === advisor.name && ticket.status !== "Atendida").length;
                  return <div key={advisor.name}>
                    <span className="stat-icon blue"><Icon name="users" /></span>
                    <strong style={{ fontSize: 17 }}>{advisor.name}</strong>
                    <small>{advisor.area}</small>
                    <em>{assigned} tickets activos</em>
                    <button className="btn btn-outline" style={{ marginTop: 8 }} onClick={() => setAdvisors(current => current.filter(item => item.name !== advisor.name))}>Quitar</button>
                  </div>;
                })}
              </div>
              <p style={{ padding: 18, color: "#64748b" }}>Los asesores agregados aparecerán como opciones al asignar una solicitud.</p>
            </section>
          )}

          {adminSection === "Áreas y categorías" && (
            <section className="content-card admin-table-card">
              <div className="card-heading"><div><h2><span className="heading-emoji" aria-hidden="true">🗂️</span>Áreas y categorías</h2><p>Clasificación de las consultas de los estudiantes.</p></div></div>
              <div style={{ display: "flex", gap: 10, padding: 20, flexWrap: "wrap" }}>
                <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Nombre de nueva categoría" style={{ padding: 11, border: "1px solid #d7e2ec", borderRadius: 9, flex: "1 1 220px" }} />
                <button className="btn btn-primary" onClick={addCategory}>Agregar categoría</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14, padding: 20 }}>
                {categories.map((category) => (
                  <div key={category.name} style={{ background: "#f3f7fb", borderRadius: 12, padding: 18 }}>
                    <b style={{ color: "#173b5c" }}>{category.name}</b>
                    <p style={{ margin: "8px 0 12px", fontSize: 13, color: "#64748b" }}>{category.description}</p>
                    <button className="btn btn-outline" onClick={() => setCategories(current => current.filter(item => item.name !== category.name))}>Eliminar</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {adminSection === "Reportes" && (() => {
            const total = tickets.length;
            const countStatus = (status: string) => tickets.filter((ticket) => ticket.status === status).length;
            const countPriority = (priority: string) => tickets.filter((ticket) => ticket.priority === priority).length;
            const resolved = countStatus("Atendida");
            const completion = total ? Math.round((resolved / total) * 100) : 0;
            const statusItems = [
              { label: "Pendientes", value: countStatus("Recibido") + countStatus("En revisión"), color: "#F59E0B" },
              { label: "En atención", value: countStatus("En atención"), color: "#0EA5E9" },
              { label: "Derivados", value: countStatus("Derivada"), color: "#8B5CF6" },
              { label: "Solucionados", value: resolved, color: "#10B981" },
            ];
            const priorityItems = [
              { label: "Pendiente de evaluación", value: countPriority("Pendiente de evaluación"), color: "#94A3B8" },
              { label: "Baja", value: countPriority("Baja"), color: "#10B981" },
              { label: "Media", value: countPriority("Media"), color: "#0EA5E9" },
              { label: "Alta", value: countPriority("Alta"), color: "#F59E0B" },
              { label: "Emergencia", value: countPriority("Urgente"), color: "#EF4444" },
            ];
            const categoryItems = categories
              .map((category) => ({
                label: category.name,
                value: tickets.filter((ticket) => ticket.category === category.name).length,
              }))
              .filter((category) => category.value > 0)
              .sort((a, b) => b.value - a.value);
            return (
              <div style={{ display: "grid", gap: 20 }}>
                <section style={{ background: "linear-gradient(120deg,#0b3764 0%,#0877c9 100%)", borderRadius: 18, padding: "26px 28px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18, flexWrap: "wrap", boxShadow: "0 12px 28px rgba(8,75,130,.15)" }}>
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1.5, opacity: .78 }}>CENTRO DE ANÁLISIS</span>
                    <h2 style={{ fontSize: 25, margin: "8px 0 6px", color: "#fff" }}>Reportes de atención</h2>
                    <p style={{ margin: 0, color: "rgba(255,255,255,.82)", fontSize: 14 }}>Visualiza el movimiento y el estado de las solicitudes registradas.</p>
                  </div>
                  <button className="btn btn-white" onClick={exportTickets}><Icon name="history" /> Exportar reporte</button>
                </section>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: 14 }}>
                  {[
                    { label: "Solicitudes registradas", value: total, sub: "Total de tickets", icon: "ticket", color: "#0B74C8", bg: "#E7F3FC" },
                    { label: "Pendientes", value: countStatus("Recibido") + countStatus("En revisión"), sub: "Esperando revisión", icon: "clock", color: "#D97706", bg: "#FFF4E5" },
                    { label: "En atención", value: countStatus("En atención"), sub: "En proceso", icon: "headset", color: "#0284C7", bg: "#E5F6FC" },
                    { label: "Solucionadas", value: resolved, sub: "Casos cerrados", icon: "check", color: "#059669", bg: "#E6F8F0" },
                  ].map((item) => (
                    <div key={item.label} style={{ background: "#fff", border: "1px solid #E3EBF3", borderRadius: 16, padding: 19, boxShadow: "0 5px 16px rgba(19,55,86,.04)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <small style={{ color: "#64748B", fontWeight: 600 }}>{item.label}</small>
                        <span style={{ width: 38, height: 38, borderRadius: 12, background: item.bg, color: item.color, display: "grid", placeItems: "center" }}><Icon name={item.icon as IconName} /></span>
                      </div>
                      <strong style={{ display: "block", fontSize: 30, color: "#163B5C", marginTop: 13, lineHeight: 1.1 }}>{item.value}</strong>
                      <span style={{ fontSize: 12, color: "#94A3B8", display: "block", marginTop: 7 }}>{item.sub}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 18 }}>
                  <section style={{ background: "#fff", border: "1px solid #E3EBF3", borderRadius: 16, padding: 22, boxShadow: "0 5px 16px rgba(19,55,86,.04)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12, marginBottom: 20 }}>
                      <div><h3 style={{ margin: 0, color: "#173B5C", fontSize: 17 }}>Estado de solicitudes</h3><p style={{ margin: "5px 0 0", fontSize: 12, color: "#94A3B8" }}>Distribución según su estado actual</p></div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#0873C5", background: "#EAF5FD", padding: "6px 9px", borderRadius: 20 }}>{total} en total</span>
                    </div>
                    {statusItems.map((item) => {
                      const percent = total ? Math.round((item.value / total) * 100) : 0;
                      return <div key={item.label} style={{ marginBottom: 18 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, marginBottom: 8 }}>
                          <span style={{ color: "#52677C", fontWeight: 600 }}>{item.label}</span>
                          <b style={{ color: "#173B5C" }}>{item.value} <span style={{ fontWeight: 400, color: "#94A3B8" }}>({percent}%)</span></b>
                        </div>
                        <div style={{ height: 10, background: "#EEF3F7", borderRadius: 20, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${percent}%`, background: item.color, borderRadius: 20, transition: "width .3s" }} />
                        </div>
                      </div>;
                    })}
                  </section>

                  <section style={{ background: "#fff", border: "1px solid #E3EBF3", borderRadius: 16, padding: 22, boxShadow: "0 5px 16px rgba(19,55,86,.04)" }}>
                    <div style={{ marginBottom: 20 }}><h3 style={{ margin: 0, color: "#173B5C", fontSize: 17 }}>Prioridad de los casos</h3><p style={{ margin: "5px 0 0", fontSize: 12, color: "#94A3B8" }}>Clasificación asignada por los asesores</p></div>
                    {priorityItems.map((item) => {
                      const percent = total ? Math.round((item.value / total) * 100) : 0;
                      return <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 15 }}>
                        <span style={{ width: 9, height: 9, borderRadius: 20, background: item.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: "#52677C", flex: 1 }}>{item.label}</span>
                        <b style={{ fontSize: 13, color: "#173B5C", minWidth: 18, textAlign: "right" }}>{item.value}</b>
                        <span style={{ fontSize: 11, color: "#94A3B8", width: 38, textAlign: "right" }}>{percent}%</span>
                      </div>;
                    })}
                    <div style={{ marginTop: 20, padding: 14, background: "#F5F9FC", borderRadius: 12 }}>
                      <div style={{ fontSize: 12, color: "#64748B" }}>Casos de emergencia</div>
                      <strong style={{ fontSize: 23, color: "#DC2626" }}>{countPriority("Urgente")}</strong>
                      <span style={{ fontSize: 12, color: "#94A3B8", marginLeft: 8 }}>requieren atención prioritaria</span>
                    </div>
                  </section>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(250px,.8fr)", gap: 18 }}>
                  <section style={{ background: "#fff", border: "1px solid #E3EBF3", borderRadius: 16, padding: 22, boxShadow: "0 5px 16px rgba(19,55,86,.04)" }}>
                    <h3 style={{ margin: "0 0 5px", color: "#173B5C", fontSize: 17 }}>Solicitudes por categoría</h3>
                    <p style={{ margin: "0 0 20px", fontSize: 12, color: "#94A3B8" }}>Áreas que concentran más consultas</p>
                    {categoryItems.length ? categoryItems.map((item) => {
                      const percent = total ? Math.round((item.value / total) * 100) : 0;
                      return <div key={item.label} style={{ marginBottom: 15 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 7, color: "#52677C" }}><span>{item.label}</span><b style={{ color: "#173B5C" }}>{item.value}</b></div>
                        <div style={{ height: 8, background: "#EEF3F7", borderRadius: 20, overflow: "hidden" }}><div style={{ height: "100%", width: `${percent}%`, background: "linear-gradient(90deg,#0B74C8,#38A2E8)", borderRadius: 20 }} /></div>
                      </div>;
                    }) : <p style={{ fontSize: 13, color: "#94A3B8" }}>Todavía no hay solicitudes por categoría.</p>}
                  </section>

                  <section style={{ background: "#F0F7FC", border: "1px solid #DCEBF7", borderRadius: 16, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <span style={{ width: 42, height: 42, borderRadius: 13, background: "#DCEFFD", color: "#0873C5", display: "grid", placeItems: "center" }}><Icon name="history" size={21} /></span>
                      <h3 style={{ margin: "17px 0 6px", fontSize: 17, color: "#173B5C" }}>Nivel de resolución</h3>
                      <p style={{ margin: 0, fontSize: 12, color: "#71869A" }}>Porcentaje de solicitudes que figuran como solucionadas.</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 5, marginTop: 20 }}>
                      <strong style={{ fontSize: 44, color: "#0873C5", lineHeight: 1 }}>{completion}%</strong>
                      <span style={{ fontSize: 12, color: "#71869A" }}>resueltas</span>
                    </div>
                    <div style={{ height: 11, background: "#DCE8F1", borderRadius: 20, overflow: "hidden", marginTop: 13 }}>
                      <div style={{ height: "100%", width: `${completion}%`, background: "linear-gradient(90deg,#0873C5,#25A4D8)", borderRadius: 20 }} />
                    </div>
                    <p style={{ fontSize: 12, color: "#71869A", margin: "12px 0 0" }}>{resolved} de {total} solicitudes solucionadas.</p>
                  </section>
                </div>
                <p style={{ margin: "0 2px", fontSize: 11, color: "#94A3B8" }}>Los indicadores se calculan con los tickets disponibles en esta demostración y se actualizan cuando cambias su estado o prioridad.</p>
              </div>
            );
          })()}

          {adminSection === "Configuración" && (
            <section className="content-card admin-table-card">
              <div className="card-heading"><div><h2>Configuración</h2><p>Información general del portal de demostración.</p></div></div>
              <div style={{ padding: 22, display: "grid", gap: 16 }}>
                <div><small style={{ color: "#64748b" }}>NOMBRE DEL SISTEMA</small><h3>IDAT Te Acompaña</h3></div>
                <div><small style={{ color: "#64748b" }}>TIPO DE ALMACENAMIENTO</small><h3>Almacenamiento local del navegador</h3><p style={{ color: "#64748b" }}>Los cambios de tickets se conservan en este navegador. No hay sincronización entre dispositivos.</p></div>
                <div><small style={{ color: "#64748b" }}>PERFIL ACTUAL</small><h3>Carlos León · Administrador</h3></div>
              </div>
            </section>
          )}
        </div>

        {selectedTicket && (
          <div
            role="presentation"
            onClick={() => setSelectedCode(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              background: "rgba(7, 29, 52, .58)",
              display: "grid",
              placeItems: "center",
              padding: 20,
            }}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="manage-ticket-title"
              onClick={(event) => event.stopPropagation()}
              style={{
                width: "min(680px, 100%)",
                maxHeight: "90vh",
                overflowY: "auto",
                background: "#fff",
                borderRadius: 18,
                padding: 26,
                boxShadow: "0 24px 80px rgba(0,0,0,.24)",
                color: "#173b5c",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "start" }}>
                <div>
                  <small style={{ color: "#0873c5", fontWeight: 700 }}>GESTIÓN DE TICKET</small>
                  <h2 id="manage-ticket-title" style={{ margin: "6px 0" }}>Revisar solicitud</h2>
                  <p style={{ margin: 0, color: "#60758a" }}>{selectedTicket.code}</p>
                </div>
                <button className="icon-button" onClick={() => setSelectedCode(null)} aria-label="Cerrar">
                  <Icon name="close" />
                </button>
              </div>

              <div style={{ background: "#f3f7fb", borderRadius: 12, padding: 16, margin: "20px 0" }}>
                <small style={{ color: "#60758a" }}>ASUNTO</small>
                <h3 style={{ margin: "5px 0 12px" }}>{selectedTicket.subject}</h3>
                <p style={{ margin: 0, color: "#526b82" }}>
                  {selectedTicket.description || "No se ha agregado una descripción adicional para este ticket de demostración."}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 14, fontSize: 13 }}>
                  <span><b>Categoría:</b> {selectedTicket.category}</span>
                  <span><b>Fecha:</b> {selectedTicket.date}</span>
                </div>
              </div>

              <div className="form-grid">
                <label>
                  Estado de la solicitud
                  <select
                    value={selectedTicket.status}
                    onChange={(e) => updateTicket(selectedTicket.code, { status: e.target.value })}
                  >
                    <option value="Recibido">Recibido</option>
                    <option value="En revisión">En revisión</option>
                    <option value="En atención">En atención</option>
                    <option value="Atendida">Atendida</option>
                    <option value="Derivada">Derivada</option>
                  </select>
                </label>
                <label className="wide">
                  Asesor responsable
                  <select
                    value={selectedTicket.advisor ?? ""}
                    onChange={(e) => updateTicket(selectedTicket.code, { advisor: e.target.value })}
                  >
                    <option value="">Sin asignar</option>
                    {advisors.map((advisor) => (
                      <option key={advisor.name} value={advisor.name}>{advisor.name} – {advisor.area}</option>
                    ))}
                  </select>
                </label>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
                <button className="btn btn-outline" onClick={() => setSelectedCode(null)}>Cerrar</button>
                <button className="btn btn-primary" onClick={() => setSelectedCode(null)}>Cerrar · cambios guardados</button>
              </div>
              <p style={{ color: "#718399", fontSize: 12, marginBottom: 0 }}>
                Los cambios se guardan automáticamente en este navegador.
              </p>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function AdvisorPanel({ go, tickets, setTickets, user }: { go: (v: View) => void; tickets: Ticket[]; setTickets: React.Dispatch<React.SetStateAction<Ticket[]>>; user: SessionUser }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [note, setNote] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [priorityFilter, setPriorityFilter] = useState("Todas");
  const active = tickets.find(t => t.code === selected) || null;
  const update = (code: string, changes: Partial<Ticket>, action: string) => { const now = new Date(); const time = now.toLocaleString("es-PE"); setTickets(all => all.map(t => { if (t.code !== code) return t; const updatedMessages = changes.response && changes.response.trim() ? [...(t.messages ?? []), { sender: "advisor" as const, text: changes.response, time }] : t.messages; const effectiveStatus = changes.status ?? t.status; return { ...t, ...changes, messages: updatedMessages, updatedAt: time, updatedAtEpoch: now.getTime(), nextStep: effectiveStatus === "Atendida" ? "Tu solicitud ya cuenta con una respuesta. Revisa las observaciones del asesor." : effectiveStatus === "Derivada" ? "Tu solicitud fue enviada al área responsable. Espera una actualización." : "El asesor está revisando tu caso. Consulta aquí los próximos cambios.", history: [...(t.history || []), { date: time, action, by: user.name }] }; })); };
  const rows = tickets.filter(t => {
    const q = search.trim().toLowerCase();
    const matchesSearch = [t.code, t.subject, t.student || "", t.category].some(v => v.toLowerCase().includes(q));
    return matchesSearch && (statusFilter === "Todos" || t.status === statusFilter) && (categoryFilter === "Todas" || t.category === categoryFilter) && (priorityFilter === "Todas" || t.priority === priorityFilter);
  });
  const categories = Array.from(new Set(tickets.map(t => t.category)));
  return <div className="advisor-page">
    <header className="advisor-top"><div><Brand /><span className="advisor-role">Panel del asesor</span></div><div className="advisor-user"><b>{user.name}</b><button className="btn btn-outline" onClick={() => go("landing")}>Cerrar sesión</button></div></header>
    <main className="advisor-content">
      <div className="advisor-heading"><div><span className="auth-kicker">GESTIÓN DE ACOMPAÑAMIENTO</span><h1><span className="heading-emoji" aria-hidden="true">👋</span>Hola, {user.name.split(" ")[0]}</h1><p>Revisa, prioriza y da seguimiento a las solicitudes.</p></div><div className="advisor-kpis"><div><b>{tickets.length}</b><small>Total</small></div><div><b>{tickets.filter(t => ["Recibido", "En revisión"].includes(t.status)).length}</b><small>Pendientes</small></div><div><b>{tickets.filter(t => t.priority === "Urgente").length}</b><small>Urgentes</small></div></div></div>
      <section className="content-card advisor-table">
        <div className="card-heading"><div><h2><span className="heading-emoji" aria-hidden="true">📥</span>Bandeja de solicitudes</h2><p>La prioridad y la clasificación de emergencia corresponden exclusivamente al asesor.</p></div><input aria-label="Buscar solicitud" placeholder="Buscar por código, estudiante o asunto..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div className="advisor-filters">
          <label>Estado<select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>Todos</option>{["Recibido", "En revisión", "En atención", "Atendida", "Derivada"].map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Categoría<select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}><option>Todas</option>{categories.map(x => <option key={x}>{x}</option>)}</select></label>
          <label>Prioridad<select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}><option>Todas</option>{["Pendiente de evaluación", "Baja", "Media", "Alta", "Urgente"].map(x => <option key={x}>{x}</option>)}</select></label>
          <button className="btn btn-outline" onClick={() => { setSearch(""); setStatusFilter("Todos"); setCategoryFilter("Todas"); setPriorityFilter("Todas"); }}>Limpiar filtros</button>
        </div>
        <div className="table-wrap"><table><thead><tr><th>Código</th><th>Estudiante</th><th>Asunto</th><th>Estado</th><th>Prioridad</th><th>Acción</th></tr></thead><tbody>{rows.map(t => <tr key={t.code}><td><b className="ticket-code">{t.code}</b></td><td>{t.student || "Estudiante"}</td><td>{t.subject}</td><td><Status value={t.status} /></td><td>{t.priority === "Pendiente de evaluación" ? t.priority : <Priority value={t.priority} />}</td><td><button className="row-action" onClick={() => { setSelected(t.code); setNote(t.notes || ""); }}>Revisar</button></td></tr>)}</tbody></table>{rows.length === 0 && <p className="empty-state">No se encontraron solicitudes con esos filtros.</p>}</div>
      </section>
      {active && <div className="advisor-modal-backdrop" onClick={() => setSelected(null)}><section className="advisor-modal content-card" role="dialog" aria-modal="true" aria-labelledby="advisor-modal-title" onClick={e => e.stopPropagation()}>
        <div className="card-heading"><div><span className="auth-kicker">{active.code}</span><h2 id="advisor-modal-title">{active.subject}</h2><p>{active.student || "Estudiante"} · {active.category} · {active.date}</p></div><button className="icon-button" aria-label="Cerrar detalle" onClick={() => setSelected(null)}>×</button></div>
        <p className="advisor-description">{active.description || "Sin descripción adicional."}</p>
        <div className="form-grid">
          <label>Prioridad evaluada<select value={active.priority} onChange={e => update(active.code, { priority: e.target.value }, `Prioridad evaluada: ${e.target.value}`)}><option>Pendiente de evaluación</option><option>Baja</option><option>Media</option><option>Alta</option><option>Urgente</option></select></label>
          <label>Estado<select value={active.status} onChange={e => update(active.code, { status: e.target.value }, `Estado actualizado a ${e.target.value}`)}>{["Recibido", "En revisión", "En atención", "Atendida", "Derivada"].map(x => <option key={x}>{x}</option>)}</select></label>
          <label className="wide">Respuesta y observaciones visibles para el estudiante<textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Explica qué se revisó, qué respuesta brindas y cuál es el siguiente paso..." /></label>
        </div>
        <div className="advisor-modal-actions"><button className="btn btn-outline" onClick={() => setSelected(null)}>Cerrar</button><button className="btn btn-primary" onClick={() => { update(active.code, { notes: note, response: note, advisor: user.name }, "Respuesta y observaciones guardadas"); setSelected(null); }}>Guardar respuesta</button></div>
        <div className="advisor-history"><b>Historial de atención</b>{(active.history || []).map((h, i) => <p key={i}><strong>{h.action}</strong><small>{h.date} · {h.by}</small></p>)}</div>
      </section></div>}
    </main>
  </div>;
}

export default function App() {
  const [user, setUser] = useState<SessionUser | null>(() => { try { const saved = JSON.parse(localStorage.getItem("idat-session") || "null") as SessionUser | null; if (saved?.email === "estudiante@idat.edu.pe") return { ...saved, name: "Valeria Quispe", program: "Marketing" }; return saved; } catch { return null; } });
  const [view, setView] = useState<View>(() => user ? (user.role === "admin" ? "admin" : "dashboard") : "landing");
  const [theme, setTheme] = useState<"light" | "dark">(() => window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const [ticketData, setTicketData] = useState<Ticket[]>(() => { try { const saved = localStorage.getItem("idat-tickets"); if (!saved) return initialTickets; const parsed = JSON.parse(saved) as Ticket[]; const seedDays: Record<string, number> = { "0482": 2, "0467": 5, "0421": 9, "0398": 16, "0376": 24 }; return parsed.map(ticket => { const suffix = ticket.code.slice(-4); if (!(suffix in seedDays)) return ticket; const date = new Date(Date.now() - seedDays[suffix] * 86400000); return { ...ticket, code: ticket.code.replace(/IDT-\d{4}/, `IDT-${new Date().getFullYear()}`), date: date.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }) }; }); } catch { return initialTickets; } });
  const [selectedTicketCode, setSelectedTicketCode] = useState<string | null>(null);
  const selectedTicket = ticketData.find((ticket) => ticket.code === selectedTicketCode) ?? null;
  const updateTickets = (next: React.SetStateAction<Ticket[]>) => setTicketData(current => { const updated = typeof next === "function" ? next(current) : next; try { localStorage.setItem("idat-tickets", JSON.stringify(updated)); } catch (e) { console.error("No se pudieron guardar las solicitudes", e); } return updated; });
  const openTicket = (ticket: Ticket) => { setSelectedTicketCode(ticket.code); setView("detail"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const updateStudentTicket = (code: string, changes: Partial<Ticket>, action: string) => { const now = new Date(); const time = now.toLocaleString("es-PE"); updateTickets((current) => current.map((ticket) => ticket.code === code ? { ...ticket, ...changes, updatedAt: time, updatedAtEpoch: now.getTime(), history: [...(ticket.history ?? []), { date: time, action, by: user?.name ?? "Estudiante" }] } : ticket)); };
  const login = (next: SessionUser) => { setUser(next); localStorage.setItem("idat-session", JSON.stringify(next)); setSelectedTicketCode(null); setView(next.role === "admin" ? "admin" : "dashboard"); };
  const logout = () => { setUser(null); setSelectedTicketCode(null); localStorage.removeItem("idat-session"); setView("landing"); };
  const go = (next: View) => { if (next === "landing") { logout(); return; } if (next === "login") { setView(next); return; } if (!user) { setView("login"); return; } if (user.role === "student" && next === "admin") return; if (user.role === "advisor" && ["new", "profile", "admin"].includes(next)) return; if (user.role === "admin" && next !== "admin") return; if (user.role !== "admin" && next === "admin") return; setView(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applySystemTheme = (event?: MediaQueryListEvent) => { const next = (event?.matches ?? media.matches) ? "dark" : "light"; setTheme(next); document.documentElement.dataset.theme = next; };
    applySystemTheme();
    media.addEventListener?.("change", applySystemTheme);
    return () => media.removeEventListener?.("change", applySystemTheme);
  }, []);
  let currentView;
  const studentTickets = user ? ticketData.filter(t => !t.studentEmail || t.studentEmail === user.email) : [];
  if (view === "landing") currentView = <Landing go={go} />;
  else if (view === "login") currentView = <Login go={go} onLogin={login} />;
  else if (!user) currentView = <Login go={go} onLogin={login} />;
  else if (user.role === "advisor") currentView = <AdvisorPanel go={go} tickets={ticketData} setTickets={updateTickets} user={user} />;
  else if (view === "dashboard") currentView = <Dashboard go={go} user={user} onOpen={openTicket} tickets={studentTickets} />;
  else if (view === "new") currentView = <NewTicket go={go} user={user} onCreate={ticket => updateTickets(all => [...all, ticket])} onViewCreated={(code) => { setSelectedTicketCode(code); setView("detail"); }} />;
  else if (view === "tickets") currentView = <Tickets go={go} user={user} onOpen={openTicket} tickets={studentTickets} />;
  else if (view === "history") currentView = <Tickets go={go} user={user} onOpen={openTicket} tickets={studentTickets} historyOnly />;
  else if (view === "detail") currentView = <TicketDetail go={go} user={user} ticket={selectedTicket} onUpdateTicket={updateStudentTicket} />;
  else if (view === "notifications") currentView = <Notifications go={go} user={user} tickets={studentTickets} onOpen={openTicket} />;
  else if (view === "profile") currentView = <Profile go={go} user={user} />;
  else currentView = user.role === "admin" ? <Admin go={go} tickets={ticketData} setTickets={updateTickets} /> : <Dashboard go={go} user={user} onOpen={openTicket} tickets={studentTickets} />;
  return <div className="app-root" data-theme={theme}>{currentView}{user?.role === "student" && <AssistantIA studentName={user.name} program={user.program} tickets={studentTickets} onRequestAdvisor={() => go("new")} onOpenTicket={(code) => { const ticket = studentTickets.find(item => item.code === code); if (ticket) openTicket(ticket); }} />}</div>;
}
