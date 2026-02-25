const TrustLogos = () => {
  const logos = [
    'TechCorp', 'InnovateLabs', 'DataFlow', 'CloudSync', 'ScaleUp', 'FutureStack',
    'TechCorp', 'InnovateLabs', 'DataFlow', 'CloudSync', 'ScaleUp', 'FutureStack',
  ];

  return (
    <section className="py-12 md:py-16 bg-navy-50 border-y border-navy-100">
      <div className="overflow-hidden">
        <p className="text-center text-navy-600 font-medium text-sm uppercase tracking-wider mb-8">
          Trusted by Industry Leaders
        </p>
        <div className="flex animate-marquee gap-16 whitespace-nowrap">
          {logos.map((name, index) => (
            <div
              key={`${name}-${index}`}
              className="flex-shrink-0 px-8 py-4 bg-white rounded-xl shadow-sm border border-navy-100 flex items-center justify-center min-w-[140px]"
            >
              <span className="text-navy-600 font-bold text-lg">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustLogos;
