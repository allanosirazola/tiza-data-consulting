import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Trabajos() {
  const { t } = useTranslation("jobs");

  const jobs = [
    {
      slug: "ingeniero-datos",
      title: t("positions.dataEngineer.title"),
      location: t("positions.dataEngineer.location"),
      type: t("types.fullTime"),
      excerpt: t("positions.dataEngineer.excerpt"),
    },
    {
      slug: "desarrollador-fullstack",
      title: t("positions.fullstack.title"),
      location: t("positions.fullstack.location"),
      type: t("types.fullTime"),
      excerpt: t("positions.fullstack.excerpt"),
    },
    {
      slug: "consultor-ia",
      title: t("positions.aiConsultant.title"),
      location: t("positions.aiConsultant.location"),
      type: t("types.fullTime"),
      excerpt: t("positions.aiConsultant.excerpt"),
    },
  ];

  return (
    <>
      <Head>
        <title>{t("meta.title")} | Tiza Data Consulting</title>
        <meta name="description" content={t("meta.description")} />
      </Head>

      <Header />

      <main className="pt-24 pb-16 min-h-screen bg-tiza-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-tiza-blue mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </header>

          {/* Why Join Us */}
          <div className="bg-gradient-to-r from-tiza-blue to-tiza-blue/90 rounded-2xl p-8 mb-12 text-white">
            <h2 className="text-2xl font-bold mb-6">{t("whyJoin.title")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["flexibility", "growth", "projects"].map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <span className="w-8 h-8 bg-tiza-green rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <strong className="block">{t(`whyJoin.benefits.${benefit}.title`)}</strong>
                    <p className="text-sm text-gray-300">{t(`whyJoin.benefits.${benefit}.desc`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-tiza-blue">{t("openPositions")}</h2>
            {jobs.map((job) => (
              <Link key={job.slug} href={`/trabajos/${job.slug}`}>
                <article className="bg-white rounded-xl shadow-lg p-6 card-hover cursor-pointer flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-grow">
                    <h3 className="font-bold text-xl text-tiza-blue mb-2">{job.title}</h3>
                    <p className="text-gray-600 mb-3">{job.excerpt}</p>
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center gap-2 bg-tiza-green text-tiza-blue font-semibold px-6 py-3 rounded-full">
                      {t("viewOffer")}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Spontaneous Application */}
          <div className="mt-12 bg-white rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-xl font-bold text-tiza-blue mb-3">{t("spontaneous.title")}</h3>
            <p className="text-gray-600 mb-6">{t("spontaneous.subtitle")}</p>
            <a
              href="mailto:jobs@tizadataconsulting.com?subject=Candidatura espontánea"
              className="inline-flex items-center gap-2 bg-tiza-blue text-white font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {t("spontaneous.cta")}
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "jobs"])),
    },
  };
}