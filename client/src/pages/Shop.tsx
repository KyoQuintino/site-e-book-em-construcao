import { ArrowLeft, ArrowRight, Check, Search, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useMemo, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { copy } from "@/data/catalog";
import { useCatalogProducts } from "@/hooks/useCatalogProducts";
import { CoverArt, ProductCard } from "@/components/site/ProductCard";

export default function Shop() {
  const { products } = useCatalogProducts();
  const { locale } = useLocale(); const t = copy[locale]; const [location, setLocation] = useLocation();
  const query = new URLSearchParams(location.split("?")[1] || ""); const selectedId = query.get("product");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => products.filter((product) => { const localized = product.translations[locale]; return `${localized.title} ${localized.description}`.toLowerCase().includes(search.toLowerCase()); }), [locale, search]);
  const selected = products.find((product) => product.id === selectedId);
  const selectedCheckout = selected?.checkout.hotmart || selected?.checkout.kiwify || "";
  if (selected) { const localized = selected.translations[locale]; return <section className="catalog-page"><div className="container"><button type="button" className="back-link back-link--button" onClick={() => setLocation("/shop")}><ArrowLeft size={16} /> Voltar ao catálogo</button><div className="detail-layout"><div><CoverArt product={selected} large /></div><div className="detail-copy"><span className="eyebrow">{selected.eyebrow}</span><h1>{localized.title}</h1><p className="detail-promise">{selected.promise}</p><p>{localized.description}</p><div className="detail-price">{selected.compareAt && <span>de {selected.compareAt}</span>}<strong>{selected.price}</strong><small>acesso imediato</small></div>{selectedCheckout ? <a className="button button--coral button--wide" href={selectedCheckout} target="_blank" rel="noreferrer">{t.buyNow} <ArrowRight size={18} /></a> : <span className="button button--coral button--wide" aria-disabled="true">Compra em breve</span>}<span className="checkout-note">{selected?.checkout.hotmart ? "Checkout externo via Hotmart." : selected?.checkout.kiwify ? "Checkout externo via Kiwify." : "Preço e link de compra serão adicionados em breve."}</span><div className="detail-divider" /><h2>O que você leva</h2><div className="check-list">{selected.benefits.map((benefit) => <span key={benefit}><Check size={16} /> {benefit}</span>)}</div><div className="bonus-box"><strong>Conteúdo incluso</strong><p>{selected.bonus}</p></div></div></div></div></section>; }
  return <section className="catalog-page"><div className="container"><div className="catalog-intro"><div><span className="eyebrow">DigitalQuintino / catálogo</span><h1>Escolha uma ideia<br /><em>para levar com você.</em></h1></div><p>Livros digitais curtos, úteis e feitos para sair da tela e encontrar a vida real.</p></div><div className="catalog-toolbar"><label className="search-field"><Search size={17} aria-hidden="true" /><span className="visually-hidden">Buscar no catálogo</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.searchPlaceholder} /></label><span className="catalog-count">{filtered.length} títulos</span></div>{filtered.length ? <div className="catalog-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} locale={locale} />)}</div> : <div className="empty-state"><span><Search size={24} /></span><h2>Nenhum título encontrado.</h2><p>Tente outro termo ou remova o filtro atual.</p><button type="button" className="button button--navy" onClick={() => setSearch("")}><X size={16} /> Limpar filtros</button></div>}</div></section>;
}
