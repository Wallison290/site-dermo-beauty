"use client";

import { useEffect, type CSSProperties } from "react";

const clinic = {
  name: "Dermo Beauty Estética",
  professional: "Ana Parice",
  role: "Esteticista & Cosmetóloga",
  phone: "(62) 99303-0434",
  whatsapp: "5562993030434",
  instagram: "https://www.instagram.com/dermo_beauty/",
  address:
    "Rua R 17, nº 176, Quadra R 15, Setor Oeste, Goiânia - GO, CEP 74125-170",
};

const whatsappLink = (message: string, campaign: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
    message,
  )}&utm_source=site&utm_medium=botao&utm_campaign=${campaign}`;

const links = {
  hero: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name} e gostaria de agendar minha avaliação.`,
    "hero",
  ),
  tratamentos: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name}, vi os tratamentos e quero saber qual é o mais indicado para mim.`,
    "tratamentos",
  ),
  diferenciais: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name} e gostaria de conversar com a equipe sobre os tratamentos.`,
    "diferenciais",
  ),
  resultados: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name}, vi como funciona o acompanhamento e gostaria de avaliar o meu caso.`,
    "resultados",
  ),
  depoimentos: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name} e quero tirar uma dúvida antes de agendar.`,
    "depoimentos",
  ),
  agendamento: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name} e quero agendar minha avaliação. Quais horários estão disponíveis?`,
    "agendamento",
  ),
  contato: whatsappLink(
    `Olá! Vim pelo site da ${clinic.name} e gostaria de falar com a equipe.`,
    "contato",
  ),
  phone: `tel:+${clinic.whatsapp}`,
  instagram: clinic.instagram,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinic.address,
  )}`,
};

const treatments = [
  {
    number: "01",
    title: "Cuidados Faciais",
    description:
      "Protocolos personalizados para cuidar da saúde, textura e luminosidade da pele.",
    items: [
      "Limpeza de pele",
      "Tratamento para melasma",
      "Laser facial",
      "Luz pulsada",
    ],
    image: "/assets/images/resultado-botox.png",
    imageAlt: "Tratamento facial realizado na Dermo Beauty Estética",
    interest: "facial",
    position: "top",
  },
  {
    number: "02",
    title: "Harmonização Facial",
    description:
      "Procedimentos planejados para valorizar os traços com equilíbrio e naturalidade.",
    items: [
      "Preenchimento labial",
      "Preenchimento de mento",
      "Preenchimento malar",
      "Rinomodelação",
    ],
    image: "/assets/images/resultado-labios.png",
    imageAlt: "Resultado de harmonização facial com aparência natural",
    interest: "harmonizacao",
    position: "center",
  },
  {
    number: "03",
    title: "Tratamentos Corporais",
    description:
      "Cuidados voltados para contorno corporal, circulação, conforto e bem-estar.",
    items: [
      "Crio Slim",
      "Endermoterapia",
      "Drenagem linfática",
      "Massagem corporal",
    ],
    image: "/assets/images/procedimento-clinica.png",
    imageAlt: "Profissional realizando procedimento estético na clínica",
    interest: "corporal",
    position: "center",
  },
  {
    number: "04",
    title: "Estética Integrada",
    description:
      "Avaliação individualizada que combina escuta, tecnologia e protocolos direcionados.",
    items: [
      "Avaliação estética personalizada",
      "Protocolos faciais combinados",
      "Protocolos corporais combinados",
      "Acompanhamento individual",
    ],
    image: "/assets/images/resultado-rinomodelacao.png",
    imageAlt: "Atendimento facial personalizado na Dermo Beauty Estética",
    interest: "integrada",
    position: "top",
  },
];

const differentials = [
  {
    number: "01",
    title: "Atendimento personalizado",
    text: "Atenção individual, explicações cuidadosas e um plano alinhado às suas necessidades.",
  },
  {
    number: "02",
    title: "Reputação comprovada",
    text: "Nota máxima no Google, com 117 avaliações sobre atendimento e qualidade.",
  },
  {
    number: "03",
    title: "Ambiente acolhedor",
    text: "Uma estrutura confortável, limpa e preparada para tornar sua experiência agradável.",
  },
  {
    number: "04",
    title: "Tratamentos completos",
    text: "Procedimentos faciais e corporais conduzidos por uma equipe atenciosa e qualificada.",
  },
];

