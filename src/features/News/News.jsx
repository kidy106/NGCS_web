const News = () => {
  const articles = [
    {
      id: 1,
      title: 'The Future of Web Development in 2025',
      excerpt: 'Explore emerging trends and technologies shaping the digital landscape.',
      date: 'Feb 15, 2025',
      category: 'Insights',
    },
    {
      id: 2,
      title: 'Why Performance Matters for Your Brand',
      excerpt: 'How page speed impacts user experience and conversion rates.',
      date: 'Feb 10, 2025',
      category: 'Strategy',
    },
    {
      id: 3,
      title: 'Building Scalable Systems from Day One',
      excerpt: 'Best practices for architecture that grows with your business.',
      date: 'Feb 5, 2025',
      category: 'Engineering',
    },
  ];

  return (
    <section id="news" className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Latest News & Insights
            </h2>
            <p className="text-lg text-navy-600 max-w-2xl">
              Stay updated with industry trends, best practices, and our latest thinking.
            </p>
          </div>
          <a
            href="#"
            className="text-electric-blue font-semibold hover:text-electric-dark flex items-center gap-2 transition-colors self-start"
          >
            View all articles
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl border border-navy-100 overflow-hidden hover:shadow-lg hover:border-electric-blue/20 transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-electric-blue/20 to-navy-100 flex items-center justify-center">
                <span className="text-6xl font-bold text-navy-200/50">{article.id}</span>
              </div>
              <div className="p-6">
                <p className="text-sm text-electric-blue font-semibold mb-2">{article.category}</p>
                <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-electric-blue transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-navy-600 mb-4 line-clamp-2">{article.excerpt}</p>
                <p className="text-sm text-navy-500">{article.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
