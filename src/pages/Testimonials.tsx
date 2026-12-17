
import { User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Thompson",
    company: "Thompson Retail Group",
    position: "CEO",
    testimonial:
      "KaafiTech transformed our online presence with a stunning e-commerce platform. Sales have increased by 45% since launch, and customer feedback has been overwhelmingly positive.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    company: "HealthPlus",
    position: "CTO",
    testimonial:
      "The mobile app KaafiTech developed for our healthcare service has streamlined our operations and improved patient satisfaction. Their team was professional and delivered on time.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "Jennifer Lee",
    company: "Innovative Finance",
    position: "Marketing Director",
    testimonial:
      "We hired KaafiTech for a complete website redesign and couldn't be happier with the results. The new site is beautiful, fast, and has significantly increased our lead generation.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "Robert Chen",
    company: "TechStart",
    position: "Founder",
    testimonial:
      "As a startup, we needed a reliable tech partner. KaafiTech delivered a robust platform that scaled with our rapid growth. Their ongoing support has been invaluable.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "Amanda Johnson",
    company: "FitLife",
    position: "Product Manager",
    testimonial:
      "The fitness app KaafiTech developed for us has received outstanding reviews from our users. Their attention to detail and focus on user experience is exceptional.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 4,
  },
  {
    name: "David Patel",
    company: "Global Realty",
    position: "Operations Director",
    testimonial:
      "KaafiTech's real estate platform has revolutionized how we manage properties. The custom features they built save us countless hours and have improved our bottom line.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "Laura Martinez",
    company: "Creative Solutions",
    position: "CEO",
    testimonial:
      "Working with KaafiTech was a pleasure from start to finish. They understood our vision and delivered a product that exceeded our expectations. Highly recommended!",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 5,
  },
  {
    name: "James Wilson",
    company: "EduTech",
    position: "Technical Lead",
    testimonial:
      "KaafiTech helped us develop an educational platform that has transformed how we deliver content to students. Their technical expertise and commitment to quality are exceptional.",
    image: "https://images.unsplash.com/photo-1549351236-caca0f174515?auto=format&fit=crop&w=200&h=200&q=80",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Client Testimonials</h1>
            <p className="text-xl text-foreground/70">
              Don't just take our word for it. See what our clients have to say about working with us.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                <CardContent className="p-6 pt-8">
                  {/* Quote mark in background */}
                  <div className="absolute top-4 right-4 text-6xl opacity-10 font-serif">
                    &ldquo;
                  </div>
                  
                  <div className="mb-6">
                    {/* Star Rating */}
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonial.rating ? "text-yellow-500" : "text-gray-300"
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 15.585l-5.204 2.737a.5.5 0 01-.725-.527l.993-5.784L.868 7.06a.5.5 0 01.277-.853l5.804-.843L9.274.415a.5.5 0 01.896 0l2.325 4.714 5.804.843a.5.5 0 01.277.853l-4.196 4.088.993 5.784a.5.5 0 01-.725.527L10 15.585z"
                            clipRule="evenodd"
                          ></path>
                        </svg>
                      ))}
                    </div>
                    
                    <p className="text-foreground/80 mb-6">"{testimonial.testimonial}"</p>
                  </div>
                  
                  <div className="flex items-center">
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full mr-4 object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mr-4">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold">{testimonial.name}</h3>
                      <p className="text-sm text-foreground/70">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Stats */}
      <section className="bg-primary/10 py-16">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "95%", label: "Client Retention" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "10+", label: "Years Experience" },
            ].map((stat, index) => (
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

      {/* Become a Client */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="bg-background rounded-lg p-8 md:p-12 border shadow-md text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Become Our Next Success Story?</h2>
            <p className="text-foreground/70 mb-6">
              Contact us today to discuss your project and how we can help your business succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </a>
              <a
                href="/services"
                className="bg-secondary text-secondary-foreground px-6 py-3 rounded-md hover:bg-secondary/80 transition-colors"
              >
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
