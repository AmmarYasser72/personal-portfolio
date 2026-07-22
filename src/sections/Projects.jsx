import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { allProjects, featuredProjects } from "../data/portfolio";

const projects = featuredProjects.slice(0, 4).map((project) => ({
  title: project.name,
  description: project.description,
  image: project.image,
  tags: project.stack,
  link: project.live || project.github,
  github: project.github,
}));

export const Projects = () => {
  const [isDirectoryOpen, setIsDirectoryOpen] = useState(false);
  const categories = [...new Set(allProjects.map((project) => project.category))];

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent full-stack, frontend, backend, and AI-enabled projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live project`}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </div>
                <p className="text-muted-foreground text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton
            type="button"
            onClick={() => setIsDirectoryOpen((isOpen) => !isOpen)}
            aria-expanded={isDirectoryOpen}
            aria-controls="all-projects-list"
            className="!h-[76px] !min-w-[282px] !px-10 !py-0 !bg-[#102527] !border-primary/45 !text-2xl !shadow-[0_22px_46px_rgba(0,0,0,0.38)] hover:!bg-[#123234] hover:!border-primary/70"
          >
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>

        {isDirectoryOpen && (
          <div
            id="all-projects-list"
            className="glass-strong mt-10 overflow-hidden rounded-3xl border-primary/30 animate-fade-in"
          >
            <div className="border-b border-border px-6 py-5 md:px-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Compact Directory
                </span>
                <h3 className="mt-2 text-2xl font-bold md:text-3xl">
                  All CV Projects
                </h3>
              </div>
            </div>

            <div className="px-4 py-5 md:px-6">
              {categories.map((category) => (
                <div key={category} className="mb-6 last:mb-0">
                  <h4 className="mb-3 px-2 text-sm font-semibold uppercase tracking-[0.16em] text-secondary-foreground">
                    {category}
                  </h4>

                  <div className="grid gap-2 md:grid-cols-2">
                    {allProjects
                      .filter((project) => project.category === category)
                      .map((project) => {
                        const isLinked = Boolean(project.repo);
                        const itemClass = `group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-4 py-3 transition-all ${
                          isLinked
                            ? "hover:border-primary/60 hover:bg-primary/10"
                            : "cursor-default opacity-65"
                        }`;
                        const itemContent = (
                          <>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold leading-snug text-foreground md:text-base">
                                {project.name}
                              </span>
                              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground md:text-sm">
                                {project.stack}
                              </span>
                              <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.14em] text-primary/80">
                                {isLinked ? "Open repository" : "Repo link pending"}
                              </span>
                            </span>

                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background/80 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                              {isLinked ? <ArrowUpRight className="h-5 w-5" /> : <FaGithub className="h-4 w-4" />}
                            </span>
                          </>
                        );

                        return isLinked ? (
                          <a
                            key={project.name}
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            className={itemClass}
                          >
                            {itemContent}
                          </a>
                        ) : (
                          <div key={project.name} className={itemClass}>
                            {itemContent}
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
