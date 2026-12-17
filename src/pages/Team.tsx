
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "John Smith",
    position: "CEO & Founder",
    bio: "With over 15 years of experience in the tech industry, John leads our company with vision and expertise.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Emily Davis",
    position: "CTO",
    bio: "Emily brings deep technical knowledge and innovative thinking to lead our development teams.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Michael Chen",
    position: "Lead Developer",
    bio: "Michael specializes in full-stack development and has led numerous successful projects.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Sarah Johnson",
    position: "UX/UI Designer",
    bio: "Sarah creates intuitive and beautiful user experiences with a focus on accessibility and usability.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "David Wilson",
    position: "Project Manager",
    bio: "David ensures our projects are delivered on time, within scope, and with the highest quality.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Lisa Wong",
    position: "Marketing Director",
    bio: "Lisa develops our marketing strategies and builds strong relationships with clients and partners.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Robert Taylor",
    position: "DevOps Engineer",
    bio: "Robert specializes in infrastructure automation and ensures our systems are robust and efficient.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
  {
    name: "Jessica Martinez",
    position: "Quality Assurance",
    bio: "Jessica ensures our products meet the highest standards of quality and performance.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&h=400&q=80",
    social: {
      linkedin: "#",
      twitter: "#",
      github: "#",
      email: "#",
    },
  },
];

export default function Team() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-20">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Team</h1>
            <p className="text-xl text-foreground/70">
              Meet the talented people behind KaafiTech's success.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-primary text-sm mb-2">{member.position}</p>
                  <p className="text-foreground/70 text-sm mb-4">{member.bio}</p>
                  
                  <div className="flex space-x-3">
                    <a
                      href={member.social.linkedin}
                      className="text-foreground/70 hover:text-primary transition-colors"
                      aria-label={`LinkedIn profile of ${member.name}`}
                    >
                      <Linkedin size={16} />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="text-foreground/70 hover:text-primary transition-colors"
                      aria-label={`Twitter profile of ${member.name}`}
                    >
                      <Twitter size={16} />
                    </a>
                    <a
                      href={member.social.github}
                      className="text-foreground/70 hover:text-primary transition-colors"
                      aria-label={`GitHub profile of ${member.name}`}
                    >
                      <Github size={16} />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="text-foreground/70 hover:text-primary transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="bg-primary/10 section-padding">
        <div className="page-container px-4 sm:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
            <p className="text-foreground/70 mb-8">
              We're always looking for talented individuals to join our team. If you're passionate
              about technology and innovation, we'd love to hear from you.
            </p>
            <div className="bg-background rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-semibold mb-4">Current Openings</h3>
              <ul className="space-y-4">
                {[
                  "Senior Frontend Developer",
                  "UX/UI Designer",
                  "Backend Engineer",
                  "DevOps Specialist",
                  "Project Manager",
                ].map((position, index) => (
                  <li key={index} className="flex justify-between items-center pb-2 border-b">
                    <span>{position}</span>
                    <a
                      href="#"
                      className="text-primary hover:underline text-sm font-medium"
                    >
                      Apply Now
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
