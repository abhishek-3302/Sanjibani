import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { NGO_INFO, CERTIFICATIONS } from "@shared/const";

/**
 * About Page - Organic Minimalism Design
 * Features: Mission, Vision, Objectives, Certifications, Journey
 */

const OBJECTIVES = [
  {
    title: "Education",
    items: [
      "Literacy awareness programs",
      "Free coaching for economically weaker students",
      "Educational development initiatives",
    ],
  },
  {
    title: "Women & Child Development",
    items: [
      "Empower women through awareness and livelihood programs",
      "Child development and welfare initiatives",
      "Prevention of social injustice and exploitation",
    ],
  },
  {
    title: "Rural Development",
    items: [
      "Formation and support of Self Help Groups (SHGs)",
      "Income-generating activities for rural women",
      "Support government development schemes",
    ],
  },
  {
    title: "Environment Protection",
    items: [
      "Tree plantation drives",
      "Social forestry awareness",
      "Cleanliness and sustainability campaigns",
    ],
  },
  {
    title: "Health & Welfare",
    items: [
      "Health awareness programs",
      "HIV/AIDS awareness campaigns",
      "Sanitation and hygiene initiatives",
    ],
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">About Sanjibani</h1>
            <p className="text-xl text-muted-foreground">
              Understanding our journey, mission, and commitment to social impact
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">Who We Are</h2>
              <p className="text-lg text-foreground mb-4 leading-relaxed">
                Sanjibani is a non-political, non-governmental organization established in Golaghat, Assam, with a mission to uplift communities through education, health awareness, environmental sustainability, and social welfare initiatives.
              </p>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                The organization is officially registered under the Societies Registration Act XXI of 1860 and operates with a strong commitment to grassroots development. We believe in empowering communities to become self-reliant and sustainable.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">Registered under Societies Act 2013-14</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">CSR Approved by Government of India</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">Recognized by Deputy Commissioner, Golaghat</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary/20 to-primary/10 rounded-3xl p-8 border border-border">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">REGISTRATION</h3>
                  <p className="text-2xl font-bold text-foreground">{NGO_INFO.registrationNumber}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">LOCATION</h3>
                  <p className="text-foreground">{NGO_INFO.location}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">CONTACT</h3>
                  <p className="text-foreground">{NGO_INFO.phone[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-lg">
              <h3 className="text-3xl font-bold text-primary mb-6">Our Vision</h3>
              <p className="text-lg text-foreground leading-relaxed">
                To create a self-reliant, healthy, and empowered society where every individual has access to opportunities for growth and well-being.
              </p>
              <div className="mt-8 p-6 bg-secondary/10 rounded-xl border-l-4 border-primary">
                <p className="text-sm font-semibold text-primary">We envision a future where education, health, and environmental sustainability are accessible to all.</p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-lg">
              <h3 className="text-3xl font-bold text-primary mb-6">Our Mission</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">Promote education and awareness among underprivileged communities</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">Improve socio-economic conditions of women and rural populations</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">Encourage environmental sustainability and social forestry</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">Support health, hygiene, and sanitation initiatives</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Objectives</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based on our official memorandum, Sanjibani focuses on these key areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {OBJECTIVES.map((objective: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent to-white rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold text-primary mb-4">{objective.title}</h3>
                <ul className="space-y-2">
                  {objective.items.map((item: string, itemIndex: number) => (
                    <li key={itemIndex} className="flex gap-2 text-sm text-foreground">
                      <span className="text-primary font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Recognition */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Recognition & Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to transparency and excellence is recognized by government and regulatory bodies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert: any, index: number) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-border shadow-md hover:shadow-lg transition-shadow text-center"
              >
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="font-bold text-primary mb-2">{cert.title}</h3>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Movement</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Whether through volunteering, donations, or partnerships, there are many ways to support our mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="gap-2 bg-white text-primary hover:bg-accent">
                Donate
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2 border-white text-white hover:bg-white/20">
                Get Involved
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
