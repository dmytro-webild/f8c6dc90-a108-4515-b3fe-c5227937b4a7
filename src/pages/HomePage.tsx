import HeroScreenWell from "@/components/sections/hero/HeroScreenWell";
import ServicesParticleBento from "@/components/sections/features/ServicesParticleBento";
import ProjectsCurvedReel from "@/components/sections/gallery/ProjectsCurvedReel";
import TestimonialDragCarousel from "@/components/sections/testimonial/TestimonialDragCarousel";
import ContactSpotlightRoom from "@/components/sections/contact/ContactSpotlightRoom";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroScreenWell" data-webild-section-id="HeroScreenWell-1" data-section="hero" className="contents" data-scene>
        <HeroScreenWell
          brand="Undertow Studio"
          screens={[
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/watch-maison.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/car-showroom.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/racing-driver.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/prebiotic-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/craft-soda.mp4",
            "https://storage.googleapis.com/webild/default/templates/web-design-studio/wall/saas-product.mp4",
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
            title: "Undertow",
            description: "A web design studio. We build websites people fall into."
          }}
          chapters={[
            {
              index: "01",
              title: "Every screen is a site we shipped.",
              description: "Watches, cars, coffee, safaris, hotels. Every one of them is live.",
              from: 0.14,
              to: 0.32,
              align: "left"
            },
            {
              index: "02",
              title: "Scroll faster. The walls keep up.",
              description: "Dive and the screens spin with you. Climb back up and they turn the other way.",
              from: 0.36,
              to: 0.54,
              align: "right"
            },
            {
              index: "03",
              title: "At the bottom, there's room for one more.",
              description: "Yours.",
              from: 0.58,
              to: 0.72,
              align: "left"
            }
          ]}
          length={7}
          scrollHint="Scroll to dive"
          interactionHint="Hover to scatter · Drag to spin"
        />
      </div>

      <div id="services" data-webild-section="ServicesParticleBento" data-webild-section-id="ServicesParticleBento-1" data-section="services" data-scene>
        <ServicesParticleBento
          label="Services"
          title="What we build"
          description="One studio for everything your site needs, from the first sketch to the thousandth visitor."
          items={[
            {
              title: "Web design",
              description: "Sites that look like nobody else's. Art direction, layouts and motion, designed screen by screen.",
              tags: [
                "Art direction",
                "UI design",
                "Motion"
              ],
              icon: "browser"
            },
            {
              title: "Development",
              description: "Fast, accessible builds on modern stacks. Animations that hold sixty frames.",
              tags: [
                "Next.js",
                "WebGL",
                "CMS"
              ],
              icon: "code"
            },
            {
              title: "Brand identity",
              description: "Names, logos, type and colour that carry from the homepage to the business card.",
              tags: [
                "Logo",
                "Visual system",
                "Guidelines"
              ],
              icon: "nib"
            },
            {
              title: "E-commerce",
              description: "Stores built to sell. Product pages and checkouts that turn browsers into buyers.",
              tags: [
                "Shopify",
                "Checkout",
                "Conversion"
              ],
              icon: "bag"
            },
            {
              title: "SEO & growth",
              description: "Search, analytics and steady experiments so the site keeps earning after launch.",
              tags: [
                "SEO",
                "Analytics",
                "A/B testing"
              ],
              icon: "growth"
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="ProjectsCurvedReel" data-webild-section-id="ProjectsCurvedReel-1" data-section="gallery" data-scene>
        <ProjectsCurvedReel
          label="Selected work"
          linkText="View project"
          items={[
            {
              name: "Vauclair",
              category: "Watchmaker",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/watch-maison.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/watch-maison.mp4",
              href: "#"
            },
            {
              name: "Showroom 911",
              category: "Car dealer",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/car-showroom.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/car-showroom.mp4",
              href: "#"
            },
            {
              name: "Weeby",
              category: "Prebiotic soda",
              year: "2026",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/prebiotic-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/prebiotic-soda.mp4",
              href: "#"
            },
            {
              name: "Funkel",
              category: "Craft soda",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/craft-soda.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/craft-soda.mp4",
              href: "#"
            },
            {
              name: "Solenne",
              category: "Seaside hotel",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/seaside-hotel.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/seaside-hotel.mp4",
              href: "#"
            },
            {
              name: "Keel",
              category: "SaaS",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/saas-product.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/saas-product.mp4",
              href: "#"
            },
            {
              name: "Stack Shack",
              category: "Burger joint",
              year: "2025",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/poster/burger-restaurant.jpg",
              videoSrc: "https://storage.googleapis.com/webild/default/templates/web-design-studio/reel/burger-restaurant.mp4",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialDragCarousel" data-webild-section-id="TestimonialDragCarousel-1" data-section="testimonial">
        <TestimonialDragCarousel
          label="Kind words"
          title="Clients, in their words"
          description="Founders and teams on what changed once their new site went live."
          items={[
            {
              quote: "Undertow understood that a watch is sold on detail. The site carries the same precision, and enquiries from new markets have nearly tripled.",
              name: "Julien Moreau",
              role: "Founder & CEO, Vauclair",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-smiling-man-with-beard-1600.webp",
              link: {
                text: "Read the case study",
                href: "#work"
              }
            },
            {
              quote: "Our website finally feels like arriving at the villa. Direct bookings now outpace the agencies for the first time in our history.",
              name: "Elena Rossi",
              role: "Owner, Villa Solenne",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/portrait-woman-with-curly-hair-1600.webp",
              link: {
                text: "Read the case study",
                href: "#work"
              }
            },
            {
              quote: "They shipped a complex product site on schedule, with a level of craft our team still points to. Trial signups rose 34% in the first month.",
              name: "Sophie Lang",
              role: "Chief Operating Officer, Keel",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/businesswoman-happy-be-back-work-1600.webp",
              link: {
                text: "Read the case study",
                href: "#work"
              }
            },
            {
              quote: "Buyers used to browse us on their phone and then drive to a bigger dealer. Now they book a viewing from the car page. Showroom visits are up 41% since launch.",
              name: "Marcus Hale",
              role: "Managing Director, Showroom 911",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/side-view-smiley-man-working-desk-1600.webp",
              link: {
                text: "Read the case study",
                href: "#work"
              }
            },
            {
              quote: "We came for a menu site and left with a brand. Online orders doubled in six weeks, and people tag the burgers with our new name on the wrapper.",
              name: "Ava Brennan",
              role: "Co-founder, Stack Shack",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/web-design-agency/front-view-business-woman-suit-1600.webp",
              link: {
                text: "Read the case study",
                href: "#work"
              }
            }
          ]}
          cta={{
            title: "Be our next story.",
            text: "Tell us what you are building.",
            button: "Start a project",
            href: "#contact"
          }}
          dragText="Drag"
        />
      </div>

      <div id="contact" data-webild-section="ContactSpotlightRoom" data-webild-section-id="ContactSpotlightRoom-1" data-section="contact" data-scene>
        <ContactSpotlightRoom
          label="Contact"
          title="Contact us"
          description="Tell us about the site you want people to fall into. We reply within one working day."
          email="hello@undertow.studio"
          cta={{
            text: "Start a project",
            href: "mailto:hello@undertow.studio"
          }}
          roomSrc="https://storage.googleapis.com/webild/default/templates/web-design-studio/contact/studio.webp"
          roomAlt="A dark concrete studio, an iMac on a lit steel desk in the middle of the room"
        />
      </div>
    </>
  );
}
