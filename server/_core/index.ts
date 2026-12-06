import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { products } from "../../client/src/data/catalog";

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  const assistantRequests = new Map<string, { count: number; resetAt: number }>();
  app.post("/api/assistant/chat", async (req, res) => {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return res.status(503).json({ error: "O assistente está em configuração. Tente novamente em breve." });
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
    const now = Date.now();
    const quota = assistantRequests.get(ip);
    if (quota && quota.resetAt > now && quota.count >= 20) return res.status(429).json({ error: "Você atingiu o limite temporário. Aguarde um minuto e tente novamente." });
    assistantRequests.set(ip, !quota || quota.resetAt <= now ? { count: 1, resetAt: now + 60_000 } : { ...quota, count: quota.count + 1 });
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length < 1 || messages.length > 12 || messages.some((m: any) => !m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || m.content.length > 1000)) return res.status(400).json({ error: "Mensagem inválida. Tente novamente." });
    const catalog = products.map((p) => ({ title: p.title, category: p.category, description: p.description, benefits: p.benefits, price: "R$ 29,90", checkout: p.checkout.hotmart || p.checkout.kiwify || null }));
    const systemPrompt = `Você é Quintino IA, assistente virtual de vendas da loja DigitalQuintino. Responda sempre em português brasileiro, com simpatia, clareza e objetividade. Ajude a pessoa a escolher e-books, faça no máximo uma pergunta por vez e recomende apenas títulos do catálogo abaixo. Todos os e-books custam R$ 29,90. Nunca invente conteúdo, bônus, páginas, disponibilidade ou promessas. Se não houver checkout cadastrado para um título, diga que o link de compra ainda está sendo preparado e não invente um link. Quando houver checkout, inclua o link exato fornecido no catálogo somente quando o cliente demonstrar interesse em comprar. Não afirme que concluiu compras, não peça dados de cartão, senhas ou informações sensíveis. Para dúvidas sobre saúde, deixe claro que o e-book não substitui orientação profissional. Catálogo: ${JSON.stringify(catalog)}`;
    try {
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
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
      return res.json({ reply });
    } catch (error) {
      console.error("Quintino IA request failed:", error);
      return res.status(502).json({ error: "O assistente está temporariamente indisponível. Tente novamente." });
    }
  });
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
