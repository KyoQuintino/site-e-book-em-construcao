import { createApiApp } from "../serverless-api.mjs";

const app = createApiApp() as unknown as (req: any, res: any) => unknown;

export default function handler(req: any, res: any) {
  return app(req, res);
}
