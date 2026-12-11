
import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import WhatsAppButton from "./components/WhatsAppButton";

const WHATSAPP_NUMBER = "5574542853";

// En computadora abre WhatsApp Web; en celular utiliza WhatsApp.
const getWhatsAppUrl = (message) => {
  const phone = `52${WHATSAPP_NUMBER}`;
  const encodedMessage = encodeURIComponent(message);
  const isDesktop = window.matchMedia("(min-width: 768px)").matches;

  return isDesktop
    ? `https://web.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`
    : `https://wa.me/${phone}?text=${encodedMessage}`;
};

const services = [
  {
    icon: "🔎",
    number: "01",
    title: "Análisis de tu situación",
    description:
      "Revisamos contigo lo ocurrido, cómo se realizó el movimiento de dinero y qué información tienes disponible para identificar posibles alternativas.",
    className: "service-explore",
  },
  {
    icon: "🧭",
    number: "02",
    title: "Orientación para intentar recuperar tu dinero",
    description:
      "Exploramos contigo las opciones que podrían existir para buscar la recuperación de tus recursos, de acuerdo con las características de tu caso.",
    className: "service-guide",
  },
  {
    icon: "🤝",
    number: "03",
    title: "Acompañamiento durante el proceso",
    description:
      "Te orientamos sobre los pasos que podrías considerar y te ayudamos a comprender las alternativas disponibles para tu situación.",
    className: "service-assets",
  },
];

