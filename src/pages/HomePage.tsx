import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import AboutPrecisionAgility from "@/components/sections/about/AboutPrecisionAgility";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Solid Rock Design"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/burger-restaurant.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/seaside-hotel.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/joes-coffee.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/le-cercle.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/essentia-safari.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/bakery.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/rev-productions.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/kinimatic.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/ecommerce-dark.mp4"
          ]}
          intro={{
            title: "Solid Rock Design",
            description: "Your strategic partner for high-converting web design, branding, and AI-powered business automation built for speed and measurable growth."
          }}
          chapters={[
            {
              index: "01",
              title: "High-Converting Web Architecture",
              description: "Bespoke digital platforms engineered for speed, conversion, and rapid business growth.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "AI-Powered Business Automation",
              description: "Streamline customer acquisition and back-office operations with intelligent automated workflows.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "European Precision. US Market Agility.",
              description: "Nevada LLC reliability backed by world-class technical craftsmanship and fast execution.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to explore"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Our Services"
          title="Engineered for measurable business growth"
          description="A complete suite of digital services designed to position your company as an industry leader."
          items={[
            {
              title: "Custom Web Design & Development",
              description: "High-converting, responsive web experiences built with modern architecture, 60fps animations, and sub-second load times.",
              tags: [
                "Custom Web Design",
                "React & Next.js",
                "Speed & Security"
              ],
              icon: "browser"
            },
            {
              title: "AI Workflow Automation",
              description: "Streamline operations and scale revenue with intelligent AI agents, automated lead capture, and custom API integrations.",
              tags: [
                "AI Agents",
                "Automated Workflows",
                "CRM Integration"
              ],
              icon: "code"
            },
            {
              title: "Conversion Optimization",
              description: "Data-driven UX design, interactive sales funnels, and continuous testing engineered to turn visitors into paying clients.",
              tags: [
                "Funnel Architecture",
                "CRO & A/B Testing",
                "Growth Analytics"
              ],
              icon: "growth"
            },
            {
              title: "Brand Identity",
              description: "Distinct visual identity, logo design, typography, and messaging systems that establish market authority and trust.",
              tags: [
                "Logo & Identity Systems",
                "Visual Positioning",
                "Design Systems"
              ],
              icon: "nib"
            },
            {
              title: "Strategic Advisory & Reliability",
              description: "Long-term technical partnership, Nevada LLC compliance, and proactive optimization for ambitious US businesses.",
              tags: [
                "Nevada LLC",
                "Strategic Consulting",
                "Ongoing Support"
              ],
              icon: "bag"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutPrecisionAgility" data-webild-section-id="AboutPrecisionAgility-1" data-section="about">
        <AboutPrecisionAgility />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Featured Work (5 Selected Case Studies)"
          linkText="View Case Study"
          items={[
            {
              name: "Apex Financial AI Platform",
              category: "Custom Web App & AI Automation",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#contact"
            },
            {
              name: "Vanguard Global Logistics",
              category: "Enterprise Web Architecture",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#contact"
            },
            {
              name: "Horizon Commerce Engine",
              category: "Conversion Optimization & Brand",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#contact"
            },
            {
              name: "Nexus Health Systems",
              category: "AI Workflow Automation",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#contact"
            },
            {
              name: "Solenne Real Estate Group",
              category: "Brand Identity & Digital Platform",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Client Results"
          title="What US Business Leaders Say"
          description="Founders, CEOs, and ambitious operators on scaling with Solid Rock Design."
          items={[
            {
              quote: "Solid Rock Design transformed our digital presence and integrated an AI workflow that saves our team 20+ hours a week. Qualified leads increased by 140% in two months.",
              name: "Marcus Vance",
              role: "CEO, Apex Financial Solutions",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "Read the strategy",
                href: "#contact"
              }
            },
            {
              quote: "The combination of European precision and fast US execution is real. They delivered a high-converting web platform on schedule, with zero friction.",
              name: "Elena Rostova",
              role: "Managing Director, Vanguard Logistics",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "Read the strategy",
                href: "#contact"
              }
            },
            {
              quote: "Solid Rock Design acts like a true co-founder for tech infrastructure. Our conversion rates jumped 45% immediately after the new platform launch.",
              name: "David Sterling",
              role: "Founder, Horizon Commerce Engine",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "Read the strategy",
                href: "#contact"
              }
            },
            {
              quote: "We needed an automated lead pipeline and a premium brand identity. Solid Rock Design executed both seamlessly. Highly recommended Nevada partner.",
              name: "Sarah Jenkins",
              role: "COO, Nexus Health Systems",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "Read the strategy",
                href: "#contact"
              }
            },
            {
              quote: "Extremely reliable, sharp design, and clear ROI. They understand what US startups need to win in competitive markets.",
              name: "Christopher Blake",
              role: "Partner, Solenne Capital",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/front-view-business-woman-suit-1600.webp",
              link: {
                text: "Read the strategy",
                href: "#contact"
              }
            }
          ]}
          cta={{
            title: "Ready for measurable growth?",
            text: "Let's map out your custom digital strategy.",
            button: "Claim Free Strategy Call",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Free Strategy Call"
          title="Let's Scale Your Business"
          description="Book a complimentary 30-minute strategy call to discuss custom web design, brand identity, or AI workflow automation."
          email="hello@solidrockdesign.com"
          cta={{
            text: "Book Strategy Call",
            href: "#contact"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="Solid Rock Design studio with modern desk and workspace lighting"
        />
      </div>
    </>
  );
}
