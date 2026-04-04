import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { NGO_INFO } from "@shared/const";

/**
 * Contact Page - Organic Minimalism Design
 * Features: Contact form, location info, contact methods
 */

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // In a real application, this would send the form data to a backend
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Get in Touch</h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We'd love to hear from you. Reach out to us today.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            {/* Address */}
            <div className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary mb-3">Address</h3>
              <p className="text-foreground text-sm leading-relaxed">
                {NGO_INFO.location}
                <br />
                PIN: {NGO_INFO.pin}
              </p>
            </div>

            {/* Phone */}
            <div className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border text-center">
              <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary mb-3">Phone</h3>
              <div className="space-y-2">
                {NGO_INFO.phone.map((phone: string, index: number) => (
                  <a
                    key={index}
                    href={`tel:${phone}`}
                    className="text-foreground text-sm hover:text-primary transition-colors block"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary mb-3">Email</h3>
              <a
                href={`mailto:${NGO_INFO.email}`}
                className="text-foreground text-sm hover:text-primary transition-colors"
              >
                {NGO_INFO.email}
              </a>
            </div>

            {/* Hours */}
            <div className="bg-gradient-to-br from-accent to-white rounded-2xl p-8 border border-border text-center">
              <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-primary mb-3">Hours</h3>
              <p className="text-foreground text-sm">
                Monday - Friday
                <br />
                9:00 AM - 5:00 PM IST
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Send us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                    placeholder="+91 9876543210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                    placeholder="How can we help?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <Button type="submit" className="w-full gap-2 bg-primary hover:bg-primary/90">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Info Section */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Why Contact Us?</h2>

              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="text-lg font-bold text-primary mb-3">🤝 Volunteer with Us</h3>
                  <p className="text-foreground">
                    Join our team of passionate volunteers and make a direct impact in your community.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="text-lg font-bold text-primary mb-3">💼 Partnership Opportunities</h3>
                  <p className="text-foreground">
                    Explore CSR collaborations and corporate partnership opportunities with Sanjibani.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="text-lg font-bold text-primary mb-3">📋 Program Information</h3>
                  <p className="text-foreground">
                    Learn more about our programs and how you can support our mission.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-border">
                  <h3 className="text-lg font-bold text-primary mb-3">❓ General Inquiries</h3>
                  <p className="text-foreground">
                    Have questions? We're here to help and provide information about Sanjibani.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-secondary/20 to-primary/10 rounded-2xl p-6 border border-primary/20">
                  <p className="text-foreground italic">
                    "We believe in the power of community. Your questions, suggestions, and feedback help us serve better."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">Find Us on the Map</h2>
          <div className="rounded-2xl overflow-hidden shadow-lg h-96 bg-border">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary/20 to-primary/10">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  {NGO_INFO.location}
                  <br />
                  PIN: {NGO_INFO.pin}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-primary mb-12 text-center">Quick Answers</h2>

            <div className="space-y-6">
              {[
                {
                  q: "How can I volunteer with Sanjibani?",
                  a: "Contact us with your interests and availability. We have various volunteer opportunities across our programs.",
                },
                {
                  q: "What are the best ways to donate?",
                  a: "You can donate online through our website, via bank transfer, or by visiting our office. All donations are tax-deductible.",
                },
                {
                  q: "Can I visit your programs?",
                  a: "Yes, we welcome visitors. Please contact us in advance to schedule a visit to any of our programs.",
                },
                {
                  q: "How do I report an issue or suggestion?",
                  a: "We value your feedback. Please contact us directly or fill out our contact form with your concerns.",
                },
              ].map((faq: any, index: number) => (
                <div key={index} className="bg-white rounded-2xl p-6 border border-border">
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
