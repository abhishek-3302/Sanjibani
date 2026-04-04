import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Users, Heart, Zap } from "lucide-react";
import DonationButton from "@/components/DonationButton";
import {
  NGO_INFO,
  FOCUS_AREAS,
  IMPACT_STATS,
  PROGRAMS,
  TESTIMONIALS,
} from "@shared/const";

/**
 * Home Page - Organic Minimalism Design
 * Features: Hero with parallax, animated stats, focus areas cards, programs showcase, testimonials
 * Design: Asymmetric layout, glassmorphic cards, smooth scroll animations
 */

// Animated Counter Component
function AnimatedCounter({ target, label, description }: any) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const numericTarget = parseInt(target.replace(/[^0-9]/g, ""));
    const duration = 2000;
    const increment = numericTarget / (duration / 16);

    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= numericTarget) {
        setCount(numericTarget);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(interval);
  }, [target]);

  const suffix = target.includes("+") ? "+" : "";
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
        {count}
        {suffix}
      </div>
      <div className="font-semibold text-foreground mb-1">{label}</div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663464032610/Mhvi27Jmp4SWJizHJmiyiP/sanjibani-hero-bg-ACshWP6LUqiU4dGAyzQkBo.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/30 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-white animate-fade-in">
              <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
                <span className="text-sm font-medium">
                  🌿 Welcome to Sanjibani
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Empowering Lives, Enriching Communities
              </h1>

              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                A registered NGO in Golaghat, Assam, dedicated to social
                welfare, environmental protection, education, and rural
                development.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/donate">
                  <DonationButton variant="hero" />
                </Link>
                <Link href="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 bg-white/20 hover:bg-white/30 border-white/30 text-white"
                  >
                    Learn More
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>CSR Registered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Government Recognized</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    ✓
                  </div>
                  <span>Transparent & Trusted</span>
                </div>
              </div>
            </div>

            {/* Right - Visual Element */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-primary/30 rounded-3xl blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg group">
                      <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
                        <Leaf className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-white font-medium group-hover:text-green-800 transition-colors duration-300">
                        Environmental Protection
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg group">
                      <div className="p-2 bg-gradient-to-br from-secondary to-primary rounded-full shadow-lg group-hover:shadow-secondary/50 transition-all duration-300">
                        <Users className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-white font-medium group-hover:text-green-800 transition-colors duration-300">
                        Community Development
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg group">
                      <div className="p-2 bg-gradient-to-br from-primary/80 to-secondary/80 rounded-full shadow-lg group-hover:shadow-primary/50 transition-all duration-300">
                        <Heart className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-white font-medium group-hover:text-green-800 transition-colors duration-300">
                        Social Welfare
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg group">
                      <div className="p-2 bg-gradient-to-br from-secondary/80 to-primary/80 rounded-full shadow-lg group-hover:shadow-secondary/50 transition-all duration-300">
                        <Zap className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <span className="text-white font-medium group-hover:text-green-800 transition-colors duration-300">
                        Women Empowerment
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Impact
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real numbers reflecting our commitment to creating lasting change
              in communities across Assam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_STATS.map((stat: any) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border"
              >
                <AnimatedCounter
                  target={stat.number}
                  label={stat.label}
                  description={stat.description}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Focus Areas
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We work across five key areas to create comprehensive social
              impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {FOCUS_AREAS.map((area: any, index: number) => (
              <div
                key={area.id}
                className="flex flex-col"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="group aspect-square bg-gradient-to-br from-white to-accent rounded-2xl p-4 border border-border hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden">
                  <img
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                    src={area.icon}
                    alt={area.title}
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 text-left">
                  <h3 className="text-lg font-bold text-primary mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Detailed initiatives designed to create measurable impact in our
              communities.
            </p>
          </div>

          <div className="space-y-12">
            {PROGRAMS.map((program: any, index: number) => (
              <div
                key={program.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1
                    ? "lg:grid-cols-2 lg:[&>*:first-child]:order-2"
                    : ""
                }`}
              >
                {/* Image */}
                <div className="rounded-2xl overflow-hidden shadow-lg h-80">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-3xl font-bold text-primary mb-4">
                    {program.title}
                  </h3>
                  <p className="text-lg text-foreground mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="bg-secondary/20 rounded-xl p-4 mb-6 border-l-4 border-primary">
                    <p className="font-semibold text-primary">
                      {program.impact}
                    </p>
                  </div>
                  <Link href="/programs">
                    <Button variant="outline" className="gap-2">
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

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Community Voices
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from the people whose lives have been transformed by our
              programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h4 className="font-bold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-foreground italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in our mission to create a healthier, greener, and more
            empowered society.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <DonationButton
                variant="hero"
                className="bg-white text-primary hover:bg-accent hover:scale-105"
              />
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white text-white hover:bg-white/20"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
