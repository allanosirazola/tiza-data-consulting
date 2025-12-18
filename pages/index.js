import Head from "next/head";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import BlogCard from "../components/BlogCard";

export default function Home() {
  const { t } = useTranslation("home");

  const services = [
    {
      icon: "📊",
      title: t("services.dataEngineering.title"),
      desc: t("services.dataEngineering.desc"),
    },
    {
      icon: "☁️",
      title: t("services.cloud.title"),
      desc: t("services.cloud.desc"),
    },
    {
      icon: "🤖",
      title: t("services.ai.title"),
      desc: t("services.ai.desc"),
    },
    {
      icon: "💻",
      title: t("services.webDev.title"),
      desc: t("services.webDev.desc"),
    },
  ];

  const blogPosts = [
    {
      slug: "tendencias-datos-2025",
      title: t("blog.posts.post1.title"),
      excerpt: t("blog.posts.post1.excerpt"),
      date: "15 Ene 2025",
      readTime: "5 min",
    },
    {
      slug: "migracion-cloud",
      title: t("blog.posts.post2.title"),
      excerpt: t("blog.posts.post2.excerpt"),
      date: "10 Ene 2025",
      readTime: "7 min",
    },
    {
      slug: "ia-generativa-empresas",
      title: t("blog.posts.post3.title"),
      excerpt: t("blog.posts.post3.excerpt"),
      date: "5 Ene 2025",
      readTime: "6 min",
    },
  ];

  const partners = [
    { name: "AWS", logo: "/partners/aws.png" },
    { name: "Google Cloud", logo: "/partners/googlecloud.png" },
    { name: "Azure", logo: "/partners/azure.png" },
    { name: "Databricks", logo: "/partners/databricks.png" },
    { name: "Snowflake", logo: "/partners/snowflake.png" },
  ];

  const clients = [
    { name: "Heineken", logo: "/clients/heineken.png" },
    { name: "Indra", logo: "/clients/indra.png" },
    { name: "Capgemini", logo: "/clients/capgemini.png" },
    { name: "AWS", logo: "/clients/aws.png" },
    { name: "Schneider Electric", logo: "/clients/schneider.png" },
  ];

  const reviews = [
    { id: 0 },
    { id: 1 },
    { id: 2 },
  ];

  return (
    <>
      <Head>
        <title>Tiza Data Consulting | {t("meta.title")}</title>
        <meta name="description" content={t("meta.description")} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/tiza-icon-transparente.svg" />
        
        {/* Open Graph */}
        <meta property="og:title" content={`Tiza Data Consulting | ${t("meta.title")}`} />
        <meta property="og:description" content={t("meta.description")} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_ES" />
        <meta property="og:locale:alternate" content="en_US" />
      </Head>

      <Header />

      <main>
        {/* Hero Section */}
        <section id="inicio" className="hero-bg min-h-screen flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  {t("hero.title.line1")}
                  <span className="text-tiza-green"> {t("hero.title.highlight")}</span>
                  {t("hero.title.line2")}
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
                  {t("hero.subtitle")}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#contacto"
                    className="bg-tiza-green text-tiza-blue font-bold px-8 py-4 rounded-full text-lg shadow-lg hover:bg-opacity-90 transition-all hover:shadow-xl text-center"
                  >
                    {t("hero.cta.primary")}
                  </a>
                  <a
                    href="#servicios"
                    className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-tiza-blue transition-all text-center"
                  >
                    {t("hero.cta.secondary")}
                  </a>
                </div>
              </div>
              <div className="hidden lg:flex justify-center">
                <div className="relative">
                  <div className="w-80 h-80 bg-tiza-green/20 rounded-full absolute -top-10 -left-10 animate-pulse"></div>
                  <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <img 
                          src="/tiza-logo-transparente-dark.svg" 
                          alt="Tiza Data Consulting" 
                          className="w-80 h-80 object-contain"
                        />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-tiza-blue mb-6">
                  {t("about.title")}
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {t("about.paragraph1")}
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {t("about.paragraph2")}
                </p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-tiza-green">+50</p>
                    <p className="text-gray-600">{t("about.stats.projects")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-tiza-green">+20</p>
                    <p className="text-gray-600">{t("about.stats.clients")}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-tiza-green">5</p>
                    <p className="text-gray-600">{t("about.stats.years")}</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-tiza-blue to-tiza-blue/80 rounded-2xl p-10 text-white">
                <h3 className="text-2xl font-bold mb-6">{t("about.values.title")}</h3>
                <ul className="space-y-4">
                  {["innovation", "excellence", "transparency", "commitment"].map((value) => (
                    <li key={value} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <div>
                        <strong>{t(`about.values.${value}.title`)}</strong>
                        <p className="text-gray-300 text-sm">{t(`about.values.${value}.desc`)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="bg-tiza-gray py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-tiza-blue mb-4">
                {t("services.title")}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t("services.subtitle")}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="bg-white py-12 border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-500 mb-8 text-sm uppercase tracking-wider">
              {t("partners.title")}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex flex-col items-center gap-2"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-10 md:h-12 object-contain transition-all group-hover:grayscale group-hover:opacity-50"
                  />
                  <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {partner.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className="bg-tiza-gray py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-tiza-blue mb-4">
                {t("clients.title")}
              </h2>
              <p className="text-xl text-gray-600">
                {t("clients.subtitle")}
              </p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {clients.map((client) => (
                <div
                  key={client.name}
                  className="group flex flex-col items-center gap-2"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-12 md:h-16 object-contain transition-all group-hover:grayscale group-hover:opacity-50"
                  />
                  <span className="text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Contact Section */}
        <section id="contacto" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-tiza-blue mb-6">
                  {t("contact.title")}
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {t("contact.subtitle")}
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-tiza-green/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-tiza-blue">{t("contact.info.email.label")}</h4>
                      <a href="mailto:info@tizadataconsulting.com" className="text-gray-600 hover:text-tiza-green transition-colors">
                        info@tizadataconsulting.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-tiza-green/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-tiza-blue">{t("contact.info.phone.label")}</h4>
                      <a href="tel:+34912345678" className="text-gray-600 hover:text-tiza-green transition-colors">
                        +34 912 345 678
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-tiza-green/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-tiza-blue">{t("contact.info.address.label")}</h4>
                      <p className="text-gray-600">
                        Calle Ejemplo 123<br />
                        28001 Madrid, España
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-tiza-gray rounded-2xl p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-tiza-blue mb-2">
                        {t("contact.form.name")}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-tiza-green focus:border-transparent transition-all"
                        placeholder={t("contact.form.namePlaceholder")}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-tiza-blue mb-2">
                        {t("contact.form.email")}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-tiza-green focus:border-transparent transition-all"
                        placeholder={t("contact.form.emailPlaceholder")}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-tiza-blue mb-2">
                      {t("contact.form.company")}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-tiza-green focus:border-transparent transition-all"
                      placeholder={t("contact.form.companyPlaceholder")}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-tiza-blue mb-2">
                      {t("contact.form.message")}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-tiza-green focus:border-transparent transition-all resize-none"
                      placeholder={t("contact.form.messagePlaceholder")}
                    ></textarea>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="privacy"
                      name="privacy"
                      className="mt-1 w-4 h-4 text-tiza-green border-gray-300 rounded focus:ring-tiza-green"
                    />
                    <label htmlFor="privacy" className="text-sm text-gray-600">
                      {t("contact.form.privacy.text")}{" "}
                      <a href="/politica-privacidad" className="text-tiza-green hover:underline">
                        {t("contact.form.privacy.link")}
                      </a>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-tiza-green text-tiza-blue font-bold py-4 rounded-full hover:bg-opacity-90 transition-all hover:shadow-lg"
                  >
                    {t("contact.form.submit")}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "home"])),
    },
  };
}