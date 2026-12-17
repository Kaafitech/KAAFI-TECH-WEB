
import { ArrowRight, Check } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Web Development",
    description:
      "Custom websites, e-commerce solutions, and web applications tailored to your business needs.",
    features: [
      "Responsive design",
      "SEO optimization",
      "Content management systems",
      "E-commerce functionality",
      "Website maintenance",
    ],
    icon: "💻",
  },
  {
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android devices.",
    features: [
      "iOS & Android native apps",
      "Cross-platform development",
      "UI/UX design",
      "App store submission",
      "Ongoing support & updates",
    ],
    icon: "📱",
  },
  {
    title: "UI/UX Design",
    description:
      "User-friendly interfaces and exceptional user experiences that engage and convert.",
    features: [
      "User research",
      "Wireframing",
      "Prototyping",
      "Visual design",
      "Usability testing",
    ],
    icon: "🎨",
  },
  {
    title: "Cloud Services",
    description:
      "Cloud infrastructure, migration, and management solutions for improved scalability and security.",
    features: [
      "Cloud migration",
      "Infrastructure management",
      "Data backup & recovery",
      "Security solutions",
      "Monitoring & optimization",
    ],
    icon: "☁️",
  },
  {
    title: "IT Consulting",
    description:
      "Strategic technology consulting to help your business leverage the right tech solutions.",
    features: [
      "Technology assessment",
      "Digital strategy",
      "Process optimization",
      "IT infrastructure planning",
      "Technology roadmap",
    ],
    icon: "💼",
  },
  {
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies to increase your online presence and drive growth.",
    features: [
      "SEO & content marketing",
      "Social media marketing",
      "Email campaigns",
      "PPC advertising",
      "Analytics & reporting",
    ],
    icon: "📊",
  },
];

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-foreground/70">
              Comprehensive technology solutions to drive your business forward.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-foreground/70 mb-6">{service.description}</p>
                  <h4 className="font-medium mb-3">Key Features</h4>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 shrink-0" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/contact">
                      Get Started <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-secondary/30 section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Process</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              We follow a collaborative and transparent approach to ensure we deliver solutions
              that meet your needs and exceed your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "Discover",
                description:
                  "We start by understanding your business, goals, and requirements through in-depth consultations.",
              },
              {
                step: 2,
                title: "Design & Develop",
                description:
                  "Our experts create tailored solutions using the latest technologies and best practices.",
              },
              {
                step: 3,
                title: "Deploy & Support",
                description:
                  "We deploy your solution and provide ongoing support to ensure long-term success.",
              },
            ].map((process, index) => (
              <div
                key={index}
                className="bg-background rounded-lg p-6 shadow-md relative"
              >
                <div className="absolute top-6 right-6 bg-primary/10 text-primary font-bold w-10 h-10 rounded-full flex items-center justify-center">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{process.title}</h3>
                <p className="text-foreground/70">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="bg-primary/10 rounded-lg p-8 md:p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Contact us today to discuss how our services can help your business grow and thrive in
              the digital landscape.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
