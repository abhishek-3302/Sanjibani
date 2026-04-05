import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Building2, Handshake } from "lucide-react";

/**
 * CSR & Partners Page - Organic Minimalism Design
 * Features: CSR eligibility, partnership opportunities, corporate collaboration
 */

export default function CSR() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">CSR & Partnerships</h1>
            <p className="text-xl text-muted-foreground">
              Collaborate with us to create meaningful social impact
            </p>
          </div>
        </div>
      </section>

      {/* CSR Eligibility */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">CSR Registration & Eligibility</h2>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Sanjibani is a CSR-registered organization eligible for corporate social responsibility projects under the Companies Act, 2013. We provide a transparent and accountable platform for corporate partners to invest in social impact.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Government Approved</h3>
                    <p className="text-muted-foreground">Registered with Government of India CSR Registry</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Transparent Operations</h3>
                    <p className="text-muted-foreground">Detailed financial reporting and impact metrics</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Proven Track Record</h3>
                    <p className="text-muted-foreground">5+ years of successful program implementation</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Multi-sector Focus</h3>
                    <p className="text-muted-foreground">Education, environment, health, and social welfare</p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <Button className="gap-2">
                  Explore CSR Opportunities
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="bg-gradient-to-br from-secondary/20 to-primary/10 rounded-3xl p-8 border border-border">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <Building2 className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">Corporate Partnerships</h3>
                  <p className="text-sm text-muted-foreground">
                    Collaborate on CSR projects aligned with your company's values
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <Handshake className="w-8 h-8 text-primary mb-3" />
                  <h3 className="font-bold text-foreground mb-2">Customized Programs</h3>
                  <p className="text-sm text-muted-foreground">
                    Tailored initiatives based on your CSR objectives
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Partnership Models</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Multiple ways to collaborate and create impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold text-primary mb-4">Financial Support</h3>
              <p className="text-foreground mb-6">
                Direct funding for specific programs or general operational support
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Project-based funding</li>
                <li>• Annual grants</li>
                <li>• Emergency relief support</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-primary mb-4">In-kind Support</h3>
              <p className="text-foreground mb-6">
                Contribute goods, services, or expertise to our programs
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Equipment & materials</li>
                <li>• Professional services</li>
                <li>• Employee volunteering</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold text-primary mb-4">Strategic Partnership</h3>
              <p className="text-foreground mb-6">
                Long-term collaboration for sustainable impact
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Multi-year programs</li>
                <li>• Capacity building</li>
                <li>• Knowledge sharing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Collaborators</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We work with government bodies, corporate partners, and community organizations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              "Government Departments",
              "Corporate CSR Programs",
              "Educational Institutions",
              "Local Communities",
              "Environmental Organizations",
              "Health Agencies",
              "Social Enterprises",
              "Volunteer Networks",
            ].map((partner: string, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent to-white rounded-xl p-6 border border-border text-center hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-foreground">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner with Us */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">Why Partner with Sanjibani?</h2>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-primary mb-3">Proven Impact</h3>
                <p className="text-foreground">
                  Over 10,000 lives impacted through education, environment, health, and social welfare initiatives.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-primary mb-3">Transparency & Accountability</h3>
                <p className="text-foreground">
                  Detailed reporting, regular audits, and open communication with all stakeholders.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-primary mb-3">Government Recognition</h3>
                <p className="text-foreground">
                  Registered under Societies Act and recognized by government authorities across Assam.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-primary mb-3">Sustainable Approach</h3>
                <p className="text-foreground">
                  Our programs focus on long-term community empowerment and sustainable development.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 border border-border">
                <h3 className="text-xl font-bold text-primary mb-3">Dedicated Team</h3>
                <p className="text-foreground">
                  Experienced professionals and passionate volunteers committed to excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Create Impact Together</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Contact us to discuss partnership opportunities and how we can collaborate to create lasting social change.
          </p>
          <Link href="/contact">
            <Button size="lg" className="gap-2 bg-white text-primary hover:bg-accent">
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
