import type { CSSProperties } from "react";
import { MomentsRow } from "@/components/site/moments-row";
import { OrderBuilder } from "@/components/site/order-builder";
import { RevealObserver } from "@/components/site/reveal-observer";
import {
  MIN_BOXES,
  WHATSAPP_DISPLAY,
  faqs,
  testimonials,
  varieties,
  whatsappLink,
} from "@/lib/site";

const folders = [
  { label: "Variedades", href: "#variedades", color: "var(--wine)", ink: "var(--paper)", x: "4%" },
  { label: "Arma tu pedido", href: "#pedido", color: "var(--gold)", ink: "var(--paper-ink)", x: "27%" },
  { label: "El camino", href: "#proceso", color: "var(--granny)", ink: "var(--paper-ink)", x: "52%" },
  { label: "Preguntas", href: "#preguntas", color: "var(--chirimoya)", ink: "var(--paper-ink)", x: "74%" },
];

const labelFields = [
  ["Producto", "Manzana, palta y chirimoya"],
  ["Origen", "Yauyos, Lima — Perú"],
  ["Altura", "Más de 3.000 m s. n. m."],
  ["Presentación", "Caja de 18 a 20 kg"],
  ["Pedido mínimo", `${MIN_BOXES} cajas`],
  ["Entrega en Lima", "48 a 72 horas"],
];

