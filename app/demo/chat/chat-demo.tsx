"use client"
import { useChatLanguage } from "./chat-language"

import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  MessageSquareIcon,
  PlusIcon,
  RotateCwIcon,
  SquareIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  type LucideIcon,
} from "lucide-react"

import { useButtonTouchFeedback } from "@/components/adaptive/button-touch-feedback"
import {
  PreferenceContext,
  useAdaptiveBinding,
} from "@/components/adaptive/preferences"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import {
  blockText,
  createTurn,
  initialConversations,
  models,
  suggestions,
  type Conversation,
  type Turn,
} from "./conversation-data"
import styles from "./chat.module.css"

type Thread = Conversation & { latestRun?: string }

const phaseMessages = {
  running: "Generando respuesta…",
  complete: "Respuesta lista.",
  stopped: "Generación detenida.",
  error: "No se pudo generar la respuesta. Puedes reintentar.",
}

function MessageAction({
  label,
  explicitLabel,
  pressed,
  disabled,
  onClick,
  icon: Icon,
}: {
  label: string
  explicitLabel: string
  pressed?: boolean
  disabled?: boolean
  onClick: () => void
  icon: LucideIcon
}) {
  const explicit = useContext(PreferenceContext)?.presentation === "explicit"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size={explicit ? "default" : "icon"}
          aria-label={explicit ? undefined : label}
          aria-pressed={pressed}
          aria-disabled={disabled || undefined}
          className={styles.messageAction}
          onClick={() => {
            if (!disabled) onClick()
          }}
        >
          <Icon aria-hidden="true" />
          {explicit && explicitLabel}
        </Button>
      </TooltipTrigger>
      {!explicit && <TooltipContent sideOffset={6}>{label}</TooltipContent>}
    </Tooltip>
  )
}