const reviews = [
  {
    name: "Jacqueline Silvestre Pereira",
    text: "A Dermo Beauty é uma das melhores clínicas que frequento em Goiânia. Atendimento personalizado de altíssima qualidade da recepção ao consultório. Procedimentos maravilhosos e instalações confortáveis. Recomendo!",
  },
  {
    name: "João Paulo Senida",
    text: "Experiência impecável, clínica bem iluminada, cheirosa, atendimento confortável, atenção em todos os detalhes e uma profissional extremamente competente e cuidadosa.",
  },
  {
    name: "Thaysa Romanhol",
    text: "Dra. Ana é muito simpática e se preocupa em melhorar nossa aparência e bem-estar. A clínica é completa e oferece uma gama de serviços na área da estética.",
  },
  {
    name: "Amanda Santana",
    text: "Excelente ambiente, bom atendimento, atendem no horário e prestam um serviço de qualidade. Gostei!",
  },
  {
    name: "Diuliane Duarte",
    text: "Lugar aconchegante. A Ana foi muito querida, atenciosa e competente. Gostei bastante. Super indico!",
  },
];

const SectionWave = ({ className = "" }: { className?: string }) => (
  <div className={`section-wave ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
      <path d="M0,64 C240,110 480,8 720,32 C960,56 1200,104 1440,56 L1440,110 L0,110 Z" />
    </svg>
  </div>
);

const WhatsAppIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="currentColor"
      d="M12.04 2a9.84 9.84 0 0 0-8.46 14.86L2 22l5.3-1.55A9.94 9.94 0 1 0 12.04 2Zm0 17.82a7.9 7.9 0 0 1-4.03-1.1l-.29-.17-3.14.92.94-3.06-.19-.31a7.8 7.8 0 1 1 6.71 3.72Zm4.34-5.9c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.61.77-.75.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.91-1.18a7.15 7.15 0 0 1-1.32-1.64c-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.73-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.63.3-.22.24-.83.81-.83 1.98s.85 2.3.97 2.46c.12.16 1.67 2.55 4.05 3.58.57.24 1.01.39 1.35.5.57.18 1.09.16 1.5.1.46-.07 1.4-.58 1.6-1.13.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
    />
  </svg>
);

export default function Home() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px" },
      );

      revealElements.forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const trackClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-track]",
      );
      if (!target) return;

      const dataLayer = (
        window as Window & {
          dataLayer?: Array<Record<string, string | undefined>>;
        }
      ).dataLayer;
      const payload = {
        event: target.dataset.track,
        tratamento_interesse: target.dataset.interest,
      };

      if (dataLayer) dataLayer.push(payload);
      else
        (
          window as Window & {
            dataLayer?: Array<Record<string, string | undefined>>;
          }
        ).dataLayer = [payload];
    };

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, []);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: clinic.name,
    image:
      "https://dermo-beauty-estetica.vercel.app/assets/images/ana-parice-hero.png",
    telephone: clinic.phone,
    url: "https://dermo-beauty-estetica.vercel.app",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua R 17, nº 176, Quadra R 15",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      postalCode: "74125-170",
      addressCountry: "BR",
    },
    sameAs: [clinic.instagram],
    openingHours: ["Mo-Fr 08:00-19:00", "Sa 08:00-16:00"],
    priceRange: "$$",
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Dermo Beauty — início">
            <span className="brand-mark">DB</span>
            <span className="brand-copy">
              <strong>DERMO BEAUTY</strong>
              <small>ESTÉTICA</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#tratamentos">Tratamentos</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#resultados">Como cuidamos</a>
            <a href="#ana-parice">Ana Parice</a>
            <a href="#depoimentos">Avaliações</a>
            <a href="#contato">Contato</a>
          </nav>

          <a
            className="button button-primary header-cta"
            href={links.agendamento}
            target="_blank"
            rel="noreferrer"
            data-track="click_whatsapp_header"
          >
            Agendar avaliação
          </a>

          <details className="mobile-menu">
            <summary aria-label="Abrir menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Navegação para celular">
              <a href="#tratamentos">Tratamentos</a>
              <a href="#diferenciais">Diferenciais</a>
              <a href="#resultados">Como cuidamos</a>
              <a href="#ana-parice">Ana Parice</a>
              <a href="#depoimentos">Avaliações</a>
              <a href="#contato">Contato</a>
              <a
                className="button button-primary button-wide"
                href={links.agendamento}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_menu"
              >
                Agendar avaliação
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-pattern" aria-hidden="true" />
          <img
            className="hero-image"
            src="/assets/images/ana-parice-hero.png"
            alt="Ana Parice, esteticista e cosmetóloga da Dermo Beauty Estética"
            width="463"
            height="621"
            fetchPriority="high"
          />
          <div className="hero-overlay" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-content" data-reveal>
              <p className="eyebrow eyebrow-light">Estética, saúde e propósito</p>
              <h1>
                Sua beleza,
                <em>respeitando quem você é.</em>
              </h1>
              <p className="hero-lead">
                Cuidado personalizado, escuta atenta e tecnologia com propósito
                para realçar sua beleza com naturalidade.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-accent"
                  href={links.hero}
                  target="_blank"
                  rel="noreferrer"
                  data-track="click_whatsapp_hero"
                >
                  <WhatsAppIcon />
                  Falar no WhatsApp
                </a>
                <a className="text-link text-link-light" href="#tratamentos">
                  Ver tratamentos <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="microcopy microcopy-light">
                Atendimento presencial no Setor Oeste, em Goiânia.
              </p>
            </div>

            <div className="hero-proof" data-reveal>
              <div>
                <strong>Individual</strong>
                <span>Avaliação personalizada</span>
              </div>
              <div>
                <strong>Completa</strong>
                <span>Cuidados faciais e corporais</span>
              </div>
              <div>
                <strong>Natural</strong>
                <span>Você em sua melhor versão</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section treatments" id="tratamentos">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Tratamentos</p>
                <h2>
                  Cuidado completo para <span>cada fase de você.</span>
                </h2>
              </div>
              <p>
                A partir de uma avaliação individual, nossa equipe orienta o
                protocolo mais adequado aos seus objetivos, respeitando seu
                momento e sua individualidade.
              </p>
            </div>

            <div className="treatments-grid">
              {treatments.map((treatment, index) => (
                <article
                  className="treatment-card"
                  data-reveal
                  style={{ "--delay": `${index * 90}ms` } as CSSProperties}
                  key={treatment.number}
                >
                  <div className="treatment-media">
                    <img
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      width="757"
                      height="777"
                      loading="lazy"
                      style={{ objectPosition: treatment.position }}
                    />
                    <span>{treatment.number}</span>
                  </div>
                  <div className="treatment-body">
                    <h3>{treatment.title}</h3>
                    <p>{treatment.description}</p>
                    <ul>
                      {treatment.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a
                      className="text-link"
                      href={links.tratamentos}
                      target="_blank"
                      rel="noreferrer"
                      data-track="click_whatsapp_tratamentos"
                      data-interest={treatment.interest}
                    >
                      Quero saber mais
                      <span className="link-arrow" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="section-cta" data-reveal>
              <a
                className="button button-primary"
                href={links.tratamentos}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_tratamentos"
              >
                Encontrar meu tratamento
              </a>
              <p>Não sabe por onde começar? A avaliação é o primeiro passo.</p>
            </div>
          </div>
        </section>

        <section className="image-band" id="diferenciais">
          <img
            className="image-band-background"
            src="/assets/images/procedimento-clinica.png"
            alt=""
            width="469"
            height="624"
            loading="lazy"
            aria-hidden="true"
          />
          <div className="image-band-overlay" aria-hidden="true" />
          <div className="container image-band-content">
            <div className="section-heading section-heading-light" data-reveal>
              <div>
                <p className="eyebrow eyebrow-light">Por que a Dermo Beauty</p>
                <h2>
                  A experiência também faz parte <span>do seu cuidado.</span>
                </h2>
              </div>
              <p>
                Da primeira conversa ao acompanhamento, cada detalhe foi
                pensado para você se sentir segura, acolhida e bem orientada.
              </p>
            </div>

            <div className="differentials-grid">
              {differentials.map((item, index) => (
                <article
                  className="differential-item"
                  data-reveal
                  style={{ "--delay": `${index * 90}ms` } as CSSProperties}
                  key={item.number}
                >
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <a
              className="button button-accent"
              href={links.diferenciais}
              target="_blank"
              rel="noreferrer"
              data-track="click_whatsapp_diferenciais"
            >
              Conversar com a equipe
            </a>
          </div>
          <SectionWave className="wave-paper" />
        </section>

        <section className="section results" id="resultados">
          <div className="container results-grid">
            <div className="results-visual" data-reveal>
              <div className="results-photo-shell">
                <img
                  src="/assets/images/procedimento-clinica.png"
                  alt="Ana Parice realizando um procedimento estético personalizado"
                  width="469"
                  height="624"
                  loading="lazy"
                />
              </div>
              <div className="results-badge">
                <strong>5,0</strong>
                <span>117 avaliações no Google</span>
              </div>
              <div className="results-accent" aria-hidden="true" />
            </div>

            <div className="results-content" data-reveal>
              <p className="eyebrow">Como cuidamos de você</p>
              <h2>
                Resultados começam com <span>um plano bem pensado.</span>
              </h2>
              <p className="lead">
                Sem fórmulas prontas. Buscamos compreender seus objetivos,
                orientar cada escolha e acompanhar sua evolução de forma
                responsável.
              </p>

              <div className="result-steps">
                <div>
                  <span>01</span>
                  <div>
                    <strong>Avaliação</strong>
                    <p>Escutamos sua história, expectativas e necessidades.</p>
                  </div>
                </div>
                <div>
                  <span>02</span>
                  <div>
                    <strong>Plano individual</strong>
                    <p>Definimos possibilidades adequadas ao seu momento.</p>
                  </div>
                </div>
                <div>
                  <span>03</span>
                  <div>
                    <strong>Evolução acompanhada</strong>
                    <p>Orientamos cada etapa e reavaliamos quando necessário.</p>
                  </div>
                </div>
              </div>

              <p className="result-note">
                Casos reais e comparativos de evolução são apresentados pela
                equipe mediante autorização. Os resultados variam conforme cada
                pessoa.
              </p>
              <a
                className="button button-primary"
                href={links.resultados}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_resultados"
              >
                Quero avaliar meu caso
              </a>
            </div>
          </div>
        </section>

        <section className="section professional" id="ana-parice">
          <div className="container professional-grid">
            <div className="professional-content" data-reveal>
              <p className="eyebrow">Quem cuida de você</p>
              <h2>
                Ana <span>Parice.</span>
              </h2>
              <p className="professional-role">Esteticista & Cosmetóloga</p>
              <p>
                À frente da Dermo Beauty, Ana une conhecimento técnico, escuta
                e sensibilidade para conduzir tratamentos que respeitam a
                individualidade de cada pessoa.
              </p>
              <p>
                Seu trabalho parte de um princípio simples: estética também é
                saúde, bem-estar e propósito. Por isso, cada atendimento começa
                com uma conversa cuidadosa e segue com escolhas conscientes,
                acolhimento e acompanhamento.
              </p>
              <a
                className="text-link"
                href={links.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Acompanhar no Instagram
                <span className="link-arrow" aria-hidden="true" />
              </a>
            </div>

            <figure className="professional-figure" data-reveal>
              <div className="professional-photo-frame">
                <img
                  src="/assets/images/ana-parice-retrato.png"
                  alt="Retrato de Ana Parice, esteticista e cosmetóloga"
                  width="462"
                  height="622"
                  loading="lazy"
                />
              </div>
              <figcaption>
                <strong>Ana Parice</strong>
                <span>Esteticista & Cosmetóloga</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section experience" id="depoimentos">
          <div className="container">
            <div className="experience-heading" data-reveal>
              <div>
                <p className="eyebrow">Experiências reais</p>
                <h2>
                  Quem vive o cuidado, <span>recomenda.</span>
                </h2>
              </div>
              <div className="rating-summary">
                <strong>5,0</strong>
                <div>
                  <span aria-label="5 estrelas">★★★★★</span>
                  <small>117 avaliações no Google</small>
                </div>
              </div>
            </div>

            <div className="reviews-grid">
              {reviews.map((review, index) => (
                <article
                  className={`review-card ${index === 0 ? "review-card-featured" : ""}`}
                  data-reveal
                  style={{ "--delay": `${(index % 3) * 90}ms` } as CSSProperties}
                  key={review.name}
                >
                  <span className="review-quote" aria-hidden="true">
                    “
                  </span>
                  <div className="review-stars" aria-label="5 estrelas">
                    ★★★★★
                  </div>
                  <blockquote>{review.text}</blockquote>
                  <footer>
                    <strong>{review.name}</strong>
                    <span>Avaliação publicada no Google</span>
                  </footer>
                </article>
              ))}
            </div>

            <div className="experience-cta" data-reveal>
              <a
                className="button button-outline"
                href={links.depoimentos}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_depoimentos"
              >
                Tirar uma dúvida
              </a>
              <p>Fale com a equipe sem compromisso.</p>
            </div>
          </div>
        </section>

        <section className="schedule" id="agendamento">
          <div className="schedule-shape schedule-shape-one" aria-hidden="true" />
          <div className="schedule-shape schedule-shape-two" aria-hidden="true" />
          <div className="container schedule-inner">
            <div className="schedule-heading" data-reveal>
              <p className="eyebrow eyebrow-light">Seu próximo passo</p>
              <h2>
                Vamos conversar sobre <span>o que faz sentido para você?</span>
              </h2>
            </div>

            <div className="schedule-steps">
              <div data-reveal>
                <span>01</span>
                <strong>Chame no WhatsApp</strong>
                <p>Você fala diretamente com nossa equipe.</p>
              </div>
              <div data-reveal>
                <span>02</span>
                <strong>Conte seu objetivo</strong>
                <p>Entendemos o que você deseja cuidar.</p>
              </div>
              <div data-reveal>
                <span>03</span>
                <strong>Escolha seu horário</strong>
                <p>Organizamos sua avaliação com tranquilidade.</p>
              </div>
            </div>

            <div className="schedule-action" data-reveal>
              <a
                className="button button-accent button-wide"
                href={links.agendamento}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_agendamento"
              >
                <WhatsAppIcon />
                Quero agendar minha avaliação
              </a>
              <p className="microcopy microcopy-light">
                Atendimento com hora marcada. Respondemos assim que possível no
                horário comercial.
              </p>
            </div>
          </div>
          <SectionWave className="wave-paper" />
        </section>

        <section className="section contact" id="contato">
          <div className="container contact-grid">
            <div className="contact-content" data-reveal>
              <p className="eyebrow">Onde estamos</p>
              <h2>
                Um espaço preparado para <span>receber você.</span>
              </h2>

              <div className="contact-blocks">
                <div>
                  <span>Endereço</span>
                  <address>
                    Rua R 17, nº 176, Quadra R 15
                    <br />
                    Setor Oeste, Goiânia - GO
                    <br />
                    CEP 74125-170
                  </address>
                </div>
                <div>
                  <span>Horários</span>
                  <p>
                    Segunda a sexta: 08:00–19:00
                    <br />
                    Sábado: 08:00–16:00
                    <br />
                    Domingo: fechado
                  </p>
                </div>
              </div>

              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={links.contato}
                  target="_blank"
                  rel="noreferrer"
                  data-track="click_whatsapp_contato"
                >
                  Agendar pelo WhatsApp
                </a>
                <a
                  className="text-link"
                  href={links.map}
                  target="_blank"
                  rel="noreferrer"
                >
                  Como chegar
                  <span className="link-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="map-shell" data-reveal>
              <iframe
                title="Mapa da Dermo Beauty Estética"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  clinic.address,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-card">
                <strong>Atendimento presencial</strong>
                <span>Agende antes de vir.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a className="brand brand-light" href="#inicio">
              <span className="brand-mark">DB</span>
              <span className="brand-copy">
                <strong>DERMO BEAUTY</strong>
                <small>ESTÉTICA</small>
              </span>
            </a>
            <p>
              Estética, saúde e propósito.
              <br />
              Cuidado que respeita sua individualidade.
            </p>
          </div>

          <div className="footer-column">
            <strong>Navegue</strong>
            <a href="#tratamentos">Tratamentos</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#ana-parice">Ana Parice</a>
            <a href="#depoimentos">Avaliações</a>
          </div>

          <div className="footer-column">
            <strong>Fale com a Dermo Beauty</strong>
            <a href={links.instagram} target="_blank" rel="noreferrer">
              @dermo_beauty
            </a>
            <a href={links.phone}>{clinic.phone}</a>
            <a href={links.map} target="_blank" rel="noreferrer">
              Setor Oeste, Goiânia
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Dermo Beauty Estética.</span>
          <span>Atendimento com agendamento.</span>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={links.agendamento}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp"
        data-track="click_whatsapp_floating"
      >
        <WhatsAppIcon />
        <span>Agendar</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
