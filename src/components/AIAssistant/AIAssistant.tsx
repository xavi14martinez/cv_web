import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./AIAssistant.module.css";
import {
  ChatServiceError,
  MAX_MESSAGE_LENGTH,
  sendMessage,
} from "../../services/aiAssistant.service";
import { normalizeAssistantMarkdown } from "../../utils/assistantMarkdown";
import { useI18n } from "../../i18n/useI18n";

type Message = {
  id: number;
  role: "assistant" | "user";
  content: string;
};

const MAX_LOCAL_MESSAGES = 40;

export default function AIAssistant() {
  const { locale, copy } = useI18n();
  const nextMessageId = useRef(0);
  const floatingButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const displayedMessages: Message[] = [
    {
      id: -1,
      role: "assistant",
      content: copy.aiAssistant.welcome,
    },
    ...messages,
  ];

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      inputRef.current?.focus();
      return;
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      floatingButtonRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const messagesContainer = messagesRef.current;

    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }, [isOpen, displayedMessages.length, isLoading]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = input.trim();

    if (!trimmedMessage || isLoading) return;

    const userMessage: Message = {
      id: nextMessageId.current++,
      role: "user",
      content: trimmedMessage,
    };

    setMessages((previous) => [...previous, userMessage].slice(-MAX_LOCAL_MESSAGES));
    setInput("");
    setIsLoading(true);

    try {
      const response = await sendMessage(
        trimmedMessage,
        locale,
        displayedMessages.map(({ role, content }) => ({
          role,
          content,
        })),
      );

      const assistantMessage: Message = {
        id: nextMessageId.current++,
        role: "assistant",
        content: response,
      };

      setMessages((previous) =>
        [...previous, assistantMessage].slice(-MAX_LOCAL_MESSAGES),
      );
    } catch (error) {
      let errorMessage = copy.aiAssistant.error;

      if (error instanceof ChatServiceError) {
        switch (error.code) {
          case "INVALID_MESSAGE":
            errorMessage = copy.aiAssistant.error;
            break;

          case "EMPTY_RESPONSE":
            errorMessage = copy.aiAssistant.emptyResponse;
            break;

          case "SERVICE_UNAVAILABLE":
            errorMessage = copy.aiAssistant.serviceUnavailable;
            break;

          case "QUOTA_EXHAUSTED":
            errorMessage = copy.aiAssistant.quotaExhausted;
            break;

          case "RATE_LIMITED":
            errorMessage = copy.aiAssistant.rateLimited;
            break;

          case "SERVICE_CONFIGURATION_ERROR":
          case "INTERNAL_ERROR":
            errorMessage = copy.aiAssistant.serviceError;
            break;
        }
      }

      const assistantMessage: Message = {
        id: nextMessageId.current++,
        role: "assistant",
        content: errorMessage,
      };

      setMessages((previous) =>
        [...previous, assistantMessage].slice(-MAX_LOCAL_MESSAGES),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {isOpen && (
        <section className={styles.chatWindow} aria-label={copy.aiAssistant.title}>
          <header className={styles.header}>
            <div>
              <span className={styles.status} aria-hidden="true" />
              <strong>{copy.aiAssistant.title}</strong>
              <p>{copy.aiAssistant.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.aiAssistant.close}
              className={styles.closeButton}
            >
              ×
            </button>
          </header>

          <div
            ref={messagesRef}
            className={styles.messages}
            role="log"
            aria-label={copy.aiAssistant.title}
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={isLoading}
          >
            {displayedMessages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user" ? styles.userMessage : styles.assistantMessage
                }
              >
                {message.role === "assistant" ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      a: ({ ...props }) => (
                        <a {...props} target="_blank" rel="noopener noreferrer" />
                      ),
                    }}
                  >
                    {normalizeAssistantMarkdown(message.content)}
                  </ReactMarkdown>
                ) : (
                  message.content
                )}
              </div>
            ))}

            {isLoading && (
              <div className={styles.assistantMessage} aria-hidden="true">
                {copy.aiAssistant.typing}
              </div>
            )}
          </div>

          <form className={styles.inputArea} onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={copy.aiAssistant.placeholder}
              aria-label={copy.aiAssistant.placeholderAria}
              maxLength={MAX_MESSAGE_LENGTH}
              disabled={isLoading}
            />

            <button type="submit" disabled={!input.trim() || isLoading}>
              {copy.aiAssistant.send}
            </button>
          </form>
        </section>
      )}

      <button
        ref={floatingButtonRef}
        type="button"
        className={styles.floatingButton}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? copy.aiAssistant.close : copy.aiAssistant.open}
        aria-expanded={isOpen}
      >
        {isOpen ? "×" : <Bot size={22} strokeWidth={1.8} />}
      </button>
    </div>
  );
}
