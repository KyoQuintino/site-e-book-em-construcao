export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Kept as a compatibility export for older components. Authentication now uses
// Supabase Auth and never redirects to the retired Manus OAuth portal.
export const startLogin = () => {
  window.location.href = "/account";
};
