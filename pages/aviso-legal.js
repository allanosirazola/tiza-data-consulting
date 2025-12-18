import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AvisoLegal() {
  const { t } = useTranslation("legal");

  return (
    <>
      <Head>
        <title>{t("legalNotice.title")} | Tiza Data Consulting</title>
        <meta name="description" content={t("legalNotice.metaDescription")} />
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
              <li className="text-tiza-blue font-medium">{t("legalNotice.title")}</li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-tiza-blue mb-4">
              {t("legalNotice.title")}
            </h1>
            <p className="text-gray-500">
              {t("legalNotice.lastUpdated")}: {t("legalNotice.updateDate")}
            </p>
          </header>

          {/* Content */}
          <article className="prose prose-lg max-w-none">
            {/* Company Information */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.companyInfo.title")}
              </h2>
              <div className="bg-tiza-gray rounded-xl p-6 not-prose">
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.companyName")}</dt>
                    <dd className="font-semibold text-tiza-blue">Tiza Data Consulting S.L.</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.cif")}</dt>
                    <dd className="font-semibold text-tiza-blue">B-12345678</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.address")}</dt>
                    <dd className="font-semibold text-tiza-blue">Calle Ejemplo 123, 28001 Madrid, España</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.email")}</dt>
                    <dd className="font-semibold text-tiza-blue">info@tizadataconsulting.com</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.phone")}</dt>
                    <dd className="font-semibold text-tiza-blue">+34 912 345 678</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-gray-500 mb-1">{t("legalNotice.sections.companyInfo.registry")}</dt>
                    <dd className="font-semibold text-tiza-blue">Registro Mercantil de Madrid, Tomo XXXXX, Folio XX, Hoja M-XXXXXX</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Terms of Use */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.termsOfUse.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("legalNotice.sections.termsOfUse.content1")}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t("legalNotice.sections.termsOfUse.content2")}
              </p>
            </section>

            {/* Intellectual Property */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.intellectualProperty.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("legalNotice.sections.intellectualProperty.content1")}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t("legalNotice.sections.intellectualProperty.content2")}
              </p>
            </section>

            {/* Liability */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.liability.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("legalNotice.sections.liability.content1")}
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>{t("legalNotice.sections.liability.list1")}</li>
                <li>{t("legalNotice.sections.liability.list2")}</li>
                <li>{t("legalNotice.sections.liability.list3")}</li>
                <li>{t("legalNotice.sections.liability.list4")}</li>
              </ul>
            </section>

            {/* Links */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.links.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("legalNotice.sections.links.content")}
              </p>
            </section>

            {/* Applicable Law */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("legalNotice.sections.applicableLaw.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("legalNotice.sections.applicableLaw.content")}
              </p>
            </section>

            {/* Contact */}
            <section className="bg-gradient-to-r from-tiza-blue to-tiza-blue/90 rounded-xl p-8 text-white not-prose">
              <h2 className="text-2xl font-bold mb-4">{t("legalNotice.sections.contact.title")}</h2>
              <p className="text-gray-200 mb-6">
                {t("legalNotice.sections.contact.content")}
              </p>
              <a
                href="mailto:legal@tizadataconsulting.com"
                className="inline-flex items-center gap-2 bg-tiza-green text-tiza-blue font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                legal@tizadataconsulting.com
              </a>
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
