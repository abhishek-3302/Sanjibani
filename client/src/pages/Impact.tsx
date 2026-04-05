import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users, Target } from "lucide-react";
import { ACTIVITIES } from "@shared/const";

/**
 * Impact Page - Organic Minimalism Design
 * Features: Activities timeline, case studies, impact metrics
 */

const CASE_STUDIES = [
  {
    title: "Tree Plantation Initiative",
    description: "Over 5000 trees planted across highways and rural areas in Assam",
    icon: "🌳",
    metrics: ["5000+ Trees", "50+ Drives", "100+ Volunteers"],
  },
  {
    title: "Education Support",
    description: "Free coaching classes helping underprivileged children achieve their dreams",
    icon: "📚",
    metrics: ["2500+ Children", "100+ Sessions", "95% Success Rate"],
  },
  {
    title: "Women Empowerment",
    description: "Skill development and income generation for rural women",
    icon: "👩‍🎨",
    metrics: ["1200+ Women", "80+ SHGs", "₹50L+ Generated"],
  },
  {
    title: "Health Awareness",
    description: "Free health camps and sanitation awareness in rural communities",
    icon: "🏥",
    metrics: ["10000+ Reached", "30+ Camps", "100% Satisfaction"],
  },
];

export default function Impact() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Our Impact</h1>
            <p className="text-xl text-muted-foreground">
              Real stories of transformation and community development across Assam
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Achievements</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Measurable impact across our five core focus areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES.map((study: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-6xl mb-4">{study.icon}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{study.title}</h3>
                <p className="text-foreground mb-6">{study.description}</p>

                <div className="space-y-2 mb-6">
                  {study.metrics.map((metric: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="font-semibold text-primary">{metric}</span>
                    </div>
                  ))}
                </div>

                <div className="h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Timeline */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Annual Activities Calendar</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key events and campaigns we organize throughout the year
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {ACTIVITIES.map((activity: any, index: number) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-border shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary">{activity.title}</h3>
                    <p className="text-sm text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
                <p className="text-foreground">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Stories of Change</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              How our programs have transformed lives and communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "From Student to Scholar",
                story: "Priya attended our free coaching classes and scored 95% in her board exams. She's now pursuing engineering at a top college.",
                icon: "🎓",
              },
              {
                title: "Environmental Warriors",
                story: "Our plantation drives have transformed barren lands into green spaces, creating habitats for wildlife and improving air quality.",
                icon: "🌍",
              },
              {
                title: "Economic Independence",
                story: "Through our SHG program, women learned traditional weaving and now earn ₹15,000+ monthly, supporting their families.",
                icon: "💼",
              },
            ].map((story: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-secondary/20 to-primary/10 rounded-2xl p-8 border border-border"
              >
                <div className="text-5xl mb-4">{story.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-4">{story.title}</h3>
                <p className="text-foreground leading-relaxed">{story.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">By The Numbers</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "50+", label: "Communities Served" },
                { number: "10000+", label: "Lives Impacted" },
                { number: "100+", label: "Active Volunteers" },
                { number: "5+", label: "Years of Service" },
              ].map((metric: any, index: number) => (
                <div key={index} className="bg-white rounded-xl p-6 text-center border border-border">
                  <div className="text-3xl font-bold text-primary mb-2">{metric.number}</div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparency & Accountability */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">Transparency & Accountability</h2>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-2xl p-8 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-primary mb-3">Regular Reporting</h3>
                <p className="text-foreground">
                  We maintain detailed records of all activities and financial transactions, available for inspection by government authorities and donors.
                </p>
              </div>

              <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-2xl p-8 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-primary mb-3">Community Feedback</h3>
                <p className="text-foreground">
                  We actively seek feedback from beneficiaries and community members to continuously improve our programs and impact.
                </p>
              </div>

              <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-2xl p-8 border-l-4 border-primary">
                <h3 className="text-xl font-bold text-primary mb-3">Government Recognition</h3>
                <p className="text-foreground">
                  Our work is recognized and supported by various government departments and regulatory bodies across Assam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Be Part of Our Impact Story</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Your support enables us to reach more communities and create lasting change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" className="gap-2">
                Donate Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="gap-2">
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
