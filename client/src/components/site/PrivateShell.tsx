import { BarChart3, BookOpen, Boxes, ChevronRight, LogOut, Menu, Settings2, UserRound, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { signInWithPassword, signUpWithPassword } from "@/lib/supabaseAuth";
import { trpc } from "@/lib/trpc";

const navItems = [
  { href: "/account", label: "Visão geral", icon: BarChart3 },
  { href: "/library", label: "Minha biblioteca", icon: BookOpen },
];

function LoginPanel({ onAuthenticated }: { onAuthenticated: () => Promise<unknown> }) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "signup") {
        const result = await signUpWithPassword(email.trim(), password, name.trim());
        if (result.access_token) {
          setMessage("Cadastro concluído. Sua conta já está conectada.");
          await onAuthenticated();
        } else {
          setMessage("Cadastro recebido. Confirme seu e-mail pelo link enviado para concluir o acesso.");
          setMode("login");
        }
      } else {
        await signInWithPassword(email.trim(), password);
        await onAuthenticated();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Não foi possível concluir o acesso.");
    } finally { setBusy(false); }
  };

  return <div className="auth-wall"><div className="auth-wall__card">
    <span className="auth-wall__icon"><UserRound size={22} /></span>
    <span className="eyebrow">Área protegida</span>
    <h1>{mode === "login" ? "Entre na sua conta." : "Crie sua conta DigitalQuintino."}</h1>
    <p>Acesse sua biblioteca e acompanhe suas leituras com segurança.</p>
    <form onSubmit={submit} style={{ display: "grid", gap: 12, textAlign: "left", marginTop: 20 }}>
      {mode === "signup" && <label className="admin-field">Nome<input autoComplete="name" required value={name} onChange={e => setName(e.target.value)} /></label>}
      <label className="admin-field">E-mail<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
      <label className="admin-field">Senha<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={8} required value={password} onChange={e => setPassword(e.target.value)} /></label>
      {error && <p role="alert" className="admin-error">{error}</p>}
      {message && <p role="status">{message}</p>}
      <button className="button button--navy" type="submit" disabled={busy}>{busy ? "Aguarde..." : mode === "login" ? "Entrar com e-mail" : "Criar conta"} <ChevronRight size={17} /></button>
    </form>
    <button type="button" className="text-link" style={{ marginTop: 16 }} onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setMessage(""); }}>{mode === "login" ? "Ainda não tem conta? Cadastre-se" : "Já tem uma conta? Entrar"}</button>
    <Link href="/" className="back-link">Voltar para a loja</Link>
  </div></div>;
}

export function PrivateShell({ children, title, eyebrow, adminOnly = false }: { children: React.ReactNode; title: string; eyebrow: string; adminOnly?: boolean }) {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, loading, logout, refresh } = useAuth();
  const displayName = user?.name?.split(" ")[0] || "leitor";
  if (loading) return <div className="private-loading"><div className="loading-orbit" /><p>Preparando seu espaço de leitura...</p></div>;
  if (!isAuthenticated) return <LoginPanel onAuthenticated={refresh} />;
  if (adminOnly && user?.role !== "admin") return <div className="auth-wall"><div className="auth-wall__card"><span className="auth-wall__icon"><Settings2 size={22} /></span><span className="eyebrow">Acesso restrito</span><h1>Área exclusiva da administração.</h1><p>Esta conta não possui permissão de administrador. Entre com a conta autorizada ou volte para a loja.</p><Link href="/" className="button button--navy">Voltar para a loja <ChevronRight size={17} /></Link><button type="button" className="text-link" onClick={() => void logout()}>Sair desta conta</button></div></div>;
  const visibleNavItems = user?.role === "admin" ? [...navItems, { href: "/admin", label: "Administração", icon: Settings2 }] : navItems;
  return <div className="private-layout"><aside className={`private-sidebar ${open ? "is-open" : ""}`}><div className="private-sidebar__top"><Link href="/" className="private-sidebar__brand"><span className="brand-mark__seal">DQ</span><span>DigitalQuintino</span></Link><button className="menu-button private-close" type="button" onClick={() => setOpen(false)} aria-label="Fechar navegação"><X size={20} /></button></div><div className="private-profile"><span className="avatar">{displayName.slice(0, 1).toUpperCase()}</span><div><strong>Olá, {displayName}</strong><small>{user?.role === "admin" ? "Administrador" : "Leitor DigitalQuintino"}</small></div></div><nav className="private-nav" aria-label="Área do cliente">{visibleNavItems.map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={location === href ? "is-active" : ""} onClick={() => setOpen(false)}><Icon size={18} /><span>{label}</span>{location === href && <ChevronRight size={15} />}</Link>)}</nav><div className="private-sidebar__bottom"><Link href="/shop"><Boxes size={17} /> Explorar catálogo</Link><button type="button" onClick={() => void logout()}><LogOut size={17} /> Sair</button></div></aside><div className="private-main"><div className="private-mobilebar"><button className="menu-button" type="button" onClick={() => setOpen(true)} aria-label="Abrir navegação"><Menu size={21} /></button><span>Seu espaço</span><Link href="/"><span className="brand-mark__seal">DQ</span></Link></div><div className="private-content"><div className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></div><div className="page-heading__account"><span className="avatar avatar--small">{displayName.slice(0, 1).toUpperCase()}</span><span>{user?.email || "Conta conectada"}</span></div></div>{children}</div></div></div>;
}
