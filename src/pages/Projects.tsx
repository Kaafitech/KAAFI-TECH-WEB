
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description:
      "A full-featured e-commerce platform with advanced product filtering, secure payments, and customer management.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "Healthcare Mobile App",
    category: "Mobile Development",
    description:
      "A mobile application for healthcare providers to manage patient appointments and medical records securely.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    technologies: ["React Native", "Firebase", "Redux", "Express"],
  },
  {
    title: "Real Estate Platform",
    category: "Web Development",
    description:
      "A comprehensive real estate platform with property listings, agent profiles, and virtual tours.",
    image: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?auto=format&fit=crop&w=800&q=80",
    technologies: ["Vue.js", "Django", "PostgreSQL", "AWS"],
  },
  {
    title: "Financial Analytics Dashboard",
    category: "UI/UX Design",
    description:
      "An intuitive financial analytics dashboard with interactive charts and real-time data visualization.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    technologies: ["Figma", "D3.js", "React", "TypeScript"],
  },
  {
    title: "Fitness Tracking App",
    category: "Mobile Development",
    description:
      "A fitness tracking application with workout plans, progress monitoring, and social features.",
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=800&q=80",
    technologies: ["Flutter", "Firebase", "Dart", "Google Fit API"],
  },
  {
    title: "Corporate Website Redesign",
    category: "UI/UX Design",
    description:
      "A complete redesign of a corporate website focusing on user experience, accessibility, and conversion optimization.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80",
    technologies: ["Adobe XD", "HTML5", "CSS3", "JavaScript"],
  },
];

const categories = [
  "All",
  "Web Development",
  "Mobile Development",
  "UI/UX Design",
  "Cloud Services",
];

export default function Projects() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl text-foreground/70">
              Explore our portfolio of successful projects across various industries.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm text-xs font-medium py-1 px-2 rounded-full">
                    {project.category}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-foreground/70 mb-4">{project.description}</p>
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">Technologies Used:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-secondary text-secondary-foreground text-xs py-1 px-2 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to={`#project-${index}`}>
                      View Project <ExternalLink className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/10 section-padding">
        <div className="page-container px-4 sm:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto mb-8">
            We'd love to hear about your project and how we can help bring your ideas to life.
          </p>
          <Button size="lg" asChild>
            <Link to="/contact">Discuss Your Project</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
