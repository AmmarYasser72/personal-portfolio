import { Code2, Lightbulb, Rocket, Users } from "lucide-react";
import { buildAreas, personal } from "../data/portfolio";

const highlightIcons = [Code2, Rocket, Users, Lightbulb];

const highlights = buildAreas.slice(0, 4).map((area, index) => ({
  icon: highlightIcons[index],
  title: area.title,
  description: area.text,
}));

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white"> one component at a time.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>{personal.about}</p>
              <p>
                I focus on responsive interfaces, RESTful services, authentication flows,
                dashboards, real-time updates, and database-backed product features that are
                clear for users and maintainable for developers.
              </p>
              <p>
                My work combines practical full-stack delivery with data science
                foundations from my Computer and Data Science background.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to ship useful systems that feel polished, perform well, and solve
                real workflow problems."
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
