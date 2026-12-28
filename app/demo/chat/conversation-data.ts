export type Block = {
  title?: string
  text: string
  items?: string[]
  link?: { href: string; label: string }
}

type Scenario = "normal" | "plan" | "long" | "error"
type Model = "Guía" | "Guía detallada"

export type Turn = {
  id: string
  prompt: string
  model: Model
  scenario: Scenario
  blocks: Block[]
  revealed: number
  phase: "running" | "complete" | "stopped" | "error"
  feedback?: "useful" | "unhelpful"
}

export type Conversation = {
  id: string
  title: string
  draft: string
  turns: Turn[]
}

export const models: Model[] = ["Guía", "Guía detallada"]

export const suggestions = [
  "Dame una respuesta breve",
  "Prepara un plan detallado",
  "Simula un error recuperable",
]

const overview: Block = {
  text: "Para organizar un taller de reparación en la biblioteca, empieza con una sesión piloto de una hora. Elige una actividad que pueda terminarse en la mesa y reserva unos minutos para recoger lo aprendido.",
}

const plan: Block[] = [
  {
    title: "Antes del taller",
    text: "Reserva una sala accesible y divide el espacio en recepción, mesas de trabajo y una zona tranquila. Al anunciar el taller, explica qué objetos se pueden traer y qué materiales habrá.",
    items: [
      "Confirma una persona de apoyo por mesa y asigna quién recibe a cada participante.",
      "Prepara instrucciones impresas, con letra ampliada y ejemplos de cada paso.",
      "Deja libres los itinerarios y ofrece asientos en todas las estaciones.",
    ],
  },
  {
    title: "Durante la sesión",
    text: "Empieza con una demostración breve. Después, cada persona elige su ritmo y puede pedir ayuda antes de continuar.",
    items: [
      "10 minutos para bienvenida, materiales y elección de la actividad.",
      "35 minutos para la reparación guiada en grupos pequeños.",
      "15 minutos para compartir resultados, recoger y anotar preguntas.",
    ],
  },
  {
    title: "Cierre y recursos",
    text: "Pide una sugerencia de mejora y registra el material que hizo falta. Para el próximo encuentro, confirma el aforo y ajusta la duración a partir de lo observado.",
    link: {
      href: "https://www.ifla.org/",
      label: "Consultar recursos de IFLA",
    },
  },
]

const detailed: Block[] = [
  {
    title: "Una semana antes",
    text: "Revisa las inscripciones con el equipo y confirma cómo se puede llegar a la sala. Envía un recordatorio con el horario, una descripción de la entrada y un contacto para solicitar apoyos.",
    items: [
      "Prepara bolsas por actividad y deja una muestra terminada en cada mesa.",
      "Acuerda con el equipo cómo ofrecer ayuda sin interrumpir a quien prefiera trabajar por su cuenta.",
      "Reserva materiales de recambio y un espacio para objetos pendientes.",
    ],
  },
  ...plan,
  {
    title: "Si algo cambia",
    text: "Si la sala se llena, ofrece una segunda franja. Si falta material, reduce el número de pasos y guarda las actividades pendientes para otra sesión. Anuncia el cambio antes de reorganizar las mesas.",
  },
  {
    title: "Después del taller",
    text: "Separa las observaciones sobre la actividad de las observaciones sobre la sala. Envía un resumen a las personas que lo hayan solicitado y guarda una lista breve de ajustes para la siguiente sesión.",
    items: [
      "Comprueba cuánto tiempo ha requerido cada paso.",
      "Apunta qué instrucciones se han pedido en otro formato.",
      "Planifica el siguiente taller con el equipo de la biblioteca.",
    ],
  },
]

export function createTurn(id: string, prompt: string, model: Model): Turn {
  const request = prompt.toLocaleLowerCase("es")
  let scenario: Scenario = "normal"
  if (request.includes("error")) scenario = "error"
  else if (/detallad|detail|long|extens|larg/.test(request) || model === "Guía detallada")
    scenario = "long"
  else if (request.includes("plan")) scenario = "plan"

  const blocks =
    scenario === "long"
      ? [overview, ...detailed]
      : scenario === "plan"
        ? [overview, ...plan]
        : [overview]

  return { id, prompt, model, scenario, blocks, revealed: 0, phase: "running" }
}

export function blockText(block: Block) {
  return [block.title, block.text, ...(block.items ?? []), block.link?.label]
    .filter(Boolean)
    .join("\n")
}

function completedTurn(id: string, prompt: string, model: Model): Turn {
  const turn = createTurn(id, prompt, model)
  return { ...turn, revealed: turn.blocks.length, phase: "complete" }
}

export const initialConversations: Conversation[] = [
  {
    id: "workshop",
    title: "Taller en la biblioteca",
    draft: "",
    turns: [
      completedTurn(
        "workshop-intro",
        "¿Cómo empezamos a organizar el taller?",
        "Guía"
      ),
    ],
  },
  {
    id: "itinerary",
    title: "Programa de la sesión",
    draft: "",
    turns: [
      completedTurn(
        "itinerary-intro",
        "Prepara un plan detallado para la sesión.",
        "Guía detallada"
      ),
    ],
  },
]
