import { useEffect, useMemo, useRef, useState } from "react";

type AssistantTicket = {
  code: string;
  subject: string;
  category: string;
  date: string;
  status: string;
  priority?: string;
  updatedAt?: string;
  response?: string;
  nextStep?: string;
};

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
  time: string;
  ticketCodes?: string[];
  showCreateRequest?: boolean;
};

type AssistantResult = {
  text: string;
  ticketCodes?: string[];
  showCreateRequest?: boolean;
};

type AssistantProps = {
  onRequestAdvisor?: () => void;
  onOpenTicket?: (code: string) => void;
  studentName?: string;
  program?: string;
  tickets?: AssistantTicket[];
};

const STORAGE_KEY = "idatteacompanaVersion2-ai-messages";

const welcomeMessage: Message = {
  id: 1,
  sender: "bot",
  text: "¡Hola! 👋 Soy IDAT IA, tu asistente de orientación de IDAT Te Acompaña. Puedo ayudarte a entender procesos académicos y administrativos, resolver dudas de acceso a plataformas, preparar una solicitud y revisar el seguimiento de tus tickets.\n\nCuéntame qué necesitas con tus propias palabras. También puedes preguntarme por varias cosas en un mismo mensaje.",
  time: "Ahora"
};

const suggestions = [
  "Quiero revisar mis solicitudes",
  "Tengo un problema con EVA",
  "Necesito orientación sobre matrícula y pagos",
  "Quiero corregir una nota"
];

const suggestionEmojis = ["🎫", "💻", "📚", "📝"];

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!.,;:()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasAny(text: string, terms: string[]) {
  return terms.some(term => text.includes(term));
}

function getCurrentTime() {
  return new Date().toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function loadMessages(): Message[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [welcomeMessage];

    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [welcomeMessage];

    const validMessages = parsed.filter(
      (item): item is Message =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "number" &&
        typeof item.text === "string" &&
        (item.sender === "bot" || item.sender === "user") &&
        typeof item.time === "string"
    );

    return validMessages.length > 0 ? validMessages : [welcomeMessage];
  } catch {
    return [welcomeMessage];
  }
}

function ticketSummary(ticket: AssistantTicket) {
  const updated = ticket.updatedAt ? `\nÚltima actualización: ${ticket.updatedAt}.` : "";
  const next = ticket.nextStep ? `\nSiguiente paso: ${ticket.nextStep}` : "";
  const response = ticket.response ? `\nRespuesta del asesor: ${ticket.response}` : "";
  return `🎫 ${ticket.code}\nAsunto: ${ticket.subject}\nCategoría: ${ticket.category}\nEstado actual: ${ticket.status}\nFecha de registro: ${ticket.date}.${updated}${response}${next}`;
}

