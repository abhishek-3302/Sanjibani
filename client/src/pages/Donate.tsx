import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Heart, CheckCircle, Shield, Lock } from "lucide-react";

/**
 * Donate Page - Organic Minimalism Design
 * Features: Donation options, impact messaging, trust indicators
 */

const DONATION_OPTIONS = [
  {
    amount: "₹500",
    title: "Supporter",
    description: "Provide educational materials for one child",
    impact: "1 child gets books & supplies",
  },
  {
    amount: "₹1,000",
    title: "Champion",
    description: "Support one month of coaching for a student",
    impact: "1 child gets monthly coaching",
  },
  {
    amount: "₹2,500",
    title: "Guardian",
    description: "Plant 5 trees and support environmental initiatives",
    impact: "5 trees planted",
  },
  {
    amount: "₹5,000",
    title: "Benefactor",
    description: "Support a woman's skill development program",
    impact: "1 woman trained in skills",
  },
  {
    amount: "₹10,000",
    title: "Visionary",
    description: "Organize a health awareness camp",
    impact: "500+ people reached",
  },
  {
    amount: "Custom",
    title: "Partner",
    description: "Create a custom donation for your cause",
    impact: "Maximum impact",
  },
];

export default function Donate() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Support Our Mission</h1>
            <p className="text-xl text-muted-foreground">
              Your donation directly impacts the lives of thousands of people in rural Assam
            </p>
          </div>
        </div>
      </section>

      {/* Emotional Appeal */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-3xl p-12 border border-border text-center">
              <Heart className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-primary mb-4">Why Your Support Matters</h2>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Every rupee you donate goes directly to creating real change. Whether it's providing free education to underprivileged children, planting trees to protect our environment, or empowering women through skill development, your contribution makes a tangible difference.
              </p>
              <p className="text-foreground italic">
                "In a world where you can be anything, be kind. In a world where you can do anything, do good."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Options */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Choose Your Impact Level</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a donation amount or create a custom contribution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {DONATION_OPTIONS.map((option: any, index: number) => (
              <div
                key={index}
                className={`rounded-2xl p-8 border transition-all hover:shadow-lg ${
                  index === 3
                    ? "bg-gradient-to-br from-primary to-secondary text-white border-primary shadow-lg scale-105"
                    : "bg-white border-border"
                }`}
              >
                <div className={`text-4xl font-bold mb-2 ${index === 3 ? "text-white" : "text-primary"}`}>
                  {option.amount}
                </div>
                <h3 className={`text-xl font-bold mb-3 ${index === 3 ? "text-white" : "text-primary"}`}>
                  {option.title}
                </h3>
                <p className={`mb-4 ${index === 3 ? "text-white/90" : "text-foreground"}`}>
                  {option.description}
                </p>
                <div
                  className={`rounded-lg p-4 mb-6 ${
                    index === 3 ? "bg-white/20" : "bg-secondary/20"
                  }`}
                >
                  <p className={`font-semibold ${index === 3 ? "text-white" : "text-primary"}`}>
                    {option.impact}
                  </p>
                </div>
                <Button
                  className={`w-full gap-2 ${
                    index === 3
                      ? "bg-white text-primary hover:bg-accent"
                      : "bg-primary text-white hover:bg-primary/90"
                  }`}
                >
                  <Heart className="w-4 h-4" />
                  Donate {option.amount}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Breakdown */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Where Your Money Goes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transparent breakdown of how we utilize donations
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {[
                { percentage: 45, title: "Education Programs", description: "Free coaching, books, and educational materials" },
                { percentage: 25, title: "Environmental Initiatives", description: "Tree plantation and sustainability projects" },
                { percentage: 15, title: "Women Empowerment", description: "Skill training and livelihood support" },
                { percentage: 10, title: "Health & Sanitation", description: "Awareness camps and health initiatives" },
                { percentage: 5, title: "Administration", description: "Operations and program management" },
              ].map((item: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <span className="font-bold text-primary">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Trust & Security</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your donation is safe and secure with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 border border-border text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Secure Payment</h3>
              <p className="text-foreground">
                All transactions are encrypted and processed securely through trusted payment gateways.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border text-center">
              <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Tax Benefits</h3>
              <p className="text-foreground">
                Donations are eligible for tax deductions under Section 80G of the Income Tax Act.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-border text-center">
              <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Transparency</h3>
              <p className="text-foreground">
                We maintain detailed records and provide regular impact reports to all donors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donor Stories */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Donor Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how your peers are making a difference
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Amit Kumar",
                donation: "₹5,000",
                story: "My donation helped plant 25 trees in my hometown. I'm proud to contribute to environmental conservation.",
              },
              {
                name: "Priya Sharma",
                donation: "₹10,000",
                story: "Supporting education is my passion. Knowing that my donation helps 10 children get quality coaching is fulfilling.",
              },
              {
                name: "Rajesh Enterprises",
                donation: "₹1,00,000",
                story: "As a CSR initiative, we partnered with Sanjibani for women empowerment. The results have been outstanding.",
              },
            ].map((donor: any, index: number) => (
              <div key={index} className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{donor.name}</h3>
                    <p className="text-sm text-primary font-semibold">{donor.donation}</p>
                  </div>
                </div>
                <p className="text-foreground italic">"{donor.story}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Every donation, no matter the size, creates real impact in the lives of people across Assam.
          </p>
          <Button size="lg" className="gap-2 bg-white text-primary hover:bg-accent">
            <Heart className="w-5 h-5" />
            Donate Now
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-12 text-center">Frequently Asked Questions</h2>

            <div className="space-y-6">
              {[
                {
                  q: "Is my donation tax-deductible?",
                  a: "Yes, all donations to Sanjibani are eligible for tax deductions under Section 80G of the Income Tax Act.",
                },
                {
                  q: "How can I track my donation's impact?",
                  a: "We provide detailed impact reports to all donors. You'll receive regular updates on how your donation is being utilized.",
                },
                {
                  q: "Can I donate monthly?",
                  a: "Yes, we offer monthly recurring donation options. Contact us for more details on setting up a monthly contribution.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept credit cards, debit cards, bank transfers, UPI, and other digital payment methods.",
                },
              ].map((faq: any, index: number) => (
                <div key={index} className="bg-gradient-to-r from-accent to-white rounded-2xl p-6 border border-border">
                  <h3 className="font-bold text-primary mb-3">{faq.q}</h3>
                  <p className="text-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
