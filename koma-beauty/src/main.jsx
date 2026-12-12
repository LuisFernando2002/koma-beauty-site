import React from 'react';
import { createRoot } from 'react-dom/client';
import { Instagram, MapPin, Menu, MessageCircle, ArrowUpRight, Sparkles, Heart, Clock, X } from 'lucide-react';
import './style.css';

const PHONE = '5535999999999';
const services = [
  { n: '01', title: 'Escova completa', desc: 'Cuidado e finalização para deixar seus fios leves, alinhados e cheios de movimento.', image: 'https://images.unsplash.com/photo-1560866991-4d0a052d6c1c?auto=format&fit=crop&w=1000&q=85', tag: 'Cabelos' },
  { n: '02', title: 'Manicure', desc: 'Um momento de cuidado com detalhes que fazem toda a diferença.', image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=1000&q=85', tag: 'Unhas' },
  { n: '03', title: 'Maquiagem', desc: 'Realce sua beleza com uma produção pensada para a sua ocasião.', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=85', tag: 'Make' },
  { n: '04', title: 'Cílios', desc: 'Um olhar marcante e delicado, valorizando a sua expressão.', image: 'https://images.unsplash.com/photo-1583001809873-a128495da465?auto=format&fit=crop&w=1000&q=85', tag: 'Olhar' },
];
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <>
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Koma Beauty início"><span className="brand-mark">K</span><span className="brand-name">KOMA <i>BEAUTY</i></span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#inicio" onClick={closeMenu}>Início</a><a href="#sobre" onClick={closeMenu}>O espaço</a><a href="#servicos" onClick={closeMenu}>Serviços</a><a href="#contato" onClick={closeMenu}>Contato</a>
        <a className="nav-cta" href={wa('Olá! Gostaria de agendar um horário na Koma Beauty.')} target="_blank" rel="noreferrer">Agendar horário <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> SEU MOMENTO DE AUTOCUIDADO</div>
          <h1>Realce sua beleza.<br/><em>Sinta-se única.</em></h1>
          <p>Um espaço pensado para você desacelerar, cuidar de si e sair ainda mais confiante.</p>
          <div className="hero-actions"><a className="button button-dark" href={wa('Olá! Vim pelo site da Koma Beauty e gostaria de agendar um horário.')}>Agende seu momento <ArrowUpRight size={17}/></a><a className="text-link" href="#servicos">Conheça nossos serviços <span>↓</span></a></div>
          <div className="hero-note"><div className="note-icon"><Heart size={17}/></div><span>Beleza com carinho<br/><b>em cada detalhe.</b></span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-photo" src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90" alt="Momento de beleza e autocuidado em salão" />
          <div className="photo-stamp"><span>SEU</span><strong>momento</strong><span>COMEÇA AQUI</span><i>✳</i></div>
          <div className="hero-caption"><span>01 / 04</span><span>BELEZA • CUIDADO • VOCÊ</span></div>
        </div>
      </section>

      <section className="intro" id="sobre"><div className="intro-kicker">BEM-VINDA À KOMA BEAUTY</div><div className="intro-content"><h2>Mais do que beleza,<br/><em>um momento para você.</em></h2><p>Acreditamos que se cuidar é uma forma de se amar. Na Koma Beauty, cada atendimento é uma oportunidade de valorizar o que você tem de mais bonito: a sua essência.</p></div><div className="intro-bottom"><span><Sparkles size={16}/> Cuidado em cada detalhe</span><span>Lavras · Minas Gerais</span></div></section>

      <section className="services section-pad" id="servicos">
        <div className="section-heading"><div><div className="eyebrow"><span></span> O QUE PREPARAMOS PARA VOCÊ</div><h2>Seu cuidado,<br/><em>do seu jeito.</em></h2></div><p>Escolha seu momento favorito e deixe o resto com a gente.</p></div>
        <div className="service-grid">{services.map(s => <article className="service-card" key={s.n}><a className="service-image" href={wa(`Olá! Gostaria de agendar ${s.title.toLowerCase()} na Koma Beauty.`)} target="_blank" rel="noreferrer"><img src={s.image} alt={s.title}/><span className="service-number">{s.n}</span><span className="service-arrow"><ArrowUpRight size={20}/></span></a><div className="service-meta"><span>{s.tag}</span><span>KOMA BEAUTY</span></div><h3>{s.title}</h3><p>{s.desc}</p><a className="service-link" href={wa(`Olá! Gostaria de saber mais e agendar ${s.title.toLowerCase()} na Koma Beauty.`)} target="_blank" rel="noreferrer">Agendar este serviço <span>↗</span></a></article>)}</div>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><p>Quando você se cuida,<br/><em>tudo floresce.</em></p><span>KOMA BEAUTY · LAVRAS, MG</span></section>

      <section className="visit section-pad" id="contato"><div className="visit-image"><img src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=85" alt="Interior acolhedor de salão de beleza"/><div className="image-label">UM ESPAÇO<br/><em>feito para você</em></div></div><div className="visit-copy"><div className="eyebrow"><span></span> VAMOS MARCAR?</div><h2>Seu próximo<br/><em>momento começa aqui.</em></h2><p>Estamos em Lavras, MG. Chame a gente pelo WhatsApp e consulte os horários disponíveis.</p><div className="contact-detail"><MapPin size={19}/><span><b>Lavras – MG</b><small>Minas Gerais, Brasil</small></span></div><div className="contact-detail"><MessageCircle size={19}/><span><b>(35) 99999-9999</b><small>Agendamentos pelo WhatsApp</small></span></div><a className="button button-dark visit-button" href={wa('Olá! Gostaria de consultar os horários disponíveis na Koma Beauty.')}>Falar pelo WhatsApp <ArrowUpRight size={17}/></a></div></section>

      <section className="closing"><div className="closing-flower">✳</div><p>Um carinho com você.</p><h2>Você merece esse<br/><em>momento.</em></h2><a href={wa('Olá! Quero reservar meu momento de beleza na Koma Beauty.')} target="_blank" rel="noreferrer">RESERVE SEU HORÁRIO <ArrowUpRight size={15}/></a></section>
    </main>

    <footer className="footer"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">K</span><span className="brand-name">KOMA <i>BEAUTY</i></span></a><span>Beleza, cuidado e autoestima.</span><div className="footer-right"><span>Lavras · MG</span><a href={wa('Olá! Vim pelo site da Koma Beauty.')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp</a></div><small>© {new Date().getFullYear()} Koma Beauty. Todos os direitos reservados.</small></footer>
    <a className="whatsapp-float" href={wa('Olá! Vim pelo site da Koma Beauty e gostaria de agendar um horário.')} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp"><MessageCircle size={23}/><span>Agende pelo WhatsApp</span></a>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
