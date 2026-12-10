import { ArrowRight, Play, Video } from "lucide-react";
import { Link } from "wouter";

export default function Videos() {
  return <section className="media-page">
    <div className="container media-hero">
      <div>
        <span className="eyebrow"><Video size={13} aria-hidden="true" /> DigitalQuintino / vídeos</span>
        <h1>Ideias que também<br /><em>ganham movimento.</em></h1>
        <p>Esta página está sendo preparada para receber vídeos curtos sobre os e-books, bastidores da criação e leituras práticas.</p>
        <Link href="/vitrine" className="button button--coral">Ver a vitrine <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="media-hero__visual">
        <img src="/assets/catalog/image-5.webp" alt="Imagem editorial reservada para a página de vídeos" width="960" height="540" loading="eager" decoding="async" />
        <span className="media-play" aria-hidden="true"><Play size={25} fill="currentColor" /></span>
      </div>
    </div>
    <div className="container media-empty">
      <span className="eyebrow">Biblioteca em construção</span>
      <h2>Os primeiros vídeos entram aqui.</h2>
      <p>Os arquivos de vídeo ainda não fazem parte do repositório público. Quando forem adicionados, esta área poderá organizar teasers, explicações e demonstrações dos e-books.</p>
      <div className="media-empty__rule" />
      <span className="media-empty__label">Nenhum vídeo publicado ainda</span>
    </div>
  </section>;
}
