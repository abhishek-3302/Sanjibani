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
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
              About Sanjibani
            </h1>
            <p className="text-xl text-muted-foreground">
              Understanding our journey, mission, and commitment to social
              impact
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-foreground mb-4 leading-relaxed">
                Sanjibani is a dedicated non-governmental organization rooted in
                Golaghat, Assam, committed to nurturing communities through
                transformative initiatives in education, health, environmental
                care, and social welfare.
              </p>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Founded with a vision to revive hope and vitality in underserved
                areas, we work tirelessly at the grassroots level to empower
                individuals and build sustainable futures. Our name, inspired by
                the legendary Sanjibani herb that brings life to the dying,
                reflects our unwavering dedication to breathing new life into
                communities facing challenges.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">
                    Officially registered under Societies Registration Act XXI
                    of 1860
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">
                    CSR approved and recognized by Government of India
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">
                    Endorsed by Deputy Commissioner, Golaghat
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-secondary/20 to-primary/10 rounded-3xl p-8 border border-border">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">
                    REGISTRATION
                  </h3>
                  <p className="text-2xl font-bold text-foreground">
                    {NGO_INFO.registrationNumber}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">
                    LOCATION
                  </h3>
                  <p className="text-foreground">{NGO_INFO.location}</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-sm font-bold text-primary mb-2">
                    CONTACT
                  </h3>
                  <p className="text-foreground">{NGO_INFO.phone[0]}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-primary mb-8 text-center">
              Our Story
            </h2>
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-border">
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                In the heart of Assam's lush landscapes, where tea gardens meet
                rural communities, Sanjibani was born from a simple yet profound
                realization: that every individual deserves the chance to
                thrive, just as the legendary Sanjibani herb revives life from
                the brink of death.
              </p>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Founded in Golaghat, our journey began with a group of
                passionate individuals who witnessed firsthand the challenges
                faced by underserved communities—limited access to education,
                inadequate healthcare, and the pressing need for environmental
                stewardship. We saw not just problems, but untapped potential
                waiting to be nurtured.
              </p>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Today, Sanjibani stands as a beacon of hope, bridging the gap
                between aspiration and achievement. Through our unwavering
                commitment and the support of our community, we've transformed
                challenges into opportunities, planting seeds of change that
                grow stronger with each passing day.
              </p>
              <div className="mt-8 p-6 bg-primary/5 rounded-xl border-l-4 border-primary">
                <p className="text-foreground italic">
                  "Just as the Sanjibani herb breathes life into the wounded, we
                  strive to revive dreams, restore dignity, and rebuild
                  communities—one life at a time."
                </p>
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
              <h3 className="text-3xl font-bold text-primary mb-6">
                Our Vision
              </h3>
              <p className="text-lg text-foreground leading-relaxed">
                A thriving, resilient Assam where every person—from the youngest
                child to the eldest elder—can flourish with dignity, access
                quality education, enjoy good health, and live in harmony with
                nature.
              </p>
              <div className="mt-8 p-6 bg-secondary/10 rounded-xl border-l-4 border-primary">
                <p className="text-sm font-semibold text-primary">
                  We dream of communities where potential knows no bounds and
                  every life is valued.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-2xl p-8 border border-border shadow-lg">
              <h3 className="text-3xl font-bold text-primary mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                To ignite positive change through targeted interventions that
                uplift lives and protect our environment.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">
                    Illuminating minds through accessible education and
                    awareness programs
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">
                    Empowering women and rural communities with economic
                    opportunities and support
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">
                    Nurturing our environment through sustainable practices and
                    reforestation
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground">
                    Promoting health, hygiene, and well-being for all community
                    members
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every action we take and every life we
              touch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-gradient-to-br from-secondary/10 to-primary/5 rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Compassion
              </h3>
              <p className="text-foreground">
                We approach every individual with empathy and understanding,
                recognizing the unique dignity in each person we serve.
              </p>
            </div>
            <div className="text-center bg-gradient-to-br from-secondary/10 to-primary/5 rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Sustainability
              </h3>
              <p className="text-foreground">
                Our efforts focus on long-term solutions that empower
                communities to thrive independently and protect our environment.
              </p>
            </div>
            <div className="text-center bg-gradient-to-br from-secondary/10 to-primary/5 rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold text-primary mb-3">
                Empowerment
              </h3>
              <p className="text-foreground">
                We believe in unlocking potential and fostering self-reliance,
                equipping individuals with the tools to shape their own futures.
              </p>
            </div>
            <div className="text-center bg-gradient-to-br from-secondary/10 to-primary/5 rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-primary mb-3">Community</h3>
              <p className="text-foreground">
                Collaboration is at our core—we work alongside communities, not
                for them, building partnerships that create lasting change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Our Focus Areas
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Guided by our memorandum, we channel our efforts into these vital
              pillars of community transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {OBJECTIVES.map((objective: any, index: number) => (
              <div
                key={index}
                className="bg-gradient-to-br from-accent to-white rounded-2xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold text-primary mb-4">
                  {objective.title}
                </h3>
                <ul className="space-y-2">
                  {objective.items.map((item: string, itemIndex: number) => (
                    <li
                      key={itemIndex}
                      className="flex gap-2 text-sm text-foreground"
                    >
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

      {/* Leadership & Team */}
      <section className="py-20 bg-gradient-to-b from-accent to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Recognition & Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proudly recognized for our unwavering commitment to transparency,
              accountability, and meaningful impact
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-border mb-8">
              <h3 className="text-2xl font-bold text-primary mb-6 text-center">
                Leadership Team
              </h3>
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Our leadership team brings together diverse expertise and
                deep-rooted commitment to social change. With backgrounds in
                education, community development, and environmental science, our
                core team members have dedicated their lives to creating
                meaningful impact in Assam's communities.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                Guided by a shared vision and fueled by unwavering passion, our
                leaders work tirelessly to ensure every initiative reflects our
                values of compassion, sustainability, and empowerment.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6 text-center">
                Volunteers & Partners
              </h3>
              <p className="text-lg text-foreground leading-relaxed">
                Beyond our core team, Sanjibani thrives on the incredible
                dedication of our volunteers—teachers, doctors,
                environmentalists, and community members who contribute their
                time and expertise. Our partnerships with local governments,
                corporate sponsors, and fellow NGOs amplify our reach and
                strengthen our impact.
              </p>
              <div className="mt-6 text-center">
                <p className="text-primary font-semibold">
                  Join us—every contribution makes a difference in someone's
                  life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Recognition */}
      <section className="py-20 bg-gradient-to-b from-white to-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">
              Recognition & Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to transparency and excellence is recognized by
              government and regulatory bodies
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
                <p className="text-sm text-muted-foreground">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Be Part of the Change</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Your passion and support can help us continue nurturing lives and
            preserving our beautiful Assam. Together, we can create a brighter
            future for all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button
                size="lg"
                className="gap-2 bg-white text-primary hover:bg-accent"
              >
                Donate
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-white text-white hover:bg-white/20"
              >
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
