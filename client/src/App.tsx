import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LocaleProvider, useLocale } from "./contexts/LocaleContext";
import { SiteShell } from "./components/site/SiteShell";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Legal from "./pages/Legal";
import Vitrine from "./pages/Vitrine";
import Videos from "./pages/Videos";
import Depoimentos from "./pages/Depoimentos";
import { AccountPage, AdminPage, LibraryPage } from "./pages/PrivatePages";
import QuintinoAssistant from "./components/site/QuintinoAssistant";

function PublicRouter() {
  return <Switch><Route path="/" component={Home} /><Route path="/shop" component={Shop} /><Route path="/vitrine" component={Vitrine} /><Route path="/videos" component={Videos} /><Route path="/depoimentos" component={Depoimentos} /><Route path="/about" component={About} /><Route path="/contact" component={Contact} /><Route path="/privacy"><Legal type="privacy" /></Route><Route path="/terms"><Legal type="terms" /></Route><Route path="/account" component={AccountPage} /><Route path="/library" component={LibraryPage} /><Route path="/admin" component={AdminPage} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch>;
}

function AppFrame() {
  const { locale, setLocale } = useLocale();
  const [location] = useLocation();
  const isPrivate = ["/account", "/library", "/admin"].includes(location);
  return isPrivate ? <PublicRouter /> : <SiteShell locale={locale} onLocaleChange={setLocale}><PublicRouter /></SiteShell>;
}

function App() { return <ErrorBoundary><ThemeProvider defaultTheme="light"><LocaleProvider><TooltipProvider><Toaster /><AppFrame /><QuintinoAssistant /></TooltipProvider></LocaleProvider></ThemeProvider></ErrorBoundary>; }

export default App;
