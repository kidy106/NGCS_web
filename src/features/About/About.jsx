const About = () => {
  const stats = [
    { value: '150+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '12+', label: 'Years Experience' },
  ];

  return (
    <section id="about" className="section-padding bg-navy-900 text-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-electric-light font-semibold mb-4 tracking-wide uppercase text-sm">
              About NGCS
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              We transform ideas into
              <span className="text-electric-light"> digital reality</span>
            </h2>
            <p className="text-navy-400 text-lg mb-6">
              NGCS is a full-service web development company dedicated to building exceptional digital experiences. Our team of experts combines creativity with technical prowess to deliver solutions that drive measurable results.
            </p>
            <p className="text-navy-400 text-lg">
              From startups to enterprises, we partner with ambitious brands to create scalable, performant web applications that stand the test of time.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-navy-800 border border-navy-700">
                <p className="text-4xl md:text-5xl font-bold text-electric-light mb-1">{stat.value}</p>
                <p className="text-navy-400 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
