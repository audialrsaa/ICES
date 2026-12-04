
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/home/Footer";
import Navbar from "../../components/home/Navbar";
import { homepageAssets } from "../../components/home/assets";
import "./speaker.css";

export const metadata = {
  title: "Conference Speakers | IC2EST 2027",
  description:
    "Meet the distinguished academic leaders and invited scholars headlining the 2nd IC2EST 2027.",
};

const openingSpeakers = [
  {
    name: "Dr. Siti Yulidhar Harunasari, M.Pd.",
    badge: "OPENING SPEECH",
    affiliation: "Rector of Universitas LIA",
    bio: "As the Rector of Universitas LIA, Dr. Siti Yulidhar Harunasari is dedicated to pioneering innovative academic curricula that integrate language mastery with technical proficiency, empowering the next generation of global multidisciplinary researchers.",
    image: homepageAssets.speakers.openingSpeech || "/image/yulidhar.png",
  },
];

const invitedSpeakers = [
  {
    name: "Dr. Intan Mutia, S.T., M.M.S.I",
    badge: "INVITED SPEAKER",
    affiliation: "Universitas Indraprasta PGRI (Unindra)",
    bio: "Dr. Intan Mutia is an invited speaker at IC2EST 2027, representing Universitas Indraprasta PGRI (Unindra).",
    image: "/image/intan-mutia.png",
    objectPosition: "center 25%",
  },
  {
    name: "Dr. Risna Saswati, M.Hum.",
    badge: "INVITED SPEAKER",
    affiliation: "Universitas LIA",
    bio: "Dr. Risna Saswati is an invited speaker at IC2EST 2027, representing Universitas LIA.",
    image: "/image/Risna.png",
    objectPosition: "center 25%",
  },
];

export default function SpeakerPage() {
  return (
    <>
      <Navbar activePage="speaker" />

      <main>
        {/* Hero */}
        <section className="speaker-hero-banner" id="top">
          <div className="content-width speaker-hero-content">
            <p className="speaker-hero-tag">IC2EST 2027</p>

            <h1 className="speaker-hero-title">Conference Speakers</h1>

            <p className="speaker-hero-subtitle">
              Meet Our Distinguished Scholars and Invited Speakers
            </p>

            <nav className="speaker-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="breadcrumb-slash">/</span>
              <span>Speakers</span>
            </nav>
          </div>
        </section>

        {/* Intro */}
        <section className="speaker-intro-section">
          <div className="content-width speaker-intro-box">
            <p className="speaker-eyebrow">DISTINGUISHED SPEAKERS</p>

            <h2 className="speaker-section-heading">
              Meet Our Esteemed Speakers
            </h2>

            <span className="gold-accent-bar centered" aria-hidden="true" />

            <p className="speaker-intro-text">
              IC2EST 2027 brings together distinguished scholars, academic leaders,
              and international experts from different disciplines to share their
              knowledge, research, and perspectives on contemporary global challenges.
            </p>
          </div>
        </section>

        {/* Opening Speaker */}
        

        {/* Invited Speakers */}
        <section className="speaker-invited-section">
          <div className="content-width">
            <div className="speaker-section-header">
              <p className="speaker-eyebrow-blue">
                LEARN FROM DISTINGUISHED EXPERTS
              </p>

              <h2 className="speaker-section-heading">
                Invited Speakers
              </h2>

              <span className="gold-accent-bar centered" aria-hidden="true" />

              <p className="speaker-section-sub">
                Discover insights and perspectives from invited speakers
                representing leading academic institutions.
              </p>
            </div>

            <div className="invited-cards-grid">
              {invitedSpeakers.map((speaker) => (
                <article className="invited-card-item" key={speaker.name}>
                  <div className="invited-photo-wrapper">
                    <Image
                      src={speaker.image}
                      alt={`Portrait of ${speaker.name}`}
                      width={400}
                      height={290}
                      className="invited-photo-img"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: speaker.objectPosition || "center 25%",
                      }}
                    />
                  </div>

                  <div className="invited-card-body">
                    <span className="speaker-badge-gold">
                      {speaker.badge}
                    </span>

                    <h3 className="invited-card-name">{speaker.name}</h3>

                    <p className="invited-card-affiliation">
                      {speaker.affiliation}
                    </p>

                    <p className="invited-card-bio">{speaker.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="speaker-cta-section">
          <div className="content-width">
            <div className="speaker-cta-banner">
              <h2 className="speaker-cta-heading">
                Want to Present Your Research Alongside Our Speakers?
              </h2>

              <p className="speaker-cta-text">
                Submit your abstract and join academics, researchers, and industry
                leaders from across the globe. Take the stage at IC2EST and
                publish your findings.
              </p>

              <Link
                className="speaker-cta-button"
                href="/registration"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register &amp; Submit Paper
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <a className="back-to-top" href="#top" aria-label="Back to top">
        <span aria-hidden="true">⌃</span>
      </a>
    </>
  );
}
