
import { CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "50+", label: "Team Members" },
];

const values = [
  {
    title: "Innovation",
    description: "We constantly seek new ideas and solutions to stay ahead.",
    icon: "💡",
  },
  {
    title: "Excellence",
    description: "We strive for the highest quality in everything we do.",
    icon: "✨",
  },
  {
    title: "Integrity",
    description: "We act with honesty, transparency and ethical responsibility.",
    icon: "🤝",
  },
  {
    title: "Client-Focus",
    description: "We put our clients at the center of everything we do.",
    icon: "👥",
  },
];

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About KaafiTech</h1>
            <p className="text-xl text-foreground/70 mb-8">
              We're a team of innovators dedicated to providing cutting-edge technology solutions
              that help businesses thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Our team at work"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="mb-4 text-foreground/80">
                Founded in 2013, KaafiTech began as a small web development agency with a vision
                to help businesses leverage technology for growth. Over the years, we've evolved
                into a comprehensive technology solutions provider, serving clients across industries
                and around the globe.
              </p>
              <p className="mb-4 text-foreground/80">
                Our journey has been one of continuous learning, innovation, and growth. We've
                assembled a team of talented professionals who share our passion for technology
                and commitment to excellence.
              </p>
              <p className="text-foreground/80">
                Today, we're proud to be recognized as a leading technology partner for businesses
                of all sizes, helping them navigate the complexities of the digital landscape and
                achieve their goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary/10 py-16">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Our core values guide everything we do, from how we work with clients to how we
              develop our team and solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{value.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-secondary/30 section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-background p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <CheckCircle className="text-primary mr-3" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-foreground/80">
                To empower businesses with innovative technology solutions that drive growth,
                efficiency, and competitive advantage in the digital economy.
              </p>
            </div>

            <div className="bg-background p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <CheckCircle className="text-primary mr-3" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-foreground/80">
                To be the trusted technology partner for businesses worldwide, known for our
                innovation, excellence, and commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