function getResponse(
  rawMessage: string,
  context: { tickets: AssistantTicket[]; studentName?: string; program?: string }
): AssistantResult {
  const text = normalize(rawMessage);
  const { tickets, studentName, program } = context;
  const firstName = studentName?.trim().split(/\s+/)[0] || "estudiante";

  if (!text) return { text: "Escríbeme tu consulta y la revisamos paso a paso. 😊" };

  const codeMatch = rawMessage.match(/IDT\s*[-–]\s*\d{4}\s*[-–]\s*\d{3,}/i);
  if (codeMatch) {
    const requestedCode = codeMatch[0].replace(/[\s–]/g, "-").toUpperCase();
    const ticket = tickets.find(item => item.code.toUpperCase() === requestedCode);
    if (ticket) {
      return {
        text: `Encontré tu solicitud, ${firstName}. Estos son los datos que figuran en tu cuenta:\n\n${ticketSummary(ticket)}\n\nPuedes abrir el detalle para revisar toda la línea de tiempo y la conversación.`,
        ticketCodes: [ticket.code]
      };
    }
    return {
      text: `No encuentro el código ${requestedCode} entre las solicitudes asociadas a esta sesión. Revisa que esté escrito completo. También puedes pedirme “mostrar mis solicitudes” para ver los códigos disponibles.`
    };
  }

  if (hasAny(text, ["mis solicitudes", "mis tickets", "mis casos", "ver mis tickets", "ver mis solicitudes", "estado de mi solicitud", "estado de mis solicitudes", "seguimiento de mi solicitud", "seguimiento de mis tickets", "que solicitudes tengo", "que tickets tengo"])) {
    if (tickets.length === 0) {
      return { text: `No veo solicitudes registradas en esta cuenta todavía, ${firstName}. Puedes crear una desde “Registrar solicitud” y luego volver aquí para consultar su código y estado.`, showCreateRequest: true };
    }
    const ordered = [...tickets].sort((a, b) => (b.updatedAt || b.date).localeCompare(a.updatedAt || a.date));
    const codes = ordered.slice(0, 6).map(ticket => ticket.code);
    const details = ordered.slice(0, 6).map(ticket => `${ticket.code} · ${ticket.subject} · ${ticket.status}`).join("\n");
    return {
      text: `Claro, ${firstName}. Estas son las solicitudes asociadas a tu cuenta:\n\n${details}\n\nSelecciona una para abrir su seguimiento. Si buscas una solicitud específica, también puedes escribirme su código.`,
      ticketCodes: codes
    };
  }

  if (hasAny(text, ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "que tal", "como estas"]) && text.length < 55) {
    return { text: `¡Hola, ${firstName}! 😊 Estoy listo para ayudarte. Puedes consultarme sobre temas académicos, matrícula, pagos, trámites, EVA, acceso a plataformas, solicitudes o seguimiento de tickets. ¿Qué necesitas resolver hoy?` };
  }

  if (hasAny(text, ["que puedes hacer", "para que sirves", "como me puedes ayudar", "que sabes hacer", "tus funciones", "ayuda con todo"])) {
    return { text: "Puedo acompañarte en las principales gestiones que aborda IDAT Te Acompaña:\n\n🎓 Orientación académica: notas, evaluaciones, horarios, asistencia, cursos y matrícula.\n💳 Gestiones administrativas y económicas: pagos, constancias, certificados, actualización de datos y consultas de trámites.\n💻 Soporte digital: acceso a EVA, contraseña, navegador, archivos y problemas de plataforma.\n🎫 Solicitudes: cómo registrarlas, qué información incluir, estados, respuestas y seguimiento.\n🤝 Atención personalizada: te ayudo a organizar tu caso para que un asesor pueda revisarlo.\n\nPuedes escribir de forma natural, describir el problema con detalle o combinar varias preguntas. Para fechas, importes, requisitos o decisiones oficiales, confirmaré cuándo es necesaria la validación del área responsable." };
  }

  if (hasAny(text, ["crear solicitud", "registrar solicitud", "hacer un ticket", "abrir un ticket", "presentar un reclamo", "poner un reclamo", "quiero reportar", "necesito un asesor", "hablar con un asesor", "atencion humana", "atencion personalizada"])) {
    return {
      text: "Te acompaño a registrar tu caso. Para que el área responsable pueda revisarlo, prepara estos datos:\n\n1. Un asunto breve que explique el problema.\n2. La categoría más cercana al tema.\n3. Qué ocurrió, desde cuándo y qué resultado necesitas.\n4. El curso, sede, periodo o plataforma involucrada, si corresponde.\n5. Una captura o documento de evidencia, si lo tienes.\n\nLa prioridad la evalúa el asesor; no necesitas asignarla. Al enviar el formulario recibirás un código para hacer seguimiento.",
      showCreateRequest: true
    };
  }

  if (hasAny(text, ["estado", "significa recibido", "en revision", "en atencion", "derivada", "atendida", "cuanto demora", "cuanto tarda", "tiempo de respuesta", "plazo de respuesta"]) && hasAny(text, ["ticket", "solicitud", "caso", "respuesta", "derivada", "atendida", "recibido", "revision", "demora", "tarda", "plazo"])) {
    return { text: "Estos son los estados que utiliza el seguimiento:\n\n📩 Recibido: el sistema registró tu solicitud.\n🔎 En revisión: el asesor está evaluando la información.\n🛠️ En atención: el caso está siendo atendido.\n↗️ Derivada: se envió al área que debe revisarlo.\n✅ Atendida: el asesor registró una respuesta o atención.\n\nNo te daré un plazo fijo sin una política institucional confirmada. Revisa la última actualización y el siguiente paso que aparecen en el detalle de tu ticket. Si necesitas ampliar información, puedes escribir en la conversación del caso." };
  }

  if (hasAny(text, ["prioridad", "urgente", "emergencia", "urgencia", "alta prioridad", "quien decide la prioridad", "quien evalua la prioridad"])) {
    return { text: `En IDAT Te Acompaña, el estudiante describe lo ocurrido y el impacto que tiene; el asesor es quien evalúa la prioridad y determina la atención correspondiente. No necesitas elegir una prioridad ni clasificar tu caso como emergencia.

Al registrar tu solicitud, explica si existe una fecha cercana, una actividad académica afectada o una situación que impide continuar tus estudios. El asesor revisará esa información.` };
  }

  if (hasAny(text, ["que categoria", "qué categoría", "categoria correcta", "categoría correcta", "tipo de solicitud", "tipos de solicitud", "categorias", "categorías", "no se que categoria", "no sé qué categoría"])) {
    return { text: "Elige la categoría que mejor describa el origen de tu consulta. Como guía:\n\n🎓 Académico: notas, evaluaciones, cursos, docentes, horarios o asistencia.\n💳 Pagos y matrícula: cuotas, comprobantes, matrícula o bloqueos relacionados.\n💻 Plataforma EVA / Soporte técnico: acceso, errores, archivos o funcionamiento de sistemas.\n📄 Administrativo: constancias, certificados y actualización de datos.\n\nSi tu caso toca más de un tema, descríbelo en el formulario. Lo importante es explicar qué ocurrió y qué necesitas que revisen." };
  }

  if (hasAny(text, ["notificacion", "notificación", "notificaciones", "no me llega aviso", "no recibo aviso", "actualizacion del ticket", "actualización del ticket"])) {
    return { text: `Las notificaciones de esta versión aparecen dentro de la plataforma y se relacionan con los cambios de tus solicitudes. Abre la sección Notificaciones y selecciona un aviso para ir al ticket correspondiente.

Ten presente que esta versión frontend no envía correos ni notificaciones push fuera del navegador. Para verificar un cambio reciente, también puedes abrir directamente “Consultar mis tickets”.` };
  }

  const intents = [
    {
      id: "eva",
      terms: ["eva", "campus virtual", "aula virtual", "plataforma virtual", "no puedo ingresar", "no puedo entrar", "no inicia sesion", "no me deja entrar", "acceso bloqueado", "se queda cargando", "pantalla en blanco", "error de acceso"],
      text: "Vamos a revisar el acceso a EVA paso a paso:\n\n1. Confirma que tu conexión a internet funcione.\n2. Comprueba que estés usando el usuario institucional correcto y que no haya espacios al copiarlo.\n3. Prueba una ventana privada o un navegador actualizado.\n4. Borra la caché del sitio e intenta nuevamente.\n5. Si aparece un código o mensaje de error, guárdalo o toma una captura.\n\nSi continúa, registra una solicitud en “Soporte técnico / Plataforma EVA”. Incluye el mensaje exacto, el dispositivo, el navegador y desde cuándo ocurre para que soporte pueda reproducirlo."
    },
    {
      id: "password",
      terms: ["contrasena", "contraseña", "olvide mi clave", "olvidé mi clave", "restablecer clave", "recuperar contraseña", "cambiar mi clave", "no recuerdo mi clave", "mi cuenta bloqueada", "usuario bloqueado"],
      text: "Para recuperar el acceso, utiliza primero el mecanismo oficial de recuperación de contraseña que ofrece la plataforma institucional. Evita compartir tu contraseña o códigos de verificación por el chat. Si no recibes el correo de recuperación o la cuenta sigue bloqueada, crea una solicitud de soporte e indica tu usuario institucional, la plataforma y el mensaje de error; nunca incluyas tu contraseña."
    },
    {
      id: "grades",
      terms: ["nota", "calificacion", "calificación", "promedio", "evaluacion", "evaluación", "examen", "calificaron", "nota incorrecta", "nota no aparece", "subir nota", "registro de notas"],
      text: "Para una consulta sobre notas o evaluaciones, reúne la información para que puedan verificar el registro:\n\n1. Nombre del curso y sección.\n2. Evaluación involucrada y fecha en que se rindió o entregó.\n3. Nota que esperabas y nota que aparece, si corresponde.\n4. Evidencia disponible (captura, constancia de entrega o indicación del docente).\n\nPrimero revisa el detalle publicado en la plataforma y las indicaciones del docente. Si identificas una diferencia, registra el caso en la categoría Académico. La corrección debe validarla el área responsable."
    },
    {
      id: "schedule",
      terms: ["horario", "clases", "clase", "aula", "seccion", "sección", "turno", "asistencia", "inasistencia", "falta", "fecha de clase", "calendario academico", "calendario académico"],
      text: "Para consultas de horarios, aulas o asistencia:\n\n1. Revisa el horario y los avisos más recientes de tu sección en los canales académicos oficiales.\n2. Comprueba el curso, sección, turno y periodo académico.\n3. Si hay una clase que no aparece, un cruce de horario o una asistencia incorrecta, anota el curso y la fecha exacta.\n\nSi la información sigue siendo inconsistente, crea una solicitud en la categoría Académico con esos datos. No asumiré horarios ni fechas que no estén confirmados en tu cuenta."
    },
    {
      id: "enrollment",
      terms: ["matricula", "matrícula", "matricular", "matricularme", "inscripcion", "inscripción", "retiro de curso", "retirar curso", "cambio de seccion", "cambio de sección", "reserva de matricula", "reserva de matrícula", "ciclo academico", "ciclo académico"],
      text: "Puedo orientarte con el proceso de matrícula. Antes de iniciar, verifica en los canales institucionales el periodo habilitado, los cursos disponibles, tu situación académica y cualquier requisito o bloqueo que aparezca en el sistema.\n\nSi el sistema no te permite matricularte, anota el mensaje de error, los cursos/secciones que intentas seleccionar y el periodo. Registra una solicitud en “Pagos y matrícula” o “Académico”, según el motivo. Los plazos y requisitos exactos deben confirmarse con la información oficial vigente."
    },
    {
      id: "payments",
      terms: ["pago", "pagos", "pension", "pensión", "deuda", "boleta", "voucher", "comprobante", "recibo", "factura", "mora", "cuota", "yape", "transferencia", "pague", "pagado", "no figura el pago", "pago no aparece"],
      text: "Para ayudarte con una consulta de pagos, identifica primero qué necesitas revisar:\n\n• Confirmación de un pago: conserva el comprobante y registra fecha, importe y medio utilizado.\n• Deuda o cuota pendiente: compara el estado mostrado en el canal oficial con tus comprobantes.\n• Comprobante o factura: indica qué documento necesitas y los datos de la operación.\n\nSi el pago no figura o hay una diferencia, crea una solicitud en “Pagos y matrícula” y adjunta la evidencia. No compartas números completos de tarjeta, claves ni códigos de seguridad. Los importes y vencimientos deben verificarse en el canal oficial."
    },
    {
      id: "documents",
      terms: ["certificado", "constancia", "record academico", "récord académico", "record de notas", "récord de notas", "documento de estudios", "documentos", "duplicado", "carta", "documento oficial"],
      text: "Para solicitar una constancia o certificado, indica el nombre exacto del documento y para qué lo necesitas. También conviene señalar tu programa, periodo o ciclo relacionado, y si existe una fecha límite externa.\n\nRegistra una solicitud en la categoría Administrativo. El área responsable te confirmará requisitos, disponibilidad, costos (si los hubiera) y forma de entrega; no asumiré esos datos sin una indicación oficial vigente."
    },
    {
      id: "transfer",
      terms: ["traslado", "convalidacion", "convalidación", "convalidar", "universidad", "creditos", "créditos", "equivalencia de cursos", "malla curricular", "cambio de carrera", "cambio de programa"],
      text: "Para una consulta de traslado, convalidación o equivalencia de cursos, prepara:\n\n1. Programa de origen y programa al que deseas trasladarte.\n2. Relación de cursos aprobados y créditos, si los tienes.\n3. Certificado o récord de estudios disponible.\n4. Sílabos u otros documentos que te soliciten.\n\nLa equivalencia, los créditos reconocidos y los requisitos finales requieren evaluación institucional. Puedes registrar una solicitud administrativa para que revisen tu caso concreto."
    },
    {
      id: "data",
      terms: ["actualizar mis datos", "cambiar correo", "correo institucional", "cambiar nombre", "nombre incorrecto", "datos personales", "dni", "documento de identidad", "telefono", "teléfono", "perfil", "mis datos"],
      text: "Si necesitas corregir tus datos, explica qué campo está incorrecto, cuál sería el dato correcto y si cuentas con un documento que lo respalde. Por seguridad, no compartas aquí números completos de documentos ni información confidencial. Registra una solicitud Administrativa para que el personal autorizado valide el cambio."
    },
    {
      id: "technical",
      terms: ["error", "no funciona", "no carga", "falla", "problema tecnico", "problema técnico", "pagina", "página", "aplicacion", "aplicación", "archivo", "subir archivo", "descargar", "navegador", "internet", "wifi", "celular", "telefono", "teléfono", "computadora"],
      text: "Puedo ayudarte a ordenar el diagnóstico. Cuéntame qué estabas intentando hacer, en qué plataforma o pantalla ocurrió, qué mensaje aparece y desde qué dispositivo/navegador.\n\nMientras tanto, prueba actualizar la página, cerrar y volver a abrir la sesión y usar un navegador actualizado. No borres archivos importantes ni compartas contraseñas. Si persiste, registra una solicitud de Soporte técnico con una captura del error."
    },
    {
      id: "wellbeing",
      terms: ["estres", "estrés", "ansiedad", "me siento mal", "problemas personales", "no puedo continuar", "me cuesta estudiar", "apoyo emocional", "orientacion personal", "orientación personal"],
      text: "Gracias por contármelo. No tienes que resolverlo todo de golpe. Puedo ayudarte a ordenar qué está afectando tus estudios y a encontrar el canal de acompañamiento adecuado. Si se relaciona con tu continuidad académica, dificultades de organización o una situación personal que afecta tus clases, puedes pedir atención confidencial al área correspondiente mediante una solicitud. Si existe un riesgo inmediato para tu seguridad, busca ayuda presencial urgente de una persona de confianza o de los servicios de emergencia de tu localidad."
    },
    {
      id: "marketing",
      terms: ["marketing", "campaña", "publicidad", "publicitario", "segmentacion", "segmentación", "buyer persona", "branding", "redes sociales", "plan de marketing"],
      text: `Como estudiante${program ? ` de ${program}` : ""}, puedo orientarte sobre cómo canalizar consultas académicas relacionadas con cursos, docentes, evaluaciones, materiales o actividades. Si se trata de una tarea o contenido del curso, dime el tema y qué parte necesitas comprender; puedo ayudarte a organizar ideas y explicaciones generales. Para una nota, entrega, rúbrica o indicación oficial, valida siempre con tu docente o registra una solicitud Académica si hay un problema administrativo.`
    }
  ];

  const scores = intents.map(intent => ({
    ...intent,
    score: intent.terms.reduce((total, term) => total + (text.includes(normalize(term)) ? (term.includes(" ") ? 3 : 1) : 0), 0)
  })).filter(intent => intent.score > 0).sort((a, b) => b.score - a.score);

  if (scores.length > 0) {
    const best = scores[0];
    const second = scores[1];
    if (second && second.score >= Math.max(2, best.score - 1) && second.id !== best.id) {
      return { text: `Veo que tu consulta puede involucrar más de un tema: ${best.id === "payments" || second.id === "payments" ? "pagos" : best.id} y ${second.id}.\n\n${best.text}\n\nAdemás, ${second.text.toLowerCase()}\n\n¿Quieres que nos enfoquemos primero en uno de esos puntos o prefieres registrar una sola solicitud con ambos detalles?`, showCreateRequest: true };
    }
    return { text: best.text };
  }

  if (hasAny(text, ["gracias", "muchas gracias", "te agradezco"])) {
    return { text: "¡Con gusto! 💜 Estoy aquí para ayudarte con tus gestiones de IDAT Te Acompaña. Puedes hacer otra consulta o pedirme que revise tus solicitudes." };
  }

  if (text.length < 16 || hasAny(text, ["no entiendo", "no se", "no sé", "ayuda", "que hago", "qué hago"])) {
    return { text: "Claro, lo vemos juntos. Para orientarte mejor, dime qué intentabas hacer, qué ocurrió y qué resultado esperabas.\n\nTambién puedes indicarme el área: académico, matrícula, pagos, trámites, EVA/soporte o seguimiento de tickets." };
  }

  return {
    text: `Gracias por explicarme tu situación, ${firstName}. Quiero orientarte sin inventar requisitos ni fechas. Para ubicar el camino correcto, necesito precisar tres cosas:\n\n1. ¿Tu consulta es académica, administrativa, económica o técnica?\n2. ¿En qué curso, trámite o plataforma ocurre?\n3. ¿Qué mensaje, resultado o dificultad estás viendo?\n\nCon esos datos puedo darte pasos más concretos. Si requiere revisar tu información institucional o tomar una decisión oficial, te ayudaré a preparar una solicitud para el asesor correspondiente.`,
    showCreateRequest: false
  };
}