const steps = [
  {
    number: "01",
    title: "Revisión de evidencias",
    description:
      "Revisamos a detalle las evidencias de lo que pasó, conversaciones y comprobantes de pago, para evaluar si aún se puede hacer algo.",
  },
  {
    number: "02",
    title: "Alternativas disponibles",
    description:
      "Te brindamos un informe detallado de la situación actual para explicarte las alternativas disponibles. Se te explica qué se puede hacer y si tiene algún costo; tú decides si deseas continuar.",
  },
  {
    number: "03",
    title: "Iniciamos la aclaración",
    description:
      "Te enviamos la aclaración para que la puedas revisar a detalle y veas los puntos a tu favor y cómo aprovecharlos.",
  },
  {
    number: "04",
    title: "Conclusión",
    description:
      "Con la resolución final te damos acompañamiento en todo momento hasta que se logre la recuperación, en caso de que sea posible.",
  },
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".saf-home .reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}

function EmojiTicker() {
  const items = [
    "ORIENTACIÓN FINANCIERA",
    "ANÁLISIS DE TU SITUACIÓN",
    "ALTERNATIVAS PARA TUS RECURSOS",
    "ACOMPAÑAMIENTO PERSONALIZADO",
    "UN PASO A LA VEZ",
  ];

  return (
    <div className="emoji-ticker" aria-label="Enfoque de ARF">
      <div className="ticker-track">
        {[...items, ...items].map((item, index) => (
          <span className="ticker-item" key={`${item}-${index}`}>
            {item}
            <span className="ticker-star">✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    horarioDesde: "",
    horarioHasta: "",
    cantidad: "",
    tiempo: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hola, ARF. Me gustaría recibir orientación sobre mi situación.",
      "",
      `Nombre del cliente: ${form.nombre}`,
      `Número de teléfono: ${form.telefono}`,
      `Correo electrónico: ${form.correo}`,
      `Horario en el que se le puede contactar: ${form.horarioDesde} a ${form.horarioHasta}`,
      `¿Cuánto dinero perdió?: ${form.cantidad}`,
      `¿Hace cuánto tiempo ocurrió?: ${form.tiempo}`,
    ].join("\n");

    const url = getWhatsAppUrl(message);

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="ARF-hero" id="inicio">
      <div className="hero-orbit hero-orbit-one" />
      <div className="hero-orbit hero-orbit-two" />

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-label"></div>

          <h1>
            Cada situación
            tiene un camino
            <br />
            <span>Exploremos el tuyo</span>
          </h1>

          <p className="hero-description">
            Acompañamos a explorar alternativas para tus activos,
            comprender tus opciones y encontrar posibles caminos
            según tu situación.
          </p>

          <div className="hero-note">
            <span className="note-icon">✳</span>
            <span>
              Atención personalizada y comunicación clara.
            </span>
          </div>
        </div>

        <div className="hero-visual hero-form-visual">
          <form
            className="contact-form hero-contact-form"
            onSubmit={handleSubmit}
          >
            <div className="form-heading">
              <span className="eyebrow">PRIMER CONTACTO ✳</span>
              <h3>Cuéntanos tu situación</h3>
              <p>
                Completa estos seis datos para que podamos
                conocer tu caso y contactarte.
              </p>
            </div>

            <div className="form-grid">
              <label className="field">
                <span>1. Nombre del cliente *</span>
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={updateField}
                  placeholder="Nombre completo"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="field">
                <span>2. Número de teléfono *</span>
                <input
                  name="telefono"
                  type="tel"
                  value={form.telefono}
                  onChange={updateField}
                  placeholder="Número de teléfono"
                  autoComplete="tel"
                  required
                />
              </label>

              <label className="field field-full">
                <span>3. Correo electrónico *</span>
                <input
                  name="correo"
                  type="email"
                  value={form.correo}
                  onChange={updateField}
                  placeholder="tunombre@correo.com"
                  autoComplete="email"
                  required
                />
              </label>

              <div className="field field-full">
                <span>
                  4. Horario en el que se le puede contactar *
                </span>

                <div className="hero-time-fields">
                  <label>
                    <small>Desde</small>
                    <input
                      name="horarioDesde"
                      type="time"
                      value={form.horarioDesde}
                      onChange={updateField}
                      required
                    />
                  </label>

                  <label>
                    <small>Hasta</small>
                    <input
                      name="horarioHasta"
                      type="time"
                      value={form.horarioHasta}
                      onChange={updateField}
                      required
                    />
                  </label>
                </div>
              </div>

              <label className="field">
                <span>5. ¿Cuánto dinero perdió? *</span>
                <input
                  name="cantidad"
                  type="number"
                  min="1"
                  step="0.01"
                  value={form.cantidad}
                  onChange={updateField}
                  placeholder="Cantidad aproximada"
                  required
                />
              </label>

              <label className="field">
                <span>6. ¿Hace cuánto tiempo ocurrió? *</span>
                <select
                  name="tiempo"
                  value={form.tiempo}
                  onChange={updateField}
                  required
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Hace menos de una semana">
                    Menos de una semana
                  </option>
                  <option value="Entre una semana y un mes">
                    De 1 semana a 1 mes
                  </option>
                  <option value="Entre 1 y 3 meses">
                    De 1 a 3 meses
                  </option>
                  <option value="Entre 3 y 6 meses">
                    De 3 a 6 meses
                  </option>
                  <option value="Entre 6 meses y 1 año">
                    De 6 meses a 1 año
                  </option>
                  <option value="Hace más de un año">
                    Más de un año
                  </option>
                </select>
              </label>
            </div>

            <button className="form-submit" type="submit">
              <span>💬</span>
              Enviar datos por WhatsApp
              <span className="submit-arrow">↗</span>
            </button>

            <p className="form-footnote">
              WhatsApp se abrirá para que revises el mensaje
              y decidas enviarlo. El envío no se realiza automáticamente.
            </p>
          </form>
        </div>
      </div>

      <div className="hero-bottomline container">
        <span>ATENCIÓN PERSONALIZADA</span>
        <span className="hero-bottom-symbol">✳</span>
        <a href="#servicios">CONOCE NUESTROS SERVICIOS ↓</a>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services-section" id="servicios">
      <div className="container">
        <div className="service-showcase">
          {services.map((service) => (
            <article
              className={`service-panel ${service.className} reveal`}
              key={service.number}
            >
              <div className="service-panel-top">
                <span>{service.number} / ARF</span>
                <span className="service-panel-icon">
                  {service.icon}
                </span>
              </div>

              <div className="service-panel-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contacto">
                  Cuéntanos tu situación <span>↗</span>
                </a>
              </div>

              <span className="service-watermark">
                {service.number}
              </span>
            </article>
          ))}
        </div>

        <div className="service-disclaimer">
          <span>✳</span>
          <p>
            La posibilidad de recuperar los recursos depende de las
            circunstancias de cada situación. No podemos garantizar
            la recuperación del dinero ni un resultado determinado.
          </p>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section
      className="process-section section-anchor"
      id="proceso"
    >
      <div className="container">
        <div className="process-top reveal">
          <div>
            <span className="eyebrow">
              ¿QUÉ SUCEDE DESPUÉS DE CONTACTARNOS?
            </span>

            <h2>
              te acompañamos
              <br />
              <em>paso a paso en este PROCESO.</em>
            </h2>
          </div>

          <div className="process-top-copy">
            <span className="process-big-emoji">🧩</span>
            <p>
              Conocemos tu situación, revisamos la información que tengas
              y exploramos contigo qué alternativas podrían considerarse.
            </p>
          </div>
        </div>

        <div className="process-route">
          <div className="process-route-line" />

          {steps.map((step, index) => (
            <article
              className={`process-step reveal process-step-${index + 1}`}
              key={step.number}
            >
              <div className="process-step-marker">
                <span>{step.number}</span>
              </div>

              <div className="process-step-card">
                <div className="process-step-card-top">
                  <span>{step.number} / ETAPA</span>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="process-final reveal">
          <span>🌱</span>

          <div>
            <strong>
              Comencemos por conocer lo que ocurrió.
            </strong>
            <p>Podemos conversar sobre tu situación.</p>
          </div>

          <a href="#contacto">
            Contactar <span>↗</span>
          </a>
        </div>

        <p className="process-disclaimer">
          La orientación de ARF no garantiza la recuperación del dinero.
          Las alternativas dependen de las circunstancias de cada caso.
        </p>
      </div>
    </section>
  );
}

function ContactSection() {
  const message =
    "Hola, ARF. Me gustaría recibir orientación sobre mi situación.";

  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <section
      className="contact-section section-anchor"
      id="contacto"
    >
      <div className="container contact-layout contact-information-only">
        <div className="contact-information reveal">
          <span className="eyebrow">
            ESTAMOS PARA ESCUCHARTE
          </span>

          <h2>
            Hablemos de
            <br />
            <em>lo que te sucedió.</em>
          </h2>

          <p>
            Si perdiste dinero por una estafa, un fraude o una situación
            relacionada con una inversión, cuéntanos brevemente qué ocurrió.
            Queremos conocer tu caso para orientarte sobre las posibles
            alternativas que podrías explorar.
          </p>

          <a
            className="contact-whatsapp-link"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>💬</span>
            Contactar por WhatsApp
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />

        <main className="saf-home">
        <Hero />
        <EmojiTicker />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <WhatsAppButton />
    </>
  );
}
