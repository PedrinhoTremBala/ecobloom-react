import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import './Home.css';

const produtos = [
  {
    nome: "Creme Hidratante",
    preco: "R$ 39,90",
    oldpreco: "R$ 49,90",
    desconto: "20%",
    imagem: "/img/creme.jpg",
    descricao: "O Creme Hidratante EcoBloom possui fórmula natural, ação profunda de hidratação e é excelente para peles secas."
  },
  {
    nome: "Óleo de coco",
    preco: "R$ 55,90",
    oldpreco: "R$ 69,90",
    desconto: "20%",
    imagem: "/img/coco.jpg",
    descricao: "Versátil e puro, nosso óleo de coco 100% natural hidrata a pele e cabelo."
  },
  {
    nome: "Protetor Solar",
    preco: "R$ 95,90",
    oldpreco: "R$ 119,90",
    desconto: "20%",
    imagem: "/img/solar.jpg",
    descricao: "Protetor solar natural e vegano, formulado com ingredientes de origem vegetal."
  },
  {
    nome: "Desodorante",
    preco: "R$ 9,90",
    oldpreco: "R$ 11,90",
    desconto: "20%",
    imagem: "/img/desodorante.jpg",
    descricao: "Mantém você fresco o dia todo com ingredientes naturais e veganos."
  },
  {
    nome: "Sabonete",
    preco: "R$ 6,90",
    oldpreco: "R$ 7,90",
    desconto: "10%",
    imagem: "/img/sabonete.jpg",
    descricao: "Limpeza suave e natural para sua pele, com ingredientes veganos."
  },
  {
    nome: "Gloss",
    preco: "R$ 26,90",
    oldpreco: "R$ 29,90",
    desconto: "10%",
    imagem: "/img/gloss.jpg",
    descricao: "Realce seu sorriso com brilho e cuidado. Fórmula natural e vegana."
  },
  {
    nome: "Minoxidil",
    preco: "R$ 89,90",
    oldpreco: "R$ 99,90",
    desconto: "10%",
    imagem: "/img/minoxidil.jpg",
    descricao: "Estimule o crescimento saudável dos seus cabelos com ingredientes naturais."
  },
  {
    nome: "Perfume",
    preco: "R$ 169,90",
    oldpreco: "R$ 189,90",
    desconto: "10%",
    imagem: "/img/perfume.jpg",
    descricao: "Fragrância delicada e envolvente, feita com ingredientes naturais e veganos."
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "PRODUTOS NATURAIS, VOCÊ SÓ ENCONTRA AQUI, NA ECOBLOOM",
      subtitle: "Descontos exclusivos, preços acessíveis e parcelamento em até 6x.",
      image: "/img/compras.png"
    },
    {
      title: "NOSSOS PRODUTOS SÃO TOTALMENTE VEGANOS",
      subtitle: "Nossos produtos não são testados em animais",
      image: "/img/coelho.png"
    },
    {
      title: "Não se preocupe com o meio ambiente, a gente se preocupa por você",
      subtitle: "Nossas embalagens são naturais e recicláveis",
      image: "/img/planeta.png"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-carousel">
            <div className={`slide ${currentSlide === 0 ? 'active' : ''}`}>
              <div className="slide-left">
                <h2>{slides[currentSlide].title}</h2>
                <p>{slides[currentSlide].subtitle}</p>
                <div className="hero-cta">
                  <a href="#ofertas" className="btn-primary">Ver Ofertas</a>
                  <a href="#mais" className="btn-outline">Ver Mais Vendidos</a>
                </div>
              </div>
              <div className="slide-right">
                <img src={slides[currentSlide].image} alt="Banner" />
              </div>
            </div>
            <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
            <button className="carousel-btn next" onClick={nextSlide}>›</button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container features-grid">
          <div className="feature">
            <img src="/img/motoboy.png" alt="motoboy" width="150px" />
            <h4>Nosso frete é rápido</h4>
            <p>Garantia até 7 dias</p>
          </div>
          <div className="feature">
            <img src="/img/formas.png" alt="" width="200px" height="120" />
            <h4>Diversas formas de pagamento</h4>
            <p>Parcelamos nossos produtos até 6x</p>
          </div>
          <div className="feature">
            <img src="/img/star.png" alt="" width="160px" height="150px" />
            <h4>Gostou? Não Gostou? Avalie-nos</h4>
            <p>Precisamos da sua opinião para sempre trazer o melhor</p>
          </div>
          <div className="feature">
            <img src="/img/comprando.png" alt="" width="120px" />
            <h4>A partir de 5 compras na nossa loja</h4>
            <p>A sua próxima compra é com frete grátis</p>
          </div>
        </div>
      </section>

      <section id="ofertas" className="ofertas container">
        <header className="section-header">
          <h3>Ofertas do Dia</h3>
        </header>
        <div className="product-row">
          {produtos.slice(0, 4).map((produto, index) => (
            <ProductCard key={index} produto={produto} />
          ))}
        </div>
      </section>

      <section id="mais" className="mais-vendidos container">
        <header className="section-header">
          <h1>Mais Vendidos</h1>
        </header>
        <div className="grid-products">
          {produtos.slice(4).map((produto, index) => (
            <ProductCard key={index + 4} produto={produto} />
          ))}
        </div>
      </section>

      <section id="novos" className="destaques container">
        <header className="section-header">
          <h3>Destaques dos nossos novos produtos</h3>
        </header>
        <div className="destaques-grid">
          <div className="banner-small">
            <img src="/img/esfoliante.jpg" alt="Esfoliante" />
            <div className="banner-small-txt">
              <h4>Esfoliante</h4>
              <p>Renove a sua pele com o frescor da natureza! Nosso esfoliante 100% natural remove as células mortas delicadamente.</p>
            </div>
          </div>
          <div className="banner-small">
            <img src="/img/aguam.jpg" alt="Água micelar" />
            <div className="banner-small-txt">
              <h4>Água micelar</h4>
              <p>Descubra o poder da limpeza suave com a nossa água micelar 100% natural.</p>
            </div>
          </div>
          <div className="banner-small">
            <img src="/img/espumab.webp" alt="Espuma de barbear" />
            <div className="banner-small-txt">
              <h4>Espuma de barbear</h4>
              <p>Transforme seu ritual de barbear em um momento de cuidado com a nossa espuma 100% natural.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="perguntas" className="faq container">
        <header className="section-header">
          <h3>Perguntas frequentes</h3>
        </header>
        <div className="faq-grid">
          <details>
            <summary>Posso acompanhar o rastreio do meu pedido em tempo real?</summary>
            <p>Pode, mas só disponibilizamos o rastreio no nosso aplicativo mobile.</p>
          </details>
          <details>
            <summary>Posso devolver um produto?</summary>
            <p>Sim, a política de devolução em até 7 dias úteis para todos os nossos itens.</p>
          </details>
          <details>
            <summary>Quais as formas de pagamento?</summary>
            <p>Cartão de crédito ou débito, Pix e Boleto.</p>
          </details>
          <details>
            <summary>Vocês vendem produtos sustentáveis?</summary>
            <p>Temos uma seção dedicada a produtos com certificação ecológica.</p>
          </details>
        </div>
      </section>
    </div>
  );
}