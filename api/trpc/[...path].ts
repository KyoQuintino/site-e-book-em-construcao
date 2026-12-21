import { createApiApp } from "../serverless-api.mjs";

const app = createApiApp();

export default function handler(req: any, res: any) {
  return app.handle(req, res, () => undefined);
}
