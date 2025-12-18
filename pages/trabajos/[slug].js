import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

// Job data - in a real app this would come from a CMS or API
const getJobsData = (t) => ({
  "ingeniero-datos": {
    title: t("positions.dataEngineer.title"),
    location: t("positions.dataEngineer.location"),
    type: t("types.fullTime"),
    department: t("departments.engineering"),
    description: t("positions.dataEngineer.description"),
    responsibilities: [
      t("positions.dataEngineer.responsibilities.0"),
      t("positions.dataEngineer.responsibilities.1"),
      t("positions.dataEngineer.responsibilities.2"),
      t("positions.dataEngineer.responsibilities.3"),
    ],
    requirements: [
      t("positions.dataEngineer.requirements.0"),
      t("positions.dataEngineer.requirements.1"),
      t("positions.dataEngineer.requirements.2"),
      t("positions.dataEngineer.requirements.3"),
    ],
    benefits: [
      t("benefits.salary"),
      t("benefits.remote"),
      t("benefits.training"),
      t("benefits.flexibility"),
    ],
  },
  "desarrollador-fullstack": {
    title: t("positions.fullstack.title"),
    location: t("positions.fullstack.location"),
    type: t("types.fullTime"),
    department: t("departments.development"),
    description: t("positions.fullstack.description"),
    responsibilities: [
      t("positions.fullstack.responsibilities.0"),
      t("positions.fullstack.responsibilities.1"),
      t("positions.fullstack.responsibilities.2"),
      t("positions.fullstack.responsibilities.3"),
    ],
    requirements: [
      t("positions.fullstack.requirements.0"),
      t("positions.fullstack.requirements.1"),
      t("positions.fullstack.requirements.2"),
      t("positions.fullstack.requirements.3"),
    ],
    benefits: [
      t("benefits.salary"),
      t("benefits.remote"),
      t("benefits.training"),
      t("benefits.flexibility"),
    ],
  },
  "consultor-ia": {
    title: t("positions.aiConsultant.title"),
    location: t("positions.aiConsultant.location"),
    type: t("types.fullTime"),
    department: t("departments.ai"),
    description: t("positions.aiConsultant.description"),
    responsibilities: [
      t("positions.aiConsultant.responsibilities.0"),
      t("positions.aiConsultant.responsibilities.1"),
      t("positions.aiConsultant.responsibilities.2"),
      t("positions.aiConsultant.responsibilities.3"),
    ],
    requirements: [
      t("positions.aiConsultant.requirements.0"),
      t("positions.aiConsultant.requirements.1"),
      t("positions.aiConsultant.requirements.2"),
      t("positions.aiConsultant.requirements.3"),
    ],
    benefits: [
      t("benefits.salary"),
      t("benefits.remote"),
      t("benefits.training"),
      t("benefits.flexibility"),
    ],
  },
});

export default function JobDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const { t } = useTranslation("jobs");

  const jobs = getJobsData(t);
  const job = jobs[slug];

  if (router.isFallback) {
    return <div>Loading...</div>;
  }

  if (!job) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex flex-col items-center justify-center pt-20">
          <h1 className="text-3xl font-bold text-tiza-blue mb-4">{t("notFound.title")}</h1>
          <p className="text-gray-600 mb-8">{t("notFound.message")}</p>
          <Link
            href="/trabajos"
            className="bg-tiza-green text-tiza-blue font-semibold px-6 py-3 rounded-full hover:bg-opacity-90 transition-all"
          >
            {t("notFound.cta")}
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{job.title} | {t("meta.title")} | Tiza Data Consulting</title>
        <meta name="description" content={`${job.title} - ${job.location}. ${job.description.substring(0, 150)}...`} />
      </Head>

      <Header />

      <main className="pt-24 pb-16 bg-tiza-gray min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-tiza-green transition-colors">
                  {t("breadcrumb.home")}
                </Link>
              </li>
              <li>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li>
                <Link href="/trabajos" className="hover:text-tiza-green transition-colors">
                  {t("breadcrumb.jobs")}
                </Link>
              </li>
              <li>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li className="text-tiza-blue font-medium">{job.title}</li>
            </ol>
          </nav>

          {/* Job Header */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-tiza-blue mb-4">{job.title}</h1>
                <div className="flex flex-wrap gap-4">
                  <span className="inline-flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {job.type}
                  </span>
                  <span className="inline-flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    {job.department}
                  </span>
                </div>
              </div>
              <a
                href={`mailto:jobs@tizadataconsulting.com?subject=${encodeURIComponent(t("apply.emailSubject") + ": " + job.title)}`}
                className="inline-flex items-center justify-center gap-2 bg-tiza-green text-tiza-blue font-bold px-8 py-4 rounded-full shadow-lg hover:bg-opacity-90 transition-all hover:shadow-xl flex-shrink-0"
              >
                {t("apply.button")}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Job Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <section className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-xl font-bold text-tiza-blue mb-4">{t("sections.description")}</h2>
                <p className="text-gray-600 leading-relaxed">{job.description}</p>
              </section>

              {/* Responsibilities */}
              <section className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-xl font-bold text-tiza-blue mb-4">{t("sections.responsibilities")}</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-tiza-green/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-tiza-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Requirements */}
              <section className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-xl font-bold text-tiza-blue mb-4">{t("sections.requirements")}</h2>
                <ul className="space-y-3">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-tiza-blue/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Benefits */}
              <section className="bg-gradient-to-br from-tiza-blue to-tiza-blue/90 rounded-xl shadow-lg p-8 text-white">
                <h2 className="text-xl font-bold mb-4">{t("sections.benefits")}</h2>
                <ul className="space-y-3">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-tiza-green rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-tiza-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Apply CTA */}
              <section className="bg-white rounded-xl shadow-lg p-8 text-center">
                <h3 className="text-lg font-bold text-tiza-blue mb-3">{t("apply.title")}</h3>
                <p className="text-gray-600 text-sm mb-6">{t("apply.subtitle")}</p>
                <a
                  href={`mailto:jobs@tizadataconsulting.com?subject=${encodeURIComponent(t("apply.emailSubject") + ": " + job.title)}`}
                  className="block w-full bg-tiza-green text-tiza-blue font-bold py-3 rounded-full hover:bg-opacity-90 transition-all"
                >
                  {t("apply.button")}
                </a>
              </section>

              {/* Share */}
              <section className="bg-white rounded-xl shadow-lg p-8">
                <h3 className="text-lg font-bold text-tiza-blue mb-4">{t("share.title")}</h3>
                <div className="flex gap-3">
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-tiza-gray rounded-lg flex items-center justify-center hover:bg-tiza-green transition-colors group"
                    aria-label="Share on LinkedIn"
                  >
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-tiza-blue" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}&text=${encodeURIComponent(job.title + ' - Tiza Data Consulting')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-tiza-gray rounded-lg flex items-center justify-center hover:bg-tiza-green transition-colors group"
                    aria-label="Share on Twitter"
                  >
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-tiza-blue" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                </div>
              </section>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-12 text-center">
            <Link
              href="/trabajos"
              className="inline-flex items-center gap-2 text-tiza-blue hover:text-tiza-green transition-colors font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t("backToJobs")}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  const slugs = ["ingeniero-datos", "desarrollador-fullstack", "consultor-ia"];
  const locales = ["es", "en"];

  const paths = slugs.flatMap((slug) =>
    locales.map((locale) => ({
      params: { slug },
      locale,
    }))
  );

  return {
    paths,
    fallback: true,
  };
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "jobs"])),
    },
  };
}