/** A row of semicircles used as the torn or scalloped edge of a paper panel. */
function Scallops({ count, flip = false }: { count: number; flip?: boolean }) {
  const d = Array.from({ length: count }, (_, i) => `M${i * 20} 10 a10 10 0 0 1 20 0`).join(" ");
  return (
    <svg
      className="scallops"
      viewBox={`0 0 ${count * 20} 10`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path d={`${d} V10 H0 Z`} />
    </svg>
  );
}

const WA = whatsappLink();

/** Torn top and bottom edges for a paper slip, as a clip-path polygon. */
function tornEdges(teeth = 22, depth = 8) {
  const top = Array.from({ length: teeth + 1 }, (_, i) => `${(i / teeth) * 100}% ${i % 2 ? depth : 0}px`);
  const bottom = Array.from({ length: teeth + 1 }, (_, i) => {
    const k = teeth - i;
    return `${(k / teeth) * 100}% calc(100% - ${k % 2 ? depth : 0}px)`;
  });
  return `polygon(${[...top, ...bottom].join(", ")})`;
}

const TORN = tornEdges();

export default function DeyssiWebsite() {
  return (
    <>
      <RevealObserver />

      <header className="site-bar">
        <div className="frame site-bar__inner">
          <nav className="site-bar__links" aria-label="Secciones">
            <a href="#variedades">Variedades</a>
            <a href="#pedido">Pedido</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <a href="#inicio" className="site-bar__mark">
            Deyssi
          </a>
          <a className="btn btn--accent btn--small" href={WA} target="_blank" rel="noopener noreferrer">
            Pedir por WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero: the crate label */}
        <section id="inicio" className="hero">
          <div className="frame hero__head">
            <h1 className="t-display hero__title">Fruta de Yauyos</h1>
            <p className="t-lead hero__sub">
              Manzanas, paltas y chirimoyas de los valles de Yauyos. Las
              vendemos por caja a mercados, juguerías y distribuidoras de todo el
              Perú.
            </p>
          </div>

          <div className="folders">
            <nav className="folders__nav" aria-label="Secciones de la página">
              {folders.map((f, i) => (
                <a
                  key={f.href}
                  href={f.href}
                  className="folder"
                  style={{ "--c": f.color, "--ink": f.ink, "--x": f.x, "--i": i } as CSSProperties}
                >
                  <span className="folder__tab">{f.label}</span>
                </a>
              ))}
            </nav>

            <div className="folder folder--front" style={{ "--c": "var(--paper)", "--x": "6%", "--i": 4 } as CSSProperties}>
              <span className="folder__tab" aria-hidden="true" />
              <div className="label">
                <div className="label__main">
                  <div className="label__top">
                    <div>
                      <p className="label__name">Deyssi</p>
                      <p className="label__kind">Frutas de altura · Productores y distribuidores</p>
                    </div>
                    <div className="label__actions">
                      <a className="btn btn--accent" href={WA} target="_blank" rel="noopener noreferrer">
                        Cotizar por WhatsApp
                      </a>
                      <a className="text-link" href="#pedido">
                        Armar mi pedido
                      </a>
                    </div>
                  </div>
                  <dl className="label__fields">
                    {labelFields.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <figure className="label__plate">
                  <img
                    src="/manzanas-yauyos.jpg"
                    alt="Manzanas rojas sobre una estera, con los nevados de Yauyos al fondo"
                    width={1024}
                    height={1024}
                    fetchPriority="high"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* About: the family letter */}
        <section id="nosotros" className="letter-section">
          <article className="letter" data-reveal>
            <div className="letter__sheet">
              <img className="letter__portrait" src="/apple-criolla.jpg" alt="" width={88} height={88} loading="lazy" />
              <h2 className="t-head letter__title">Una familia de Yauyos</h2>
              <p>
                Somos una empresa familiar. Desde hace tres generaciones
                cultivamos y llevamos fruta de nuestros valles a los mercados de
                Lima y del resto del Perú.
              </p>
              <p>
                Nuestras frutas vienen directamente de Yauyos, donde{" "}
                <mark>la altura y el clima de la sierra</mark> les dan un sabor
                que se nota en el primer mordisco.
              </p>
              <p>
                Cada fruta se escoge a mano. Solo va a la caja la de primera
                calidad, fresca y con buena presentación para tu puesto.
              </p>
              <p>
                Atendemos solo por WhatsApp. Así hablas siempre con nosotros y
                sabes cuándo sale y cuándo llega tu pedido.
              </p>
              <p className="letter__sign">Deyssi y familia</p>
              <p className="letter__role">Productores y distribuidores, Yauyos</p>
            </div>
            <Scallops count={16} flip />
            <div className="letter__stub">
              <p>
                Pedidos y cotizaciones
                <br />
                <strong>{WHATSAPP_DISPLAY}</strong>
              </p>
              <a className="btn btn--accent" href={WA} target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp
              </a>
            </div>
          </article>
        </section>

        {/* Showcase: one crate label per variety */}
        <section id="variedades" className="slips-section">
          <img
            className="slips-section__photo"
            src="/campos-yauyos.jpg"
            alt="Huerto de manzanos en un valle de Yauyos con montañas nevadas"
            width={1024}
            height={1024}
            loading="lazy"
          />
          <div className="frame slips-section__copy">
            <div className="slips-section__scrim" data-reveal>
              <h2 className="t-head">Lo que cosechamos</h2>
              <p className="t-lead">
                Cuatro manzanas de altura, palta y chirimoya. Todo se elige a
                mano y se vende por caja, directo desde Yauyos.
              </p>
            </div>
          </div>
          <ul className="slips">
            {varieties.map((v, i) => (
              <li
                key={v.id}
                className="slip"
                data-reveal
                style={{ "--h": `${[44, 38, 47, 40, 45, 49][i]}svh`, "--r": `${[0, -1.5, 0, 1.2, 0, -1][i]}deg`, "--d": `${i * 70}ms` } as CSSProperties}
              >
                <h3 className="slip__name">{v.name}</h3>
                <p className="slip__rule" aria-hidden="true">
                  - - - - - - - - - - - - - - - - - - - -
                </p>
                <p>{v.description}</p>
                <p className="slip__meta">
                  {v.box}
                  <br />
                  {v.season}
                  <br />
                  Origen: Yauyos
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* The live thing: build an order */}
        <section id="pedido" className="order-section">
          <div className="frame order-section__head">
            <h2 className="t-head" data-reveal>
              Arma tu pedido
            </h2>
            <p className="t-body order-section__intro" data-reveal style={{ "--d": "80ms" } as CSSProperties}>
              Elige cuántas cajas quieres de cada fruta. Te armamos el mensaje y
              lo envías por WhatsApp; nosotros te confirmamos precio y fecha de
              entrega.
            </p>
          </div>
          <div className="frame" data-reveal style={{ "--d": "160ms" } as CSSProperties}>
            <OrderBuilder />
          </div>
        </section>

        {/* How it works: from the tree to the stall */}
        <section id="proceso" className="moments">
          <MomentsRow />
        </section>

        {/* Testimonials: paper slips */}
        <section id="testimonios" className="quotes">
          <div className="frame">
            <h2 className="t-head" data-reveal>
              Nuestros clientes
            </h2>
          </div>
          <div className="quotes__fan">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className="quote-slip"
                data-reveal
                style={{ "--r": `${[-4, 2, 5][i]}deg`, "--h": `${[440, 520, 600][i]}px`, "--d": `${i * 90}ms`, clipPath: TORN } as CSSProperties}
              >
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.business}</span>
                </figcaption>
                <blockquote>{t.text}</blockquote>
              </figure>
            ))}
          </div>
        </section>

        {/* FAQ beside a tall photograph */}
        <section id="preguntas" className="faq">
          <div className="frame faq__grid">
            <div className="faq__text">
              <h2 className="t-head" data-reveal>
                Preguntas frecuentes
              </h2>
              <ul className="faq__facts" data-reveal style={{ "--d": "80ms" } as CSSProperties}>
                <li>Pedido mínimo: {MIN_BOXES} cajas (180 a 200 kg)</li>
                <li>Entregas en Lima: 48 a 72 horas</li>
                <li>Atención: lunes a sábado, 7:00 a 18:00</li>
                <li>Pagos: efectivo, transferencia, Yape y Plin</li>
              </ul>
              <div className="faq__list" data-reveal style={{ "--d": "160ms" } as CSSProperties}>
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <div className="faq__actions">
                <a className="btn btn--accent" href={WA} target="_blank" rel="noopener noreferrer">
                  Preguntar por WhatsApp
                </a>
                <a className="text-link" href="#pedido">
                  Armar mi pedido
                </a>
              </div>
            </div>
            <div className="faq__pics">
              <img
                className="faq__tall"
                src="/apples4.jpg"
                alt="Manzanas a la luz de la tarde"
                width={900}
                height={1200}
                loading="lazy"
              />
              <img
                className="faq__square"
                src="/palta.jpg"
                alt="Paltas enteras y partidas"
                width={600}
                height={600}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Contact: a card on a photograph */}
        <section id="contacto" className="contact">
          <img
            className="contact__photo"
            src="/apples.jpg"
            alt="Manzanas rojas y verdes recién llegadas"
            width={1280}
            height={853}
            loading="lazy"
          />
          <div className="frame contact__frame">
            <div className="contact__card" data-reveal>
              <h2 className="contact__title">Pide por WhatsApp</h2>
              <p>Es nuestro único canal para cotizaciones, pedidos y consultas.</p>
              <p className="contact__place">
                Yauyos, Lima — Perú
                <br />
                Entregas en Lima y a todo el país
              </p>
              <dl className="contact__hours">
                <div>
                  <dt>Lunes a sábado</dt>
                  <dd>7:00 – 18:00</dd>
                </div>
                <div>
                  <dt>Domingo</dt>
                  <dd>Cerrado</dd>
                </div>
              </dl>
              <p className="contact__phone">{WHATSAPP_DISPLAY}</p>
              <a className="btn btn--accent btn--block" href={WA} target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer: the back of the label */}
      <footer className="site-footer">
        <div className="frame">
          <div className="postcard" data-reveal>
            <Scallops count={12} />
            <div className="postcard__body">
              <div className="postcard__message">
                <p className="postcard__sign">Hasta la próxima cosecha</p>
                <p>
                  Deyssi es una empresa familiar de Yauyos que lleva manzanas,
                  paltas y chirimoyas a mercados y negocios de todo el Perú.
                </p>
              </div>
              <div className="postcard__address">
                <img className="postcard__stamp" src="/chirimoya.jpg" alt="" width={88} height={117} loading="lazy" />
                <a href={WA} target="_blank" rel="noopener noreferrer">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <a href="#contacto">Yauyos, Lima — Perú</a>
                <a href="#preguntas">Lunes a sábado, 7:00 a 18:00</a>
                <a href="#pedido">Arma tu pedido</a>
              </div>
            </div>
            <div className="postcard__imprint">
              <p>
              © {new Date().getFullYear()} Deyssi — Frutas de Yauyos. Sus datos
              personales se tratan conforme a la Ley de Protección de Datos
              Personales del Perú. Foto del camino:{" "}
              <a href="https://commons.wikimedia.org/w/index.php?curid=60022232">
                “Laguna en la ruta a Nor Yauyos”
              </a>{" "}
              de Heiner Amado Cadillo,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
              </p>
            </div>
          </div>
        </div>
        <p className="site-footer__name" aria-hidden="true">
          Deyssi
        </p>
      </footer>
    </>
  );
}