export default function AssistantIA({
  onRequestAdvisor,
  onOpenTicket,
  studentName,
  program,
  tickets = []
}: AssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>(loadMessages);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const ticketMap = useMemo(() => new Map<string, AssistantTicket>(tickets.map(ticket => [ticket.code, ticket] as const)), [tickets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error("No se pudo guardar el historial de IDAT IA:", error);
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping, isOpen]);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  function sendMessage(value?: string) {
    const messageText = (value ?? input).trim();
    if (!messageText || isTyping) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      sender: "user",
      time: getCurrentTime()
    };

    const result = getResponse(messageText, { tickets, studentName, program });
    setMessages(previous => [...previous, userMessage]);
    setInput("");
    setIsTyping(true);

    timeoutRef.current = window.setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: result.text,
        sender: "bot",
        time: getCurrentTime(),
        ticketCodes: result.ticketCodes,
        showCreateRequest: result.showCreateRequest
      };
      setMessages(previous => [...previous, botMessage]);
      setIsTyping(false);
      timeoutRef.current = null;
    }, 520);
  }

  function clearChat() {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setMessages([welcomeMessage]);
    setInput("");
    setIsTyping(false);
  }

  const availableTickets = tickets.length;

  return (
    <div className="idat-ai-widget">
      <button
        className={`ai-floating-button ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(previous => !previous)}
        aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente"}
        aria-expanded={isOpen}
      >
        {isOpen ? <span className="ai-close-icon">×</span> : <span className="ai-bot-icon">✦</span>}
      </button>

      {isOpen && (
        <section className="ai-chat-panel" aria-label="Chat con IDAT IA">
          <header className="ai-chat-header">
            <div className="ai-avatar"><span>✦</span></div>
            <div className="ai-header-info">
              <strong>IDAT IA</strong>
              <span><i className="ai-online-dot" /> Orientación académica inteligente</span>
            </div>
            <button className="ai-header-action" onClick={clearChat} title="Nueva conversación" aria-label="Reiniciar conversación">↻</button>
            <button className="ai-header-action" onClick={() => setIsOpen(false)} title="Cerrar chat" aria-label="Cerrar chat">×</button>
          </header>

          <div className="ai-chat-intro">
            <div className="ai-intro-topline">
              <span className="ai-intro-icon">✦</span>
              <span className="ai-intro-label">CENTRO DE ACOMPAÑAMIENTO IDAT</span>
              <span className="ai-intro-pill">Disponible</span>
            </div>
            <strong>{studentName ? `¡Hola, ${studentName.split(/\s+/)[0]}! ¿Qué resolvemos hoy?` : "¿En qué podemos ayudarte?"}</strong>
            <p>Consulta temas académicos, administrativos, matrícula, pagos, plataformas y tus solicitudes. Escribe con naturalidad: puedo ayudarte a ordenar consultas relacionadas.</p>
            <small>{program ? `Programa: ${program} · ` : ""}{availableTickets} solicitud(es) asociada(s) a esta cuenta</small>
          </div>

          <div className="ai-chat-messages" aria-live="polite" aria-relevant="additions">
            {messages.map(message => (
              <div key={message.id} className={`ai-message-row ${message.sender}`}>
                {message.sender === "bot" && <div className="ai-message-avatar">✦</div>}
                <div className="ai-message-content">
                  <div className={`ai-message ${message.sender}`}>
                    {message.text}
                  </div>
                  <span className="ai-message-time">{message.time}</span>
                  {message.ticketCodes && message.ticketCodes.length > 0 && (
                    <div className="ai-ticket-result-list">
                      {message.ticketCodes.map(code => {
                        const ticket = ticketMap.get(code);
                        if (!ticket) return null;
                        return (
                          <button key={code} type="button" onClick={() => onOpenTicket?.(code)} disabled={!onOpenTicket}>
                            <span><b>{ticket.code}</b><small>{ticket.subject}</small></span>
                            <em>{ticket.status}</em>
                            <span aria-hidden="true">›</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {message.showCreateRequest && (
                    <button className="ai-inline-action" type="button" onClick={onRequestAdvisor} disabled={!onRequestAdvisor}>
                      ✨ Crear solicitud para recibir atención
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-message-row bot">
                <div className="ai-message-avatar">✦</div>
                <div className="ai-typing" aria-label="IDAT IA está escribiendo"><span /><span /><span /></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && !isTyping && (
            <div className="ai-suggestions">
              <span>✨ PRUEBA CON UNA DE ESTAS CONSULTAS</span>
              {suggestions.map((suggestion, index) => (
                <button key={suggestion} onClick={() => sendMessage(suggestion)}>
                  <span className="ai-suggestion-emoji" aria-hidden="true">{suggestionEmojis[index]}</span>
                  {suggestion}
                  <span className="ai-suggestion-arrow">›</span>
                </button>
              ))}
            </div>
          )}

          <form className="ai-chat-form" onSubmit={event => { event.preventDefault(); sendMessage(); }}>
            <input
              type="text"
              value={input}
              onChange={event => setInput(event.target.value)}
              placeholder="Escribe tu consulta con tus propias palabras..."
              disabled={isTyping}
              aria-label="Escribe tu mensaje"
            />
            <button type="submit" disabled={!input.trim() || isTyping} aria-label="Enviar mensaje">↑</button>
          </form>

          <div className="ai-human-handoff">
            <span>¿Necesitas que revisen tu caso?</span>
            <button type="button" onClick={onRequestAdvisor} disabled={!onRequestAdvisor}><span aria-hidden="true">👩‍💼</span> Crear solicitud para un asesor</button>
          </div>
          <footer className="ai-chat-footer">
            <span>🔒 Conversación guardada en este navegador</span>
            <span>Orientación digital · La información oficial la confirma el área responsable</span>
          </footer>
        </section>
      )}
    </div>
  );
}
