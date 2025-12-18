import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PoliticaPrivacidad() {
  const { t } = useTranslation("legal");

  return (
    <>
      <Head>
        <title>{t("privacyPolicy.title")} | Tiza Data Consulting</title>
        <meta name="description" content={t("privacyPolicy.metaDescription")} />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-tiza-green transition-colors">
                  {t("common.home")}
                </Link>
              </li>
              <li>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li className="text-tiza-blue font-medium">{t("privacyPolicy.title")}</li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-tiza-blue mb-4">
              {t("privacyPolicy.title")}
            </h1>
            <p className="text-gray-500">
              {t("privacyPolicy.lastUpdated")}: {t("privacyPolicy.updateDate")}
            </p>
          </header>

          {/* GDPR Banner */}
          <div className="bg-tiza-green/10 border-l-4 border-tiza-green rounded-r-xl p-6 mb-12">
            <div className="flex items-start gap-4">
              <svg className="w-8 h-8 text-tiza-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div>
                <h2 className="font-bold text-tiza-blue mb-2">{t("privacyPolicy.gdprBanner.title")}</h2>
                <p className="text-gray-600">{t("privacyPolicy.gdprBanner.content")}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <article className="prose prose-lg max-w-none">
            {/* Data Controller */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.dataController.title")}
              </h2>
              <div className="bg-tiza-gray rounded-xl p-6 not-prose">
                <dl className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-sm text-gray-500 sm:w-40">{t("privacyPolicy.sections.dataController.company")}</dt>
                    <dd className="font-semibold text-tiza-blue">Tiza Data Consulting S.L.</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-sm text-gray-500 sm:w-40">{t("privacyPolicy.sections.dataController.cif")}</dt>
                    <dd className="font-semibold text-tiza-blue">B-12345678</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-sm text-gray-500 sm:w-40">{t("privacyPolicy.sections.dataController.address")}</dt>
                    <dd className="font-semibold text-tiza-blue">Calle Ejemplo 123, 28001 Madrid, España</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-sm text-gray-500 sm:w-40">{t("privacyPolicy.sections.dataController.dpo")}</dt>
                    <dd className="font-semibold text-tiza-blue">dpo@tizadataconsulting.com</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Data Collection */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.dataCollection.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("privacyPolicy.sections.dataCollection.intro")}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <h3 className="font-bold text-tiza-blue mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-tiza-green/20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </span>
                    {t("privacyPolicy.sections.dataCollection.identification.title")}
                  </h3>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• {t("privacyPolicy.sections.dataCollection.identification.name")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.identification.email")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.identification.phone")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.identification.company")}</li>
                  </ul>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-5">
                  <h3 className="font-bold text-tiza-blue mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 bg-tiza-green/20 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </span>
                    {t("privacyPolicy.sections.dataCollection.technical.title")}
                  </h3>
                  <ul className="text-gray-600 text-sm space-y-1">
                    <li>• {t("privacyPolicy.sections.dataCollection.technical.ip")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.technical.browser")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.technical.device")}</li>
                    <li>• {t("privacyPolicy.sections.dataCollection.technical.navigation")}</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Purpose */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.purpose.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("privacyPolicy.sections.purpose.intro")}
              </p>
              <ul className="list-none space-y-3 not-prose">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">{t("privacyPolicy.sections.purpose.list1")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">{t("privacyPolicy.sections.purpose.list2")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">{t("privacyPolicy.sections.purpose.list3")}</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-gray-600">{t("privacyPolicy.sections.purpose.list4")}</span>
                </li>
              </ul>
            </section>

            {/* Legal Basis */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.legalBasis.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("privacyPolicy.sections.legalBasis.intro")}
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li><strong>{t("privacyPolicy.sections.legalBasis.consent")}</strong></li>
                <li><strong>{t("privacyPolicy.sections.legalBasis.contract")}</strong></li>
                <li><strong>{t("privacyPolicy.sections.legalBasis.legitimateInterest")}</strong></li>
                <li><strong>{t("privacyPolicy.sections.legalBasis.legalObligation")}</strong></li>
              </ul>
            </section>

            {/* Data Retention */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.retention.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("privacyPolicy.sections.retention.content")}
              </p>
            </section>

            {/* User Rights */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.rights.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {t("privacyPolicy.sections.rights.intro")}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 not-prose">
                {[
                  { icon: "👁️", title: t("privacyPolicy.sections.rights.access") },
                  { icon: "✏️", title: t("privacyPolicy.sections.rights.rectification") },
                  { icon: "🗑️", title: t("privacyPolicy.sections.rights.erasure") },
                  { icon: "🚫", title: t("privacyPolicy.sections.rights.restriction") },
                  { icon: "📦", title: t("privacyPolicy.sections.rights.portability") },
                  { icon: "✋", title: t("privacyPolicy.sections.rights.objection") },
                ].map((right, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-tiza-green transition-colors">
                    <span className="text-2xl mb-2 block">{right.icon}</span>
                    <span className="text-sm font-medium text-tiza-blue">{right.title}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 mt-6">
                {t("privacyPolicy.sections.rights.exercise")}
              </p>
            </section>

            {/* Third Parties */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.thirdParties.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("privacyPolicy.sections.thirdParties.content")}
              </p>
            </section>

            {/* Security */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("privacyPolicy.sections.security.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("privacyPolicy.sections.security.content")}
              </p>
            </section>

            {/* Contact DPO */}
            <section className="bg-gradient-to-r from-tiza-blue to-tiza-blue/90 rounded-xl p-8 text-white not-prose">
              <h2 className="text-2xl font-bold mb-4">{t("privacyPolicy.sections.contact.title")}</h2>
              <p className="text-gray-200 mb-6">
                {t("privacyPolicy.sections.contact.content")}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:dpo@tizadataconsulting.com"
                  className="inline-flex items-center justify-center gap-2 bg-tiza-green text-tiza-blue font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {t("privacyPolicy.sections.contact.dpoEmail")}
                </a>
                <a
                  href="https://www.aepd.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  {t("privacyPolicy.sections.contact.aepd")}
                </a>
              </div>
            </section>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "legal"])),
    },
  };
}
