export default async function handler(req: any, res: any) {
  try {
    // Load the API app on demand so startup/import failures are reported in logs
    // instead of terminating the serverless function before a response exists.
    const { createApiApp } = await import("../server/_core/app");
    const app = createApiApp();
    return app(req, res);
  } catch (error) {
    console.error("[Vercel API] Failed to initialize API app:", error);
    return res.status(500).json({ error: "API initialization failed" });
  }
}
