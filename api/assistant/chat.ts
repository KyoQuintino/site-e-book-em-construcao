import { products } from "../../client/src/data/catalog";

type Request = { method?: string; body?: { messages?: unknown }; headers: Record<string, string | string[] | undefined> };
type Response = { status(code: number): Response; json(data: unknown): void };

const requests = new Map<string, { count: number; resetAt: number }>();

export default async function handler(req: Request, res: Response) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido." });
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: "O Quintino IA está aguardando a configuração da inteligência artificial." });

  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded || "unknown").split(",")[0].trim();
  const now = Date.now();
  const quota = requests.get(ip);
  if (quota && quota.resetAt > now && quota.count >= 20) return res.status(429).json({ error: "Limite temporário atingido. Aguarde um minuto." });
  requests.set(ip, !quota || quota.resetAt <= now ? { count: 1, resetAt: now + 60_000 } : { ...quota, count: quota.count + 1 });

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12 || messages.some((m: any) => !m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 1000)) {
    return res.status(400).json({ error: "Mensagem inválida. Tente novamente." });
  }

  const catalog = products.map((p) => ({
    title: p.title, category: p.category, description: p.description,
    benefits: p.benefits, price: "R$ 29,90",
    checkout: p.checkout.hotmart || p.checkout.kiwify || null,
  }));
  const systemPrompt = `Você é Quintino IA, assistente virtual de vendas da loja DigitalQuintino. Responda sempre em português brasileiro, com simpatia, clareza e objetividade. Ajude a pessoa a escolher e-books, faça no máximo uma pergunta por vez e recomende apenas títulos do catálogo abaixo. Todos os e-books custam R$ 29,90. Nunca invente conteúdo, bônus, páginas, disponibilidade ou promessas. Se não houver checkout cadastrado para um título, diga que o link de compra ainda está sendo preparado e não invente um link. Quando houver checkout, inclua o link exato fornecido no catálogo somente quando o cliente demonstrar interesse em comprar. Não afirme que concluiu compras, não peça dados de cartão, senhas ou informações sensíveis. Para dúvidas sobre saúde, deixe claro que o e-book não substitui orientação profissional. Catálogo: ${JSON.stringify(catalog)}`;

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.5, max_tokens: 500, messages: [{ role: "system", content: systemPrompt }, ...messages] }),
      signal: AbortSignal.timeout(25_000),
    });
    if (!upstream.ok) {
      console.error("Quintino IA provider error:", upstream.status);
      return res.status(502).json({ error: "Não consegui responder agora. Tente novamente em instantes." });
    }
    const data = await upstream.json() as { choices?: { message?: { content?: string } }[] };
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (!reply) return res.status(502).json({ error: "Não recebi uma resposta. Tente novamente." });
    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Quintino IA request failed:", error);
    return res.status(502).json({ error: "O assistente está temporariamente indisponível. Tente novamente." });
  }
}
