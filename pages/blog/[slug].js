import Head from "next/head";
import { useRouter } from "next/router";

// Aquí defines tus posts
const posts = [
  {
    slug: "ia-empresa-moderna",
    title: "¿Por qué la IA es clave en la empresa moderna?",
    excerpt: "Descubre cómo la inteligencia artificial está transformando los modelos de negocio y creando ventajas competitivas.",
    content: (
      <>
        <p>
          La inteligencia artificial (IA) está revolucionando la forma en que las empresas operan, permitiendo automatizar procesos, analizar grandes volúmenes de datos y tomar decisiones más inteligentes y rápidas.
        </p>
        <h2 className="text-xl font-bold mt-6 mb-2">Ventajas de la IA en la empresa</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Automatización de tareas repetitivas</li>
          <li>Predicción de tendencias y comportamientos</li>
          <li>Personalización de la experiencia del cliente</li>
          <li>Optimización de recursos y costes</li>
        </ul>
        <p>
          Adoptar IA no es solo una cuestión de tecnología, sino de cultura y estrategia. Las empresas que apuestan por la IA hoy, liderarán su sector mañana.
        </p>
      </>
    ),
  },
  {
    slug: "tendencias-cloud-2025",
    title: "Tendencias en cloud para 2025",
    excerpt: "Las tecnologías cloud que marcarán el próximo año y cómo preparar tu empresa para el futuro.",
    content: (
      <>
        <p>
          El cloud computing sigue evolucionando y en 2025 veremos una mayor adopción de arquitecturas híbridas, edge computing y servicios gestionados de IA.
        </p>
        <h2 className="text-xl font-bold mt-6 mb-2">Principales tendencias</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Multi-cloud y cloud híbrido</li>
          <li>Edge computing para baja latencia</li>
          <li>Automatización y seguridad avanzada</li>
          <li>Servicios cloud nativos de IA y datos</li>
        </ul>
        <p>
          Preparar tu empresa para estas tendencias te permitirá ser más ágil, seguro y competitivo en el mercado digital.
        </p>
      </>
    ),
  },
  {
    slug: "sacar-partido-datos",
    title: "Cómo sacar partido a tus datos",
    excerpt: "Estrategias prácticas para convertir la información de tu empresa en insights accionables.",
    content: (
      <>
        <p>
          Los datos son el nuevo petróleo, pero solo si sabes cómo extraer valor de ellos. La clave está en una buena estrategia de datos y en las herramientas adecuadas.
        </p>
        <h2 className="text-xl font-bold mt-6 mb-2">Pasos para aprovechar tus datos</h2>
        <ul className="list-disc ml-6 mb-4">
          <li>Integrar y centralizar la información</li>
          <li>Garantizar la calidad y seguridad de los datos</li>
          <li>Aplicar analítica avanzada e IA</li>
          <li>Visualizar y compartir insights con el negocio</li>
        </ul>
        <p>
          En Tiza Data Consulting te ayudamos a convertir tus datos en decisiones inteligentes y resultados tangibles.
        </p>
      </>
    ),
  },
];

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-tiza-blue mb-4">Artículo no encontrado</h1>
        <a href="/" className="text-tiza-green underline">Volver al inicio</a>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{post.title} | Blog | Tiza Data Consulting</title>
        <meta name="description" content={post.excerpt} />
      </Head>
      <main className="max-w-3xl mx-auto py-16 px-4">
        <a href="/" className="text-tiza-green underline mb-8 inline-block">← Volver al inicio</a>
        <h1 className="text-4xl font-bold text-tiza-blue mb-4">{post.title}</h1>
        <p className="text-gray-600 mb-8">{post.excerpt}</p>
        <article className="prose prose-lg">{post.content}</article>
      </main>
    </>
  );
}