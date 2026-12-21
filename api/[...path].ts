import { createApiApp } from "../server/_core/app.js";

const app = createApiApp();

export default function handler(req: any, res: any) {
  return app(req, res);
}
