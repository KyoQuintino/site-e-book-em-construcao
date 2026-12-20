import { ArrowRight, BookOpen, Clock3, Download, LockKeyhole, MoreHorizontal, Settings2, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useLocale } from "@/contexts/LocaleContext";
import { products } from "@/data/catalog";
import { PrivateShell } from "@/components/site/PrivateShell";

export function AccountPage() { return <PrivateShell eyebrow="Área do cliente" title="Seu espaço de leitura"><div className="dashboard-grid"><div className="dashboard-main"><div className="welcome-card"><div><span className="eyebrow eyebrow--light">Bem-vindo de volta</span><h2>Um capítulo de cada vez.</h2><p>Quando a compra for confirmada, seus acessos aparecem aqui automaticamente.</p><Link href="/shop" className="button button--lime">Explorar e-books <ArrowRight size={17} /></Link></div><span className="welcome-symbol"><BookOpen size={58} /></span></div><div className="dashboard-section-heading"><div><span className="eyebrow">Sua jornada</span><h2>Atividade recente</h2></div><MoreHorizontal size={20} /></div><div className="empty-dashboard"><span><Clock3 size={21} /></span><h3>Ainda não há atividade</h3><p>Comece uma leitura para ver seu histórico e progresso nesta área.</p><Link href="/shop" className="text-link">Ver catálogo <ArrowRight size={16} /></Link></div></div><aside className="dashboard-side"><div className="account-card"><span className="account-card__icon"><Sparkles size={18} /></span><h3>Seu perfil</h3><p>Complete seus dados quando a autenticação estiver conectada ao seu CRM.</p><Link href="/account" className="card-action">Editar preferências <Settings2 size={15} /></Link></div><div className="mini-card"><span className="eyebrow">Biblioteca</span><strong>0 <small>títulos</small></strong><Link href="/library">Abrir biblioteca <ArrowRight size={15} /></Link></div></aside></div></PrivateShell>; }

export function LibraryPage() { const { locale } = useLocale(); return <PrivateShell eyebrow="Área do cliente / biblioteca" title="Minha biblioteca"><div className="library-toolbar"><div><p>Seus títulos digitais, sempre por perto.</p></div><span className="library-count">0 acessos</span></div><div className="library-empty"><div className="library-empty__pattern"><LockKeyhole size={28} /></div><span className="eyebrow">Sua biblioteca está esperando</span><h2>Leia no seu ritmo.</h2><p>Assim que uma compra for confirmada, o e-book aparecerá aqui com acesso protegido e pronto para abrir.</p><Link href="/shop" className="button button--coral">Encontrar uma leitura <ArrowRight size={17} /></Link></div><div className="library-suggestion"><div><span className="eyebrow">Talvez você goste</span><h3>Comece pelo Método Foco Leve</h3><p>Uma leitura curta para transformar intenção em uma semana mais leve.</p></div><Link href="/shop?product=metodo-foco" className="button button--navy">Ver oferta <ArrowRight size={16} /></Link></div></PrivateShell>; }

export function AdminPage() {
  const categoryCount = new Set(products.map((product) => product.category)).size;
  return (
    <PrivateShell eyebrow="Administração" title="Painel administrativo" adminOnly>
      <div className="admin-banner">
        <div>
          <span className="eyebrow eyebrow--light">DigitalQuintino · gestão</span>
          <h2>Controle sua operação em um só lugar.</h2>
          <p>Acompanhe o catálogo e acesse rapidamente os arquivos de gestão do site.</p>
        </div>
        <Settings2 size={42} />
      </div>
      <div className="admin-stats">
        <div><span>E-books no catálogo</span><strong>{products.length}</strong><small>títulos cadastrados</small></div>
        <div><span>Categorias</span><strong>{categoryCount}</strong><small>no catálogo atual</small></div>
        <div><span>Idiomas</span><strong>03</strong><small>Português · English · Español</small></div>
      </div>
      <div className="admin-table-wrap">
        <div className="dashboard-section-heading">
          <div><span className="eyebrow">Produtos</span><h2>Catálogo publicado</h2></div>
          <a className="button button--navy" href="https://github.com/KyoQuintino/site-e-book-em-construcao/blob/main/client/src/data/catalog.ts" target="_blank" rel="noreferrer">Editar catálogo <ArrowRight size={16} /></a>
        </div>
        <div className="admin-table">
          {products.map((product) => (
            <div className="admin-row" key={product.id}>
              <div className={`admin-thumb admin-thumb--${product.coverTone}`}><BookOpen size={16} /></div>
              <div className="admin-product"><strong>{product.title}</strong><span>{product.category} · {product.price}</span></div>
              <span className="status-dot"><i /> No catálogo</span>
              <a className="icon-button" href="https://github.com/KyoQuintino/site-e-book-em-construcao/blob/main/client/src/data/catalog.ts" target="_blank" rel="noreferrer" aria-label={`Abrir arquivo para editar ${product.title}`}><Settings2 size={17} /></a>
            </div>
          ))}
        </div>
      </div>
      <div className="admin-note">
        <Download size={18} />
        <p><strong>Atalhos de gestão:</strong> use o catálogo para revisar títulos, preços, capas e checkouts. As alterações feitas no código serão publicadas após o deploy do projeto.</p>
      </div>
      <div className="admin-table-wrap">
        <div className="dashboard-section-heading"><div><span className="eyebrow">Projeto</span><h2>Manutenção do site</h2></div></div>
        <div className="admin-row">
          <div className="admin-thumb admin-thumb--lavender"><Settings2 size={17} /></div>
          <div className="admin-product"><strong>Repositório do site</strong><span>Código-fonte, histórico e configurações de publicação</span></div>
          <a className="text-link" href="https://github.com/KyoQuintino/site-e-book-em-construcao" target="_blank" rel="noreferrer">Abrir GitHub <ArrowRight size={15} /></a>
        </div>
      </div>
    </PrivateShell>
  );
}
