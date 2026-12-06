import { useState } from "react";
import { MessageCircle, Send, X, Sparkles, LoaderCircle } from "lucide-react";

type ChatMessage = { role: "user" | "assistant"; content: string };

export default function QuintinoAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Olá! Eu sou o Quintino IA, assistente da DigitalQuintino. 😊\n\nPosso ajudar você a encontrar o e-book ideal. Todos custam R$ 29,90. O que você gostaria de aprender ou melhorar?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível responder agora.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", content: error instanceof Error ? error.message : "Tive um problema ao responder. Tente novamente." }]);
    } finally {
      setLoading(false);
    }
  }

  return <>
    {open && <section className="quintino-chat" aria-label="Conversa com Quintino IA">
      <header className="quintino-chat__header">
        <span className="quintino-chat__avatar"><Sparkles size={19} /></span>
        <span><strong>Quintino IA</strong><small>Assistente DigitalQuintino</small></span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Fechar conversa"><X size={20} /></button>
      </header>
      <div className="quintino-chat__messages" aria-live="polite">
        {messages.map((message, index) => <div key={index} className={`quintino-chat__message quintino-chat__message--${message.role}`}>{message.content}</div>)}
        {loading && <div className="quintino-chat__typing"><LoaderCircle size={16} className="quintino-chat__spinner" /> Quintino IA está digitando...</div>}
      </div>
      <form className="quintino-chat__form" onSubmit={sendMessage}>
        <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Digite sua pergunta..." maxLength={1000} aria-label="Sua mensagem" />
        <button type="submit" disabled={!input.trim() || loading} aria-label="Enviar mensagem"><Send size={18} /></button>
      </form>
      <p className="quintino-chat__disclaimer">Respostas geradas por IA. Confira os detalhes do produto antes de comprar.</p>
    </section>}
    <button type="button" className={`quintino-chat-launcher ${open ? "is-open" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar Quintino IA" : "Conversar com Quintino IA"}>
      {open ? <X size={23} /> : <><MessageCircle size={22} /><span>Fale com Quintino IA</span></>}
    </button>
  </>;
}
