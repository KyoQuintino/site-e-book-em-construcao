import { ArrowUpRight, BookOpen, Check, Gift, LockKeyhole } from "lucide-react";
import { Link } from "wouter";
import { copy, type Locale, type Product } from "@/data/catalog";

export function CoverArt({ product, large = false }: { product: Product; large?: boolean }) {
  const sizeClass = large ? "cover-art--large" : "";
  if (product.image) return <div className={`cover-art cover-art--real-image ${sizeClass}`}><img className="cover-art__image" src={product.image} alt={`Capa do e-book ${product.title}`} width={large ? 265 : 180} height={large ? 373 : 254} loading={large ? "eager" : "lazy"} decoding="async" /></div>;
  return <div className={`cover-art cover-art--${product.coverTone} ${sizeClass}`}><div className="cover-art__grain" /><div className="cover-art__topline"><span>DQ / 00{product.id === "ensinando-crianca-orar" ? "1" : product.id === "conteudo-que-conecta" ? "2" : "3"}</span><span>e-book</span></div><div className="cover-art__type">{product.eyebrow.replace("E-book em destaque", "Destaque")}</div><h3>{product.title}</h3><div className="cover-art__footer"><span>DigitalQuintino</span><span>2026</span></div></div>;
}

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const t = copy[locale];
  const localized = product.translations[locale];
  const checkoutUrl = product.checkout.hotmart || product.checkout.kiwify;
  return <article className="product-card">
    <Link href={`/shop?product=${product.id}`} className="product-card__cover-link" aria-label={`${t.details}: ${localized.title}`}><CoverArt product={product} /></Link>
    <div className="product-card__body">
      <div className="eyebrow-row"><span className="eyebrow">{localized.category}</span>{product.featured && <span className="featured-pill">{t.featured}</span>}</div>
      <h3><Link href={`/shop?product=${product.id}`}>{localized.title}</Link></h3>
      <p>{localized.description}</p>
      <ul className="product-card__benefits" aria-label={`Benefícios de ${localized.title}`}>{product.benefits.slice(0, 2).map((benefit) => <li key={benefit}><Check size={13} aria-hidden="true" /> {benefit}</li>)}</ul>
      <div className="product-card__meta"><strong>{product.price}</strong><span>{product.access}</span></div>
      <div className="product-card__actions"><Link className="card-action" href={`/shop?product=${product.id}`}>{t.details} <ArrowUpRight size={16} aria-hidden="true" /></Link>{checkoutUrl ? <a className="card-buy" href={checkoutUrl} target="_blank" rel="noreferrer">{t.buyNow} <ArrowUpRight size={15} aria-hidden="true" /></a> : <span className="card-buy" aria-disabled="true">Compra em breve</span>}</div>
    </div>
  </article>;
}

export function ProductOffer({ product, locale }: { product: Product; locale: Locale }) {
  const t = copy[locale];
  const localized = product.translations[locale];
  const checkoutUrl = product.checkout.hotmart || product.checkout.kiwify;
  return <section className="offer-panel">
    <div className="offer-panel__visual"><div className="offer-sticker">{t.featured}</div><CoverArt product={product} large /></div>
    <div className="offer-panel__content"><span className="eyebrow">{product.eyebrow}</span><h2>{localized.title}</h2><p className="offer-promise">{product.promise}</p><p className="offer-desc">{localized.description}</p><div className="offer-stats"><span><b>{product.pages}</b><small>{locale === "pt" ? "conteúdo" : locale === "en" ? "of content" : "de contenido"}</small></span><span><b>{product.access}</b><small>{locale === "pt" ? "sem espera" : locale === "en" ? "no waiting" : "sin espera"}</small></span><span><b>{product.bonus}</b><small>{locale === "pt" ? "incluído" : locale === "en" ? "included" : "incluido"}</small></span></div><div className="offer-buy"><div>{product.compareAt && <span className="old-price">{product.compareAt}</span>}<strong>{product.price}</strong></div>{checkoutUrl ? <a className="button button--coral" href={checkoutUrl} target="_blank" rel="noreferrer">{t.buyNow} <ArrowUpRight size={17} aria-hidden="true" /></a> : <span className="button button--coral" aria-disabled="true">Compra em breve</span>}</div><span className="checkout-note"><LockKeyhole size={14} aria-hidden="true" /> Checkout seguro via Hotmart ou Kiwify · links editáveis</span></div>
  </section>;
}

export function BenefitsStrip({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <div className="benefits-strip"><div><span className="benefit-icon"><BookOpen size={18} /></span><strong>{t.benefitOne}</strong><p>Sem enrolação, com exemplos aplicáveis.</p></div><div><span className="benefit-icon"><Check size={18} /></span><strong>{t.benefitTwo}</strong><p>Uma ideia para colocar em prática hoje.</p></div><div><span className="benefit-icon"><Gift size={18} /></span><strong>{t.benefitThree}</strong><p>Volte quando quiser, no seu ritmo.</p></div></div>;
}
