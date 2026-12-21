export default async function handler(req: any, res: any) {
  try {
    // Include the .js extension so Node's ESM resolver can locate the bundled module.
    const { createApiApp } = await import("../server/_core/app.js");
    const app = createApiApp();
    return app(req, res);
  } catch (error) {
    console.error("[Vercel API] Failed to initialize API app:", error);
    return res.status(500).json({ error: "API initialization failed" });
  }
}
