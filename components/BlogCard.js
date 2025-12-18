import Link from "next/link";

export default function BlogCard({ title, excerpt, slug, date, readTime }) {
  return (
    <Link href={`/blog/${slug}`}>
      <article className="bg-white rounded-xl shadow-lg overflow-hidden card-hover cursor-pointer h-full flex flex-col group">
        {/* Image placeholder */}
        <div className="h-48 bg-gradient-to-br from-tiza-blue to-tiza-green/50 flex items-center justify-center">
          <svg className="w-16 h-16 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          {date && (
            <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
              <span>{date}</span>
              {readTime && (
                <>
                  <span>•</span>
                  <span>{readTime}</span>
                </>
              )}
            </div>
          )}
          <h4 className="font-bold text-tiza-blue mb-3 text-lg group-hover:text-tiza-green transition-colors">{title}</h4>
          <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">{excerpt}</p>
          <span className="text-tiza-green font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
            Leer más 
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}