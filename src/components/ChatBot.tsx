"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useCart } from "@/context/CartContext";

/* ───────── types ───────── */
interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

interface CartAction {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}

interface QuickReply {
  label: string;
  value: string;
}

/* ───────── quick replies ───────── */
const QUICK_REPLIES: QuickReply[] = [
  { label: "🌿 What is Fulness?", value: "What is Fulness?" },
  { label: "🛒 Suggest a mayo!", value: "Can you suggest a mayo based on what's popular?" },
  { label: "📋 All products", value: "Show me all your products with prices" },
  { label: "🔥 Something spicy", value: "I want something spicy, what do you recommend?" },
  { label: "💰 Best value?", value: "What's the best value option?" },
];

/* ───────── component ───────── */
export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [unread, setUnread] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addItem } = useCart();

  // Conversation history for the API
  const conversationRef = useRef<{ role: string; content: string }[]>([]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  /* ── Add to cart helper ── */
  const addToCart = useCallback((actions: CartAction[]) => {
    if (!actions.length) return;
    for (const action of actions) {
      addItem(action.productId, action.quantity);
    }
  }, [addItem]);

  /* ── Call Cerebras AI API ── */
  const getAIResponse = useCallback(
    async (userText: string): Promise<{ reply: string; cartActions: CartAction[] }> => {
      conversationRef.current.push({ role: "user", content: userText });

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: conversationRef.current.slice(-20),
          }),
        });

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const data = await res.json();
        conversationRef.current.push({ role: "assistant", content: data.reply });

        return {
          reply: data.reply,
          cartActions: data.cartActions || [],
        };
      } catch (err) {
        console.error("Chat error:", err);
        conversationRef.current.pop();
        return {
          reply: "Oops, something went wrong on my end! 😅 Please try again in a moment. If the issue persists, reach out to us at **hello@fulness.in**",
          cartActions: [],
        };
      }
    },
    []
  );

  /* ── initial greeting ── */
  const openChat = () => {
    setIsOpen(true);
    setUnread(0);
    if (!hasGreeted) {
      setHasGreeted(true);
      setIsTyping(true);
      setTimeout(() => {
        const greetText =
          "Hey there! 👋 I'm the Fulness Bot, powered by AI.\n\nI can help you with:\n🌿 Product info & recommendations\n🛒 Adding items to your cart automatically\n📋 Ingredients & nutrition\n🚚 Delivery & orders\n\nJust ask me anything, or tap a quick reply below! 👇";
        setMessages([
          {
            id: "greet",
            role: "assistant",
            text: greetText,
            timestamp: new Date(),
          },
        ]);
        conversationRef.current.push({ role: "assistant", content: greetText });
        setIsTyping(false);
      }, 600);
    }
  };

  /* ── send message ── */
  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    const { reply, cartActions } = await getAIResponse(text.trim());

    // Handle cart actions
    if (cartActions.length > 0) {
      addToCart(cartActions);
    }

    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      text:
        cartActions.length > 0
          ? `${reply}\n\n✅ ${cartActions.map((a) => `**${a.productName}** (x${a.quantity})`).join(", ")} added to your cart!`
          : reply,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);

    if (!isOpen) {
      setUnread((u) => u + 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickReply = (value: string) => {
    sendMessage(value);
  };

  /* ── format text with bold markdown ── */
  const formatText = (text: string) => {
    return text.split("\n").map((line, i) => {
      const formatted = line.replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="font-semibold text-(--green-light)">$1</strong>'
      );
      return (
        <span key={i}>
          {i > 0 && <br />}
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
        </span>
      );
    });
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      {/* ─── Floating Chat Button ─── */}
      <button
        onClick={() => (isOpen ? setIsOpen(false) : openChat())}
        className="chatbot-fab"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <div className={`chatbot-fab-icon ${isOpen ? "chatbot-fab-icon-close" : ""}`}>
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
            </svg>
          )}
        </div>
        {unread > 0 && !isOpen && (
          <span className="chatbot-unread">{unread}</span>
        )}
      </button>

      {/* ─── Chat Window ─── */}
      <div className={`chatbot-window ${isOpen ? "chatbot-window-open" : ""}`}>
        {/* Header */}
        <div className="chatbot-header">
          <div className="flex items-center gap-3">
            <div className="chatbot-avatar">
              <span className="text-lg">🌿</span>
            </div>
            <div>
              <h3 className="font-semibold text-sm text-(--bg-cream)">Fulness Bot</h3>
              <p className="text-[11px] text-(--green-light) flex items-center gap-1">
                <span className="chatbot-status-dot" />
                Powered by Llama 3.1 AI
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/40 hover:text-white/80 transition p-1"
            aria-label="Close chat"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chatbot-msg ${msg.role === "user" ? "chatbot-msg-user" : "chatbot-msg-bot"}`}
            >
              {msg.role === "assistant" && <div className="chatbot-msg-avatar">🌿</div>}
              <div
                className={`chatbot-bubble ${msg.role === "user" ? "chatbot-bubble-user" : "chatbot-bubble-bot"}`}
              >
                <div className="text-[13px] leading-relaxed">{formatText(msg.text)}</div>
                <span className="chatbot-time">{formatTime(msg.timestamp)}</span>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="chatbot-msg chatbot-msg-bot">
              <div className="chatbot-msg-avatar">🌿</div>
              <div className="chatbot-bubble chatbot-bubble-bot">
                <div className="chatbot-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          {/* Quick replies */}
          {messages.length <= 1 && !isTyping && hasGreeted && (
            <div className="chatbot-quick-replies">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.value}
                  onClick={() => handleQuickReply(qr.value)}
                  className="chatbot-quick-btn"
                >
                  {qr.label}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="chatbot-input-area">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything, or say 'order Classic Herb'..."
            className="chatbot-input"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="chatbot-send-btn"
            aria-label="Send message"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>

        {/* Powered-by footer */}
        <div className="chatbot-footer">
          <span>
            Powered by <strong>Cerebras</strong> ⚡ Llama 3.1
          </span>
        </div>
      </div>
    </>
  );
}
