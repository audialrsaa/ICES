import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const INVITED_SPEAKERS = [
  {
    name: "Dr. Intan Mutia, S.T., M.M.SI",
    affiliation: "Universitas Indraprasta PGRI (Unindra)",
    src: "/image/intan-mutia.png",
    initials: "IM",
  },
  {
    name: "Dr. Risna Saswati, M.Hum.",
    affiliation: "Universitas LIA",
    src: "/image/Risna.png",
    initials: "RS",
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function InvitedPortrait({ speaker }) {
  return (
    <div 
      className="invited-speaker-photo"
      style={{ width: "100%", marginBottom: "20px" }}
    >
      {speaker.src ? (
        <div style={{ position: "relative", width: "100%", aspectRatio: "4/5", overflow: "hidden", borderRadius: "8px" }}>
          <Image
            src={speaker.src}
            alt={`Portrait of ${speaker.name}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      ) : (
        <div
          className="invited-speaker-fallback"
          aria-label={`Placeholder portrait for ${speaker.name}`}
          style={{
            width: "100%",
            aspectRatio: "4/5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#e2e8f0",
            borderRadius: "8px",
            color: "#64748b",
            fontSize: "2rem",
            fontWeight: "bold"
          }}
        >
          <span>{speaker.initials}</span>
        </div>
      )}
    </div>
  );
}

function InvitedCard({ speaker }) {
  return (
    <article 
      className="invited-card" 
      style={{ 
        display: "flex", 
        flexDirection: "column", 
        height: "100%",
        textAlign: "center",
        padding: "24px",
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
      }}
    >
      <InvitedPortrait speaker={speaker} />
      
      <div className="invited-speaker-info" style={{ flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
        <h3 style={{ fontSize: "1.125rem", fontWeight: "700", color: "#1e293b", marginBottom: "8px", lineHeight: "1.4" }}>
          {speaker.name}
        </h3>
        <p style={{ fontSize: "0.875rem", color: "#64748b", margin: 0 }}>
          {speaker.affiliation}
        </p>
      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function SpeakersSection() {
  return (
    <section className="speakers-section section-pad" id="speakers">
      <div className="content-width">
        <div className="invited-heading">
          <SectionHeading
            title="Invited Speakers"
            description="Learn from distinguished academics sharing their knowledge and insights at IC2EST 2027."
          />
        </div>

        <div 
          className="invited-speakers" 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
            gap: "24px", 
            maxWidth: "800px", 
            margin: "0 auto" 
          }}
        >
          {INVITED_SPEAKERS.map((speaker) => (
            <InvitedCard key={speaker.name} speaker={speaker} />
          ))}
        </div>

        <div 
          style={{ 
            display: "flex", 
            justifyContent: "center", 
            marginTop: "48px", 
            width: "100%" 
          }}
        >
          <Link 
            className="button button-blue speaker-button" 
            href="/speaker"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px 32px",
              fontSize: "1rem",
              fontWeight: "600",
              textDecoration: "none",
              borderRadius: "8px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
              transition: "all 0.2s ease",
            }}
          >
            Explore All Conference Speakers &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}