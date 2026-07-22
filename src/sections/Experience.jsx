import { journey } from "../data/portfolio";

const experiences = journey.map((item, index) => ({
  period: item.year,
  role: item.title,
  company: index === journey.length - 1 ? "Computers and Data Science" : "Portfolio Growth",
  description: item.text,
  technologies:
    index === 0
      ? ["HTML", "CSS", "JavaScript", "React"]
      : index === 1
        ? ["Node.js", "Express", "MongoDB", "Socket.IO","REST APIs", "jwt"]
        : index === 2
          ? ["Next.js", "NestJS", "TypeScript", "Socket.IO"," MongoDB"]
          : ["Next.js", "TypeScript", "AI", "WebSockets"],
  current: index === journey.length - 1,
}));

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Experience that
            <span className="font-serif italic font-normal text-white"> speaks volumes.</span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A timeline of my growth across frontend foundations, AI and data projects, full-stack
            systems, and AI-enabled applications.
          </p>
        </div>

        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.period}-${experience.role}`}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 150}ms` }}
              >
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {experience.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                <div
                  className={`pl-8 md:pl-0 ${
                    index % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500">
                    <span className="text-sm text-primary font-medium">{experience.period}</span>
                    <h3 className="text-xl font-semibold mt-2">{experience.role}</h3>
                    <p className="text-muted-foreground">{experience.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">{experience.description}</p>
                    <div className={`flex flex-wrap gap-2 mt-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
