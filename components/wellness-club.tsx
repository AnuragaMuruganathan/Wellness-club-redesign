import AnchorNavigation from "@/components/anchor-navigation";
import ArrowUpRight from "@/components/arrow";
import Hero from "@/components/hero";
import Membership from "@/components/membership";
import Recovery from "@/components/recovery";
import Reveal from "@/components/reveal";
import ResponsiveImage from "@/components/responsive-image";
import SiteHeader from "@/components/site-header";
import { ambassadors, facilities, RESERVATION_URL, WHATSAPP_URL } from "@/lib/content";

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["HealthClub", "DaySpa"],
  name: "Holywings Wellness Club",
  url: "https://wellness-club.holywings.com/",
  description: "Bali's first oceanfront wellness destination.",
  telephone: "+62 823 4275 1204",
  email: "wellnessclub@holywings.id",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jalan Pantai Berawa No. 88",
    addressLocality: "Canggu",
    addressRegion: "Bali",
    postalCode: "80361",
    addressCountry: "ID",
  },
  openingHours: "Mo-Su 07:00-00:00",
};

export default function WellnessClub() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <AnchorNavigation />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <section className="intro" id="club" aria-labelledby="club-title" tabIndex={-1}>
          <div className="intro-main">
            <Reveal className="intro-copy">
              <h2 id="club-title">More than<br /><em>a workout.</em></h2>
              <p>Bali’s first oceanfront wellness destination. Train with purpose, recover by the sea, and find your people.</p>
              <a className="button button--dark" href="#facilities">Discover the club <ArrowUpRight /></a>
            </Reveal>
            <Reveal className="intro-visual" delay={80}>
              <div className="intro-image">
                <ResponsiveImage name="hyrox" alt="Hyrox training at Holywings Wellness Club" sizes="(max-width: 700px) 60vw, 40vw" className="image-fill" />
                <span>Train</span>
              </div>
              <div className="intro-image intro-image--recovery">
                <ResponsiveImage name="sauna" alt="Oceanfront sauna recovery ritual" sizes="(max-width: 700px) 40vw, 25vw" className="image-fill" />
                <span>Recover</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="club-facts" delay={120}>
            <div><strong>Oceanfront</strong><span>Bali, Indonesia</span></div>
            <div><strong>07:00—00:00</strong><span>Open every day</span></div>
            <div><strong>One community</strong><span>Movement meets connection</span></div>
          </Reveal>
        </section>

        <section className="facilities section shell" id="facilities" aria-labelledby="facilities-title" tabIndex={-1}>
          <Reveal className="section-heading">
            <h2 id="facilities-title">Facilities<br /><em>made for more.</em></h2>
            <p>Four spaces. One complete practice.</p>
          </Reveal>
          <div className="facility-grid">
            {facilities.map((facility, index) => (
              <Reveal key={facility.name} className={`facility-card ${facility.className}`} delay={index * 60}>
                <ResponsiveImage
                  name={facility.image}
                  alt={facility.name.replace(".", "")}
                  sizes="(max-width: 700px) 50vw, 40vw"
                  className="image-fill"
                />
                <div className="image-shade" />
                <div className="facility-card-copy"><h3>{facility.name}</h3><p>{facility.description}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        <Recovery />

        <section className="ambassadors section shell" id="ambassadors" aria-labelledby="ambassadors-title" tabIndex={-1}>
          <Reveal className="section-heading">
            <h2 id="ambassadors-title">The faces<br /><em>of the club.</em></h2>
            <p>Driven by discipline. Connected by lifestyle.</p>
          </Reveal>
          <div className="ambassador-grid">
            {ambassadors.map((ambassador, index) => (
              <Reveal className="ambassador" key={ambassador.name} delay={index * 80}>
                <div className="ambassador-image">
                  <ResponsiveImage
                    name={ambassador.image}
                    alt={ambassador.name}
                    sizes="(max-width: 700px) 130px, 33vw"
                    className="image-fill"
                  />
                </div>
                <div className="ambassador-name"><h3>{ambassador.name}</h3></div>
              </Reveal>
            ))}
          </div>
        </section>

        <Membership />

        <footer className="footer" id="visit" tabIndex={-1}>
          <div className="footer-main shell">
            <Reveal className="footer-cta">
              <div className="footer-cta-copy">
                <h2>Your strongest<br /><em>self starts here.</em></h2>
                <p>Train, recover, and reconnect by the ocean.</p>
                <a className="button button--dark" href={RESERVATION_URL} target="_blank" rel="noreferrer">
                  Start your journey <ArrowUpRight />
                </a>
              </div>
              <div className="footer-visual">
                <ResponsiveImage
                  name="spa"
                  alt="Restorative spa treatment at Holywings Wellness Club"
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className="image-fill"
                />
                <div className="footer-visual-caption"><span>Move with the ocean</span></div>
              </div>
            </Reveal>
          </div>
          <div className="footer-nav">
            <div className="shell">
              <div className="footer-details">
                <div className="footer-brand">
                  <ResponsiveImage name="hwc-white" alt="Holywings Wellness Club" sizes="(max-width: 700px) 96px, 168px" />
                  <p>Bali’s first oceanfront wellness destination.</p>
                </div>
                <div>
                  <h3>Visit</h3>
                  <a href="https://maps.app.goo.gl/fne7ztomcAaqDWBLA" target="_blank" rel="noreferrer">
                    Jalan Pantai Berawa No. 88<br />Canggu, Bali 80361
                  </a>
                  <span>Open daily · 07:00—00:00</span>
                </div>
                <div>
                  <h3>Follow</h3>
                  <a href="https://www.instagram.com/holywingswellnessclub" target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a>
                  <a href="https://www.tiktok.com/@holywingswellnessclub" target="_blank" rel="noreferrer">TikTok <ArrowUpRight /></a>
                </div>
                <div>
                  <h3>Contact</h3>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">+62 823 4275 1204</a>
                  <a href="mailto:wellnessclub@holywings.id">wellnessclub@holywings.id</a>
                </div>
              </div>
              <div className="footer-bottom">
                <span>© 2026 Holywings Wellness Club</span>
                <div>
                  <a href="https://wellness-club.holywings.com/terms-and-conditions" target="_blank" rel="noreferrer">Terms</a>
                  <a href="https://wellness-club.holywings.com/privacy-policy" target="_blank" rel="noreferrer">Privacy</a>
                </div>
                <a className="group-link" href="https://holywings.com" target="_blank" rel="noreferrer">
                  Part of <ResponsiveImage name="holywings-white" alt="" sizes="22px" /> Holywings Group
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