export function ChatDemo() {
  return (
    <TooltipProvider delayDuration={350}>
      <ChatWorkspace />
    </TooltipProvider>
  )
}
function ChatWorkspace() {
  const { t, translate, localBlock } = useChatLanguage()
  function title(thread: Thread) {
    return !thread.turns.length ||
      initialConversations.some((item) => item.id === thread.id)
      ? translate(thread.title)
      : thread.title
  }
  const binding = useAdaptiveBinding()
  const { legibility, presentation } = useContext(PreferenceContext)!
  const structured = presentation === "explicit"
  const touchFeedback = useButtonTouchFeedback()
  const [threads, setThreads] = useState<Thread[]>(initialConversations)
  const [activeId, setActiveId] = useState(initialConversations[0].id)
  const [historyOpen, setHistoryOpen] = useState(true)
  const [model, setModel] = useState(models[0])
  const [notice, setNotice] = useState<{ id: string; message: string }>()
  const viewport = useRef<HTMLDivElement>(null)
  const prompt = useRef<HTMLTextAreaElement>(null)
  const composing = useRef(false)
  const sequence = useRef(0)
  const previousThread = useRef<string>(null)
  const positions = useRef(new Map<string, { top: number; follow: boolean }>())

  const active = threads.find((thread) => thread.id === activeId)!
  const running = active.turns.find((turn) => turn.phase === "running")
  const latest = active.turns.find((turn) => turn.id === active.latestRun)
  const status = latest && phaseMessages[latest.phase]

  useEffect(() => {
    if (!running) return

    const timeout = window.setTimeout(
      () => {
        setThreads((current) =>
          current.map((thread) =>
            thread.id !== activeId
              ? thread
              : {
                  ...thread,
                  turns: thread.turns.map((turn) => {
                    if (turn.id !== running.id || turn.phase !== "running")
                      return turn
                    if (turn.scenario === "error")
                      return { ...turn, phase: "error" }
                    const revealed = turn.revealed + 1
                    return {
                      ...turn,
                      revealed,
                      phase:
                        revealed === turn.blocks.length
                          ? "complete"
                          : "running",
                    }
                  }),
                }
          )
        )
      },
      running.revealed === 0 ? 850 : 700
    )

    return () => window.clearTimeout(timeout)
  }, [activeId, running])

  useLayoutEffect(() => {
    const element = viewport.current
    if (!element) return
    const saved = positions.current.get(activeId)
    if (previousThread.current !== activeId) {
      // Open seeded history at the beginning. Restore the position on later visits.
      element.scrollTop = saved?.follow
        ? element.scrollHeight
        : (saved?.top ?? 0)
      previousThread.current = activeId
    } else if (saved?.follow) {
      element.scrollTop = element.scrollHeight
    }
    positions.current.set(activeId, {
      top: element.scrollTop,
      follow:
        element.scrollHeight - element.scrollTop - element.clientHeight <= 16,
    })
  }, [activeId, active.turns, legibility, presentation, historyOpen])

  function recordScroll(element: HTMLDivElement) {
    positions.current.set(activeId, {
      top: element.scrollTop,
      follow:
        element.scrollHeight - element.scrollTop - element.clientHeight <= 16,
    })
  }

  function goToRecent() {
    const element = viewport.current
    if (element) {
      element.scrollTop = element.scrollHeight
      recordScroll(element)
    }
  }

  function updateActive(update: (thread: Thread) => Thread) {
    setThreads((current) =>
      current.map((thread) =>
        thread.id === activeId ? update(thread) : thread
      )
    )
  }

  function stop() {
    if (!running) return
    updateActive((thread) => ({
      ...thread,
      turns: thread.turns.map((turn) =>
        turn.phase === "running" ? { ...turn, phase: "stopped" } : turn
      ),
    }))
  }

  function openConversation(id: string) {
    if (id === activeId) return
    stop()
    setNotice(undefined)
    setActiveId(id)
  }

  function newConversation() {
    const id = "conversation-" + ++sequence.current
    setThreads((current) => [
      { id, title: "Conversación sin título", draft: "", turns: [] },
      ...current,
    ])
    openConversation(id)
    prompt.current?.focus()
  }

  function setDraft(draft: string) {
    updateActive((thread) => ({ ...thread, draft }))
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = active.draft.trim()
    if (running || !text || composing.current) return

    const turn = createTurn("turn-" + ++sequence.current, text, model)
    positions.current.set(activeId, { top: 0, follow: true })
    setNotice(undefined)
    updateActive((thread) => ({
      ...thread,
      title: thread.turns.length
        ? thread.title
        : Array.from(text.replace(/\s+/g, " ")).slice(0, 72).join(""),
      draft: "",
      latestRun: turn.id,
      turns: [...thread.turns, turn],
    }))
  }

  function regenerate(turn: Turn) {
    if (running) return
    prompt.current?.focus()
    setNotice(undefined)
    updateActive((thread) => ({
      ...thread,
      latestRun: turn.id,
      turns: thread.turns.map((item) =>
        item.id === turn.id
          ? {
              ...item,
              revealed: 0,
              feedback: undefined,
              scenario: item.scenario === "error" ? "normal" : item.scenario,
              phase: "running",
            }
          : item
      ),
    }))
  }

  async function copy(turn: Turn) {
    let message = "Respuesta copiada."
    try {
      await navigator.clipboard.writeText(
        turn.blocks
          .slice(0, turn.revealed)
          .map(localBlock)
          .map(blockText)
          .join("\n\n")
      )
    } catch {
      message =
        "No se pudo copiar. Puedes seleccionar el texto de la respuesta."
    }
    setNotice({ id: activeId, message })
  }

  function feedback(turn: Turn, value: NonNullable<Turn["feedback"]>) {
    const selection = turn.feedback === value ? undefined : value
    updateActive((thread) => ({
      ...thread,
      turns: thread.turns.map((item) =>
        item.id === turn.id ? { ...item, feedback: selection } : item
      ),
    }))
    setNotice({
      id: activeId,
      message: selection ? "Valoración guardada." : "Valoración retirada.",
    })
  }

  return (
    <div
      {...binding}
      {...touchFeedback}
      className={styles.workspace}
      data-history-open={historyOpen}
      data-structured={structured}
    >
      <section className={styles.topbar} aria-labelledby="chat-title">
        <div>
          <h1 id="chat-title">{t("Chat de planificación", "Planning chat")}</h1>
          <p>{t("Sepia · Simulación local", "Sepia · Local simulation")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            aria-controls="chat-history"
            aria-expanded={historyOpen}
            onClick={() => setHistoryOpen(!historyOpen)}
          >
            {historyOpen
              ? t("Ocultar historial", "Hide history")
              : t("Mostrar historial", "Show history")}
          </Button>
        </div>
      </section>

      <nav
        id="chat-history"
        aria-label={t("Conversaciones", "Conversations")}
        className={styles.history}
        hidden={!historyOpen}
      >
        <Button
          type="button"
          variant="outline"
          className={styles.newButton}
          onClick={newConversation}
        >
          <PlusIcon /> {t("Nueva conversación", "New conversation")}
        </Button>
        <h2>{t("Historial", "History")}</h2>
        <ul className={styles.historyList}>
          {threads.map((thread) => (
            <li key={thread.id}>
              <Button
                type="button"
                variant="ghost"
                aria-current={thread.id === activeId ? "true" : undefined}
                className={styles.threadButton}
                onClick={() => openConversation(thread.id)}
              >
                <MessageSquareIcon aria-hidden="true" className="shrink-0" />
                <span className="min-w-0 flex-1">{title(thread)}</span>
                <CheckIcon
                  aria-hidden="true"
                  className={`shrink-0 ${styles.threadCheck}`}
                />
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <main id="main" tabIndex={-1} className={styles.main}>
        <div className={styles.threadHeader}>
          <h2 id="chat-thread-title">{title(active)}</h2>
          {active.turns.length > 0 && (
            <Button type="button" variant="ghost" onClick={goToRecent}>
              <ArrowDownIcon /> {t("Ir al final", "Jump to latest")}
            </Button>
          )}
        </div>
        <div
          ref={viewport}
          className={styles.viewport}
          role="region"
          aria-label={t("Mensajes", "Messages")}
          tabIndex={0}
          onScroll={(event) => recordScroll(event.currentTarget)}
        >
          <div className={styles.transcript}>
            {!active.turns.length && (
              <div className={styles.empty}>
                <h3>
                  {t(
                    "¿Qué quieres planificar?",
                    "What would you like to plan?"
                  )}
                </h3>
                <p>
                  {t(
                    "Prueba a organizar un taller de reparación en la biblioteca con una consulta propia o una de estas sugerencias.",
                    "Try organising a repair workshop at the library. Write your own request or use a suggestion."
                  )}
                </p>
                <ul className={styles.suggestions}>
                  {suggestions.map(translate).map((text) => (
                    <li key={text}>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setDraft(text)
                          prompt.current?.focus()
                        }}
                      >
                        {text}
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {active.turns.map((turn) => (
              <div className={styles.turn} key={turn.id}>
                <article className={styles.user}>
                  <h3>{t("Tú", "You")}</h3>
                  <p className="lcl-reading">
                    {turn.id.endsWith("-intro")
                      ? translate(turn.prompt)
                      : turn.prompt}
                  </p>
                </article>
                <article className={styles.reply}>
                  <h3>
                    {t("Asistente", "Assistant")}{" "}
                    <span>· {translate(turn.model)}</span>
                  </h3>
                  {turn.revealed > 0 && (
                    <div className={`${styles.reading} lcl-reading`}>
                      {turn.blocks
                        .slice(0, turn.revealed)
                        .map(localBlock)
                        .map((block, index) => (
                          <div className={styles.block} key={index}>
                            {block.title && <h4>{block.title}</h4>}
                            <p>{block.text}</p>
                            {block.items && (
                              <ul>
                                {block.items.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            )}
                            {block.link && (
                              <div>
                                <Button
                                  asChild
                                  variant="link"
                                  className={styles.resource}
                                >
                                  <a href={block.link.href}>
                                    {block.link.label}
                                  </a>
                                </Button>
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                  {turn.phase === "error" && (
                    <div className={styles.error}>
                      <p>{translate(phaseMessages.error)}</p>
                      <Button
                        type="button"
                        variant="outline"
                        aria-disabled={!!running || undefined}
                        onClick={() => regenerate(turn)}
                      >
                        <RotateCwIcon /> {t("Reintentar", "Retry")}
                      </Button>
                    </div>
                  )}
                  {turn.phase === "stopped" && (
                    <p className={styles.auxiliary}>
                      {translate(phaseMessages.stopped)}
                    </p>
                  )}
                  {(turn.phase === "complete" || turn.phase === "stopped") && (
                    <div
                      className={styles.actions}
                      role="group"
                      aria-label={t(
                        "Acciones de respuesta",
                        "Response actions"
                      )}
                    >
                      {turn.revealed > 0 && (
                        <MessageAction
                          label={t("Copiar respuesta", "Copy response")}
                          explicitLabel={t("Copiar", "Copy")}
                          icon={CopyIcon}
                          onClick={() => void copy(turn)}
                        />
                      )}
                      <MessageAction
                        label={t("Regenerar respuesta", "Regenerate response")}
                        explicitLabel={t("Regenerar", "Regenerate")}
                        icon={RotateCwIcon}
                        disabled={!!running}
                        onClick={() => regenerate(turn)}
                      />
                      {turn.revealed > 0 && (
                        <>
                          <MessageAction
                            label={t("Respuesta útil", "Helpful response")}
                            explicitLabel={t("Útil", "Helpful")}
                            icon={ThumbsUpIcon}
                            pressed={turn.feedback === "useful"}
                            onClick={() => feedback(turn, "useful")}
                          />
                          <MessageAction
                            label={t(
                              "Respuesta poco útil",
                              "Unhelpful response"
                            )}
                            explicitLabel={t("No útil", "Unhelpful")}
                            icon={ThumbsDownIcon}
                            pressed={turn.feedback === "unhelpful"}
                            onClick={() => feedback(turn, "unhelpful")}
                          />
                        </>
                      )}
                    </div>
                  )}
                </article>
              </div>
            ))}
          </div>
        </div>

        <form
          className={styles.composer}
          aria-label={t("Escribir mensaje", "Write a message")}
          onSubmit={send}
        >
          <div className={styles.composerInner}>
            <div className={styles.labelRow}>
              <Label htmlFor="chat-prompt">{t("Mensaje", "Message")}</Label>
              <p role="status" className={styles.status}>
                {status && translate(status)}
              </p>
            </div>
            <Textarea
              ref={prompt}
              id="chat-prompt"
              value={active.draft}
              rows={2}
              aria-describedby="chat-keyboard-help"
              placeholder={t("Escribe tu consulta…", "Type your request…")}
              onChange={(event) => setDraft(event.target.value)}
              onCompositionStart={() => {
                composing.current = true
              }}
              onCompositionEnd={() => {
                composing.current = false
              }}
              onKeyDown={(event) => {
                if (
                  event.key !== "Enter" ||
                  event.shiftKey ||
                  event.nativeEvent.isComposing ||
                  event.nativeEvent.keyCode === 229 ||
                  composing.current
                )
                  return
                event.preventDefault()
                event.currentTarget.form?.requestSubmit()
              }}
            />
            <div className={styles.composerControls}>
              <Select
                value={model}
                onValueChange={(value) => {
                  const selected = models.find((item) => item === value)
                  if (selected) setModel(selected)
                }}
              >
                <SelectTrigger aria-label={t("Modelo", "Model")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  align="start"
                  collisionPadding={8}
                >
                  {models.map((item) => (
                    <SelectItem value={item} key={item}>
                      {translate(item)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                type={running ? "button" : "submit"}
                aria-disabled={(!running && !active.draft.trim()) || undefined}
                variant={running ? "outline" : "default"}
                onClick={running ? stop : undefined}
              >
                {running ? (
                  <>
                    <SquareIcon /> {t("Detener generación", "Stop generating")}
                  </>
                ) : (
                  <>
                    <ArrowUpIcon /> {t("Enviar", "Send")}
                  </>
                )}
              </Button>
            </div>
            <div className={styles.labelRow}>
              <p id="chat-keyboard-help" className={styles.auxiliary}>
                {t(
                  "Enter para enviar · Mayús + Enter para un salto de línea",
                  "Enter to send · Shift + Enter for a new line"
                )}
              </p>
              <p role="status" className={styles.status}>
                {notice?.id === activeId ? translate(notice.message) : ""}
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
