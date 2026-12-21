// Only public Supabase connection values may reach the browser.
export function publicPlatformConfig(env: NodeJS.ProcessEnv = process.env) {
  return {
    url: env.SUPABASE_URL ?? "",
    publishableKey: env.SUPABASE_PUBLISHABLE_KEY ?? "",
  };
}

export function publicPlatformScript(env: NodeJS.ProcessEnv = process.env): string {
  const json = JSON.stringify(publicPlatformConfig(env)).replaceAll("<", "\\u003c");
  return `window.__SUPABASE_CONFIG__=${json};`;
}
