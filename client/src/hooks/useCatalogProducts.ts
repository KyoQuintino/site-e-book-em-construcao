import { useMemo } from "react";
import { products as baseProducts, type Product } from "@/data/catalog";
import { trpc } from "@/lib/trpc";

type SavedProduct = {
  id: string;
  data: {
    title?: string;
    category?: string;
    price?: string;
    description?: string;
    image?: string;
    hotmart?: string;
    kiwify?: string;
  };
};

function mergeProduct(base: Product | undefined, saved: SavedProduct): Product {
  const data = saved.data;
  const title = data.title?.trim() || base?.title || "Novo e-book";
  const category = data.category?.trim() || base?.category || "Biblioteca digital";
  const description = data.description?.trim() || base?.description || "Conheça este e-book da DigitalQuintino.";
  const price = data.price?.trim() || base?.price || "Consulte o preço";
  const image = data.image?.trim() || base?.image;
  const hotmart = data.hotmart?.trim() ?? base?.checkout.hotmart ?? "";
  const kiwify = data.kiwify?.trim() ?? base?.checkout.kiwify ?? "";
  const translations = base?.translations ?? {
    pt: { title, description, category },
    en: { title, description, category },
    es: { title, description, category },
  };
  return {
    ...(base ?? {
      id: saved.id, eyebrow: "Novo no catálogo", promise: "Uma nova leitura para sua biblioteca.",
      compareAt: "", access: "Acesso imediato", pages: "Formato digital", bonus: "A definir",
      audience: "Para quem deseja conhecer este conteúdo.", objections: [],
      benefits: ["Conheça a proposta deste e-book."], coverTone: "coral" as const,
    }),
    id: saved.id, title, category, description, price, image,
    checkout: { hotmart, kiwify },
    translations: {
      pt: { title, description, category },
      en: base?.translations.en ?? { title, description, category },
      es: base?.translations.es ?? { title, description, category },
    },
  };
}

export function useCatalogProducts() {
  const savedQuery = trpc.catalog.publicList.useQuery(undefined, { staleTime: 30_000 });
  const catalog = useMemo(() => {
    const saved = (savedQuery.data ?? []) as SavedProduct[];
    const byId = new Map(saved.map((item) => [item.id, item]));
    const merged = baseProducts.map((product) => {
      const override = byId.get(product.id);
      if (!override) return product;
      byId.delete(product.id);
      return mergeProduct(product, override);
    });
    for (const item of byId.values()) merged.push(mergeProduct(undefined, item));
    return merged.sort((a, b) => a.title.localeCompare(b.title, "pt-BR", { sensitivity: "base", numeric: true }));
  }, [savedQuery.data]);
  return { products: catalog, isLoading: savedQuery.isLoading };
}
