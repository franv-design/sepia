import { useLanguage } from "@/app/language"
import type { Block } from "./conversation-data"
const english: Record<string, string> = {
  "Dame una respuesta breve": "Give me a short answer",
  "Prepara un plan detallado": "Prepare a detailed plan",
  "Simula un error recuperable": "Simulate a recoverable error",
  "Para organizar un taller de reparación en la biblioteca, empieza con una sesión piloto de una hora. Elige una actividad que pueda terminarse en la mesa y reserva unos minutos para recoger lo aprendido.":
    "Start with a one-hour pilot for the library repair workshop. Choose an activity people can finish at the table and set aside a few minutes to collect feedback.",
  "Antes del taller": "Before the workshop",
  "Reserva una sala accesible y divide el espacio en recepción, mesas de trabajo y una zona tranquila. Al anunciar el taller, explica qué objetos se pueden traer y qué materiales habrá.":
    "Book an accessible room with a reception area, worktables and a quiet space. Explain what people can bring and what materials will be available.",
  "Confirma una persona de apoyo por mesa y asigna quién recibe a cada participante.":
    "Assign a helper to each table and decide who will welcome participants.",
  "Prepara instrucciones impresas, con letra ampliada y ejemplos de cada paso.":
    "Print large-type instructions with examples for each step.",
  "Deja libres los itinerarios y ofrece asientos en todas las estaciones.":
    "Keep routes clear and offer seating at every station.",
  "Durante la sesión": "During the session",
  "Empieza con una demostración breve. Después, cada persona elige su ritmo y puede pedir ayuda antes de continuar.":
    "Start with a short demonstration. Let participants work at their own pace and ask for help before moving on.",
  "10 minutos para bienvenida, materiales y elección de la actividad.":
    "10 minutes for introductions, materials and choosing an activity.",
  "35 minutos para la reparación guiada en grupos pequeños.":
    "35 minutes for guided repairs in small groups.",
  "15 minutos para compartir resultados, recoger y anotar preguntas.":
    "15 minutes to share results, tidy up and record questions.",
  "Cierre y recursos": "Wrap-up and resources",
  "Pide una sugerencia de mejora y registra el material que hizo falta. Para el próximo encuentro, confirma el aforo y ajusta la duración a partir de lo observado.":
    "Ask for one suggestion and record missing materials. Confirm capacity and adjust the length of the next workshop based on what you observed.",
  "Consultar recursos de IFLA": "Explore IFLA resources",
  "Una semana antes": "One week before",
  "Revisa las inscripciones con el equipo y confirma cómo se puede llegar a la sala. Envía un recordatorio con el horario, una descripción de la entrada y un contacto para solicitar apoyos.":
    "Review registrations with the team and check the route to the room. Send a reminder with times, entrance details and a contact for support requests.",
  "Prepara bolsas por actividad y deja una muestra terminada en cada mesa.":
    "Pack kits for each activity and leave a finished example on each table.",
  "Acuerda con el equipo cómo ofrecer ayuda sin interrumpir a quien prefiera trabajar por su cuenta.":
    "Agree on ways to offer help without interrupting independent work.",
  "Reserva materiales de recambio y un espacio para objetos pendientes.":
    "Reserve spare materials and space for unfinished items.",
  "Si algo cambia": "If plans change",
  "Si la sala se llena, ofrece una segunda franja. Si falta material, reduce el número de pasos y guarda las actividades pendientes para otra sesión. Anuncia el cambio antes de reorganizar las mesas.":
    "Offer a second time slot if the room fills up. If supplies run low, simplify the steps and save unfinished activities for another session. Explain changes before moving tables.",
  "Después del taller": "After the workshop",
  "Separa las observaciones sobre la actividad de las observaciones sobre la sala. Envía un resumen a las personas que lo hayan solicitado y guarda una lista breve de ajustes para la siguiente sesión.":
    "Separate feedback on the activity from feedback on the room. Send a summary to anyone who requested one and list adjustments for next time.",
  "Comprueba cuánto tiempo ha requerido cada paso.":
    "Check how long each step took.",
  "Apunta qué instrucciones se han pedido en otro formato.":
    "Note which instructions people requested in another format.",
  "Planifica el siguiente taller con el equipo de la biblioteca.":
    "Plan the next workshop with library staff.",
  "Taller en la biblioteca": "Library workshop",
  "¿Cómo empezamos a organizar el taller?":
    "How do we start organising the workshop?",
  "Programa de la sesión": "Session agenda",
  "Prepara un plan detallado para la sesión.":
    "Prepare a detailed plan for the session.",
  Guía: "Guide",
  "Guía detallada": "Detailed guide",
  "Conversación sin título": "Untitled conversation",
  "Respuesta copiada.": "Response copied.",
  "No se pudo copiar. Puedes seleccionar el texto de la respuesta.":
    "Copy failed. You can select the response text.",
  "Valoración guardada.": "Rating saved.",
  "Valoración retirada.": "Rating removed.",
  "Generando respuesta…": "Generating response…",
  "Respuesta lista.": "Response ready.",
  "Generación detenida.": "Generation stopped.",
  "No se pudo generar la respuesta. Puedes reintentar.":
    "Could not generate a response. Try again.",
}
export function useChatLanguage() {
  const { language, t } = useLanguage()
  function translate(text: string) {
    return language === "en" ? (english[text] ?? text) : text
  }
  function localBlock(block: Block): Block {
    return {
      ...block,
      title: block.title && translate(block.title),
      text: translate(block.text),
      items: block.items?.map(translate),
      link: block.link && { ...block.link, label: translate(block.link.label) },
    }
  }
  return { t, translate, localBlock }
}
