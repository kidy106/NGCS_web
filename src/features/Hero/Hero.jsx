const Hero = () => {
  const dots = Array.from({ length: 40 }, (_, i) => i);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-b from-white to-navy-50 overflow-hidden">
      {/* Floating dots background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {dots.map((i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-electric-blue/30 animate-float"
            style={{
              left: `${(i * 7 + 13) % 100}%`,
              top: `${(i * 11 + 17) % 100}%`,
              animationDelay: `${(i % 5) * 0.5}s`,
              animationDuration: `${4 + (i % 3)}s`,
            }}
          />
        ))}
      </div>

      <div className="container-custom section-padding w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-electric-blue font-semibold mb-4 tracking-wide uppercase text-sm">
              Web Development Excellence
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-navy-900 leading-tight mb-6">
              Build the digital future
              <span className="block text-electric-blue">your business deserves</span>
            </h1>
            <p className="text-lg sm:text-xl text-navy-600 max-w-2xl">
              We craft high-performance, scalable web solutions that elevate your brand and accelerate growth. From cutting-edge design to robust development—we deliver results.
            </p>
          </div>

          {/* NGCS Cloud Services image */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="/ngcs-hero.png"
              alt="NGCS Cloud Services - ERP, CRM, Accounting, HR, EduTech, HealthTech"
              className="w-full max-w-lg lg:max-w-xl xl:max-w-2xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
