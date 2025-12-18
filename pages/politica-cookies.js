import Head from "next/head";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PoliticaCookies() {
  const { t } = useTranslation("cookies");

  return (
    <>
      <Head>
        <title>{t("title")} | Tiza Data Consulting</title>
        <meta name="description" content={t("metaDescription")} />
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
                  {t("home")}
                </Link>
              </li>
              <li>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li className="text-tiza-blue font-medium">{t("title")}</li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-tiza-blue mb-4">
              {t("title")}
            </h1>
            <p className="text-gray-500">
              {t("lastUpdated")}: {t("updateDate")}
            </p>
          </header>

          {/* Content */}
          <article className="prose prose-lg max-w-none">
            {/* What are cookies */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("sections.whatAreCookies.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t("sections.whatAreCookies.content")}
              </p>
            </section>

            {/* Types of cookies */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("sections.typesOfCookies.title")}
              </h2>
              <div className="space-y-6 not-prose">
                {/* Technical cookies */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 bg-tiza-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-tiza-blue mb-2">{t("sections.typesOfCookies.technical.title")}</h3>
                      <p className="text-gray-600 text-sm">{t("sections.typesOfCookies.technical.description")}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        {t("sections.typesOfCookies.necessary")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Analytics cookies */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 bg-tiza-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-tiza-blue mb-2">{t("sections.typesOfCookies.analytics.title")}</h3>
                      <p className="text-gray-600 text-sm">{t("sections.typesOfCookies.analytics.description")}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                        {t("sections.typesOfCookies.optional")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Marketing cookies */}
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <span className="w-10 h-10 bg-tiza-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-bold text-tiza-blue mb-2">{t("sections.typesOfCookies.marketing.title")}</h3>
                      <p className="text-gray-600 text-sm">{t("sections.typesOfCookies.marketing.description")}</p>
                      <span className="inline-block mt-2 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                        {t("sections.typesOfCookies.optional")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Cookies we use */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("sections.cookiesWeUse.title")}
              </h2>
              <div className="overflow-x-auto not-prose">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-tiza-gray">
                      <th className="px-4 py-3 text-left font-semibold text-tiza-blue">{t("sections.cookiesWeUse.table.name")}</th>
                      <th className="px-4 py-3 text-left font-semibold text-tiza-blue">{t("sections.cookiesWeUse.table.provider")}</th>
                      <th className="px-4 py-3 text-left font-semibold text-tiza-blue">{t("sections.cookiesWeUse.table.purpose")}</th>
                      <th className="px-4 py-3 text-left font-semibold text-tiza-blue">{t("sections.cookiesWeUse.table.duration")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">_locale</td>
                      <td className="px-4 py-3">Tiza Data</td>
                      <td className="px-4 py-3 text-gray-600">{t("sections.cookiesWeUse.cookies.locale")}</td>
                      <td className="px-4 py-3">1 {t("sections.cookiesWeUse.year")}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">_ga</td>
                      <td className="px-4 py-3">Google</td>
                      <td className="px-4 py-3 text-gray-600">{t("sections.cookiesWeUse.cookies.ga")}</td>
                      <td className="px-4 py-3">2 {t("sections.cookiesWeUse.years")}</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono text-xs">_gid</td>
                      <td className="px-4 py-3">Google</td>
                      <td className="px-4 py-3 text-gray-600">{t("sections.cookiesWeUse.cookies.gid")}</td>
                      <td className="px-4 py-3">24 {t("sections.cookiesWeUse.hours")}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* How to manage cookies */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-tiza-blue mb-4">
                {t("sections.manageCookies.title")}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {t("sections.manageCookies.content")}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 not-prose">
                {[
                  { name: "Chrome", url: "https://support.google.com/chrome/answer/95647" },
                  { name: "Firefox", url: "https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer" },
                  { name: "Safari", url: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" },
                  { name: "Edge", url: "https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge" },
                ].map((browser) => (
                  <a
                    key={browser.name}
                    href={browser.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-tiza-green transition-colors"
                  >
                    <span className="font-medium text-tiza-blue">{browser.name}</span>
                  </a>
                ))}
              </div>
            </section>

            {/* Contact */}
            <section className="bg-gradient-to-r from-tiza-blue to-tiza-blue/90 rounded-xl p-8 text-white not-prose">
              <h2 className="text-2xl font-bold mb-4">{t("sections.contact.title")}</h2>
              <p className="text-gray-200 mb-6">
                {t("sections.contact.content")}
              </p>
              <a
                href="mailto:info@tizadataconsulting.com"
                className="inline-flex items-center gap-2 bg-tiza-green text-tiza-blue font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@tizadataconsulting.com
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
      ...(await serverSideTranslations(locale, ["common", "cookies"])),
    },
  };
}
