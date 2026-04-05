import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { PROGRAMS } from "@shared/const";

/**
 * Programs Page - Organic Minimalism Design
 * Features: Detailed program showcase with images, descriptions, and impact metrics
 */

export default function Programs() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Our Programs</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive initiatives designed to create lasting impact in our communities
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {PROGRAMS.map((program: any, index: number) => (
              <div
                key={program.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Image */}
                <div className="rounded-2xl overflow-hidden shadow-xl h-96">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div>
                  <div className="inline-block px-4 py-2 bg-secondary/20 rounded-full mb-4 border border-secondary">
                    <span className="text-sm font-semibold text-primary">Program</span>
                  </div>

                  <h2 className="text-4xl font-bold text-primary mb-6">{program.title}</h2>

                  <p className="text-lg text-foreground mb-8 leading-relaxed">{program.description}</p>

                  {/* Impact Box */}
                  <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-2xl p-6 mb-8 border-l-4 border-primary">
                    <h3 className="font-bold text-primary mb-2">Impact Achieved</h3>
                    <p className="text-foreground font-semibold">{program.impact}</p>
                  </div>

                  {/* Key Features */}
                  <div className="space-y-3 mb-8">
                    <h3 className="font-bold text-foreground">Key Features:</h3>
                    <ul className="space-y-2">
                      {[
                        "Community-focused approach",
                        "Sustainable development model",
                        "Transparent and accountable",
                        "Government supported",
                      ].map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact">
                    <Button className="gap-2">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Programs Info */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">Awareness Days We Celebrate</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-2">World Environment Day</h3>
                <p className="text-muted-foreground mb-4">June 5</p>
                <p className="text-foreground">
                  Annual tree plantation and environmental awareness drive to promote sustainability and green initiatives.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-2">World Women's Day</h3>
                <p className="text-muted-foreground mb-4">March 8</p>
                <p className="text-foreground">
                  Women empowerment programs and skill development workshops to celebrate and support women's rights.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-2">World AIDS Day</h3>
                <p className="text-muted-foreground mb-4">December 1</p>
                <p className="text-foreground">
                  Health awareness campaigns and community outreach to promote health education and support.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-border">
                <h3 className="text-2xl font-bold text-primary mb-2">Children's Day</h3>
                <p className="text-muted-foreground mb-4">November 14</p>
                <p className="text-foreground">
                  Educational programs and support for underprivileged children to ensure their holistic development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Support Our Programs</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Your contribution directly impacts the lives of thousands of people in rural Assam. Every donation counts.
          </p>
          <Link href="/donate">
            <Button size="lg" className="gap-2 bg-white text-primary hover:bg-accent">
              Donate Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
