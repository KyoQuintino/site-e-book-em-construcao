import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export default function Depoimentos() {
  return <section className="testimonials-page">
    <div className="container testimonials-hero">
      <div>
        <span className="eyebrow"><MessageCircle size={13} aria-hidden="true" /> DigitalQuintino / depoimentos</span>
        <h1>Uma leitura pode<br /><em>abrir uma conversa.</em></h1>
      </div>
      <p>Os depoimentos reais dos leitores serão publicados aqui conforme chegarem. A página já está pronta para receber relatos com contexto e autorização.</p>
    </div>
    <div className="container testimonial-board">
      <div className="testimonial-board__intro"><span className="eyebrow">Vozes dos leitores</span><h2>Depoimentos em edição.</h2><p>Este espaço não usa avaliações inventadas. Ele será preenchido com experiências reais de quem leu os e-books.</p></div>
      <div className="testimonial-slot"><MessageCircle size={25} aria-hidden="true" /><strong>Seu relato pode aparecer aqui.</strong><span>Envie sua experiência quando a coleção começar a circular.</span></div>
    </div>
    <div className="container testimonials-cta"><div><span className="eyebrow eyebrow--light">Enquanto isso</span><h2>Encontre uma leitura<br />para começar.</h2></div><Link href="/vitrine" className="button button--lime">Explorar a vitrine <ArrowRight size={17} aria-hidden="true" /></Link></div>
  </section>;
}
