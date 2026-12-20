import { ArrowRight, BookOpen, Clock3, Download, LockKeyhole, MoreHorizontal, Settings2, Sparkles, Plus, Save, Trash2, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { useLocale } from "@/contexts/LocaleContext";
import { products } from "@/data/catalog";
import { PrivateShell } from "@/components/site/PrivateShell";

export function AccountPage() { return <PrivateShell eyebrow="Área do cliente" title="Seu espaço de leitura"><div className="dashboard-grid"><div className="dashboard-main"><div className="welcome-card"><div><span className="eyebrow eyebrow--light">Bem-vindo de volta</span><h2>Um capítulo de cada vez.</h2><p>Quando a compra for confirmada, seus acessos aparecem aqui automaticamente.</p><Link href="/shop" className="button button--lime">Explorar e-books <ArrowRight size={17} /></Link></div><span className="welcome-symbol"><BookOpen size={58} /></span></div><div className="dashboard-section-heading"><div><span className="eyebrow">Sua jornada</span><h2>Atividade recente</h2></div><MoreHorizontal size={20} /></div><div className="empty-dashboard"><span><Clock3 size={21} /></span><h3>Ainda não há atividade</h3><p>Comece uma leitura para ver seu histórico e progresso nesta área.</p><Link href="/shop" className="text-link">Ver catálogo <ArrowRight size={16} /></Link></div></div><aside className="dashboard-side"><div className="account-card"><span className="account-card__icon"><Sparkles size={18} /></span><h3>Seu perfil</h3><p>Complete seus dados quando a autenticação estiver conectada ao seu CRM.</p><Link href="/account" className="card-action">Editar preferências <Settings2 size={15} /></Link></div><div className="mini-card"><span className="eyebrow">Biblioteca</span><strong>0 <small>títulos</small></strong><Link href="/library">Abrir biblioteca <ArrowRight size={15} /></Link></div></aside></div></PrivateShell>; }

export function LibraryPage() { const { locale } = useLocale(); return <PrivateShell eyebrow="Área do cliente / biblioteca" title="Minha biblioteca"><div className="library-toolbar"><div><p>Seus títulos digitais, sempre por perto.</p></div><span className="library-count">0 acessos</span></div><div className="library-empty"><div className="library-empty__pattern"><LockKeyhole size={28} /></div><span className="eyebrow">Sua biblioteca está esperando</span><h2>Leia no seu ritmo.</h2><p>Assim que uma compra for confirmada, o e-book aparecerá aqui com acesso protegido e pronto para abrir.</p><Link href="/shop" className="button button--coral">Encontrar uma leitura <ArrowRight size={17} /></Link></div><div className="library-suggestion"><div><span className="eyebrow">Talvez você goste</span><h3>Comece pelo Método Foco Leve</h3><p>Uma leitura curta para transformar intenção em uma semana mais leve.</p></div><Link href="/shop?product=metodo-foco" className="button button--navy">Ver oferta <ArrowRight size={16} /></Link></div></PrivateShell>; }

type AdminProductForm = {
  id: string;
  title: string;
  category: string;
  price: string;
  description: string;
  image: string;
  hotmart: string;
  kiwify: string;
};

const emptyAdminProduct: AdminProductForm = {
  id: "", title: "", category: "Biblioteca digital", price: "R$ 29,90",
  description: "", image: "", hotmart: "", kiwify: "",
};

export function AdminPage() {
  const [form, setForm] = useState<AdminProductForm>(emptyAdminProduct);
  const [editing, setEditing] = useState(false);
  const utils = trpc.useUtils();
  const catalogQuery = trpc.admin.catalog.list.useQuery();
  const saveMutation = trpc.admin.catalog.save.useMutation({
    onSuccess: async () => { await utils.admin.catalog.list.invalidate(); setEditing(false); setForm(emptyAdminProduct); },
  });
  const removeMutation = trpc.admin.catalog.remove.useMutation({
    onSuccess: async () => { await utils.admin.catalog.list.invalidate(); },
  });

  const overrides = catalogQuery.data ?? [];
  const overrideById = new Map(overrides.map((item) => [item.id, item.data]));
  const rows = [
    ...products.map((product) => {
      const saved = overrideById.get(product.id) as Partial<AdminProductForm> | undefined;
      return {
        id: product.id,
        title: saved?.title ?? product.title,
        category: saved?.category ?? product.category,
        price: saved?.price ?? product.price,
        description: saved?.description ?? product.description,
        image: saved?.image ?? product.image ?? "",
        hotmart: saved?.hotmart ?? product.checkout.hotmart,
        kiwify: saved?.kiwify ?? product.checkout.kiwify,
      };
    }),
    ...overrides.filter((item) => !products.some((product) => product.id === item.id)).map((item) => ({
      id: item.id,
      title: String(item.data.title ?? ""),
      category: String(item.data.category ?? ""),
      price: String(item.data.price ?? ""),
      description: String(item.data.description ?? ""),
      image: String(item.data.image ?? ""),
      hotmart: String(item.data.hotmart ?? ""),
      kiwify: String(item.data.kiwify ?? ""),
    })),
  ];

  const editProduct = (product: AdminProductForm) => { setForm(product); setEditing(true); };
  const saveProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = form.id || `produto-${Date.now()}`;
    saveMutation.mutate({
      id,
      data: {
        title: form.title,
        category: form.category,
        price: form.price,
        description: form.description,
        image: form.image,
        hotmart: form.hotmart,
        kiwify: form.kiwify,
      },
    });
  };

  return (
    <PrivateShell eyebrow="Administração" title="Painel administrativo" adminOnly>
      <div className="admin-banner">
        <div><span className="eyebrow eyebrow--light">DigitalQuintino · gestão</span><h2>Controle sua operação em um só lugar.</h2><p>Gerencie títulos, preços, descrições, capas e links de compra.</p></div>
        <Settings2 size={42} />
      </div>
      <div className="admin-stats">
        <div><span>E-books no catálogo</span><strong>{rows.length}</strong><small>títulos cadastrados</small></div>
        <div><span>Alterações salvas</span><strong>{overrides.length}</strong><small>registros no painel</small></div>
        <div><span>Idiomas</span><strong>03</strong><small>Português · English · Español</small></div>
      </div>
      <div className="admin-table-wrap">
        <div className="dashboard-section-heading">
          <div><span className="eyebrow">Produtos</span><h2>Gerenciar e-books</h2></div>
          <button type="button" className="button button--navy" onClick={() => editProduct(emptyAdminProduct)}><Plus size={16} /> Novo e-book</button>
        </div>

        {editing && (
          <form onSubmit={saveProduct} className="admin-editor" style={{ display: "grid", gap: 12, padding: 18, border: "1px solid var(--border, #ddd)", borderRadius: 14, marginBottom: 18 }}>
            <div className="dashboard-section-heading"><div><span className="eyebrow">{form.id ? "Editar produto" : "Novo cadastro"}</span><h2>{form.title || "Cadastrar e-book"}</h2></div><button type="button" className="icon-button" onClick={() => setEditing(false)} aria-label="Fechar editor"><X size={18} /></button></div>
            <label className="admin-field">Título<input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
            <div className="admin-form-grid">
              <label className="admin-field">Categoria<input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
              <label className="admin-field">Preço<input required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
            </div>
            <label className="admin-field">Descrição<textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
            <label className="admin-field">URL da capa<input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." /></label>
            <div className="admin-form-grid">
              <label className="admin-field">Link Hotmart<input type="url" value={form.hotmart} onChange={(e) => setForm({ ...form, hotmart: e.target.value })} placeholder="https://..." /></label>
              <label className="admin-field">Link Kiwify<input type="url" value={form.kiwify} onChange={(e) => setForm({ ...form, kiwify: e.target.value })} placeholder="https://..." /></label>
            </div>
            {saveMutation.error && <p role="alert" className="admin-error">{saveMutation.error.message}</p>}
            <div className="dashboard-section-heading"><span className="eyebrow">As alterações ficam salvas no banco de dados.</span><button type="submit" className="button button--navy" disabled={saveMutation.isPending}><Save size={16} /> {saveMutation.isPending ? "Salvando..." : "Salvar e-book"}</button></div>
          </form>
        )}

        {catalogQuery.isLoading && <p>Carregando dados salvos...</p>}
        {catalogQuery.error && <p role="alert" className="admin-error">Não foi possível carregar os dados: {catalogQuery.error.message}. Verifique a conexão do banco de dados e a permissão de administrador.</p>}
        <div className="admin-table">
          {rows.map((product) => (
            <div className="admin-row" key={product.id}>
              <div className="admin-thumb admin-thumb--lavender"><BookOpen size={16} /></div>
              <div className="admin-product"><strong>{product.title}</strong><span>{product.category} · {product.price}</span></div>
              <button type="button" className="icon-button" onClick={() => editProduct(product)} aria-label={`Editar ${product.title}`}><Settings2 size={17} /></button>
              {overrideById.has(product.id) && <button type="button" className="icon-button" onClick={() => removeMutation.mutate({ id: product.id })} aria-label={`Remover alterações de ${product.title}`}><Trash2 size={17} /></button>}
            </div>
          ))}
        </div>
      </div>
      <div className="admin-note"><Download size={18} /><p><strong>Importante:</strong> os registros deste painel ficam persistidos no banco de dados. Para que as alterações também atualizem automaticamente as páginas públicas da loja, o próximo passo é conectar o catálogo público à mesma fonte de dados.</p></div>
      <div className="admin-table-wrap"><div className="dashboard-section-heading"><div><span className="eyebrow">Projeto</span><h2>Manutenção do site</h2></div></div><div className="admin-row"><div className="admin-thumb admin-thumb--lavender"><Settings2 size={17} /></div><div className="admin-product"><strong>Repositório do site</strong><span>Código-fonte e publicação</span></div><a className="text-link" href="https://github.com/KyoQuintino/site-e-book-em-construcao" target="_blank" rel="noreferrer">Abrir GitHub <ArrowRight size={15} /></a></div></div>
    </PrivateShell>
  );
}
