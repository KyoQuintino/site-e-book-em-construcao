import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { ProductCard } from "@/components/site/ProductCard";
import { useLocale } from "@/contexts/LocaleContext";
import { copy } from "@/data/catalog";
import { useCatalogProducts } from "@/hooks/useCatalogProducts";

export default function Vitrine() {
  const { products } = useCatalogProducts();
  const { locale } = useLocale();
  const t = copy[locale];
  return <section className="vitrine-page">
    <div className="container vitrine-hero">
      <div className="vitrine-hero__copy">
        <span className="eyebrow"><Sparkles size={13} aria-hidden="true" /> DigitalQuintino / vitrine</span>
        <h1>Escolha uma leitura<br /><em>para este momento.</em></h1>
        <p>Os e-books do catálogo público do GitHub reunidos em uma vitrine simples, com capas, benefícios e acesso direto aos detalhes.</p>
        <div className="vitrine-hero__actions">
          <Link href="/shop" className="button button--coral">Abrir catálogo <ArrowRight size={17} aria-hidden="true" /></Link>
          <span className="vitrine-count"><BookOpen size={17} aria-hidden="true" /> {products.length} títulos disponíveis</span>
        </div>
      </div>
      <div className="vitrine-hero__visual" aria-label="Prévia visual da coleção DigitalQuintino">
        <img src="/assets/catalog/image-5.webp" alt="Composição editorial da coleção DigitalQuintino" width="960" height="540" loading="eager" decoding="async" />
        <span className="vitrine-hero__tag">Leituras com intenção</span>
      </div>
    </div>
    <div className="container vitrine-collection">
      <div className="section-heading">
        <div><span className="eyebrow">A coleção</span><h2>Três ideias para<br /><em>levar com você.</em></h2></div>
        <p className="section-heading__note">Cada título mantém sua descrição, categoria, preço e checkout cadastrados.</p>
      </div>
      <div className="vitrine-grid">{products.map((product) => <ProductCard key={product.id} product={product} locale={locale} />)}</div>
    </div>
    <div className="container vitrine-note"><span className="eyebrow">Do clique à primeira página</span><p>Veja os detalhes de cada e-book e escolha o checkout disponível para a sua compra.</p><Link href="/videos" className="text-link">Conhecer os vídeos <ArrowRight size={16} aria-hidden="true" /></Link></div>
  </section>;
}
