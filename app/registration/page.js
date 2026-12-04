
import Image from "next/image";
import Icon from "../../components/home/Icon";
import "./registration.css";

const registrationLinks = [
  {
    label: "Download Word Template (.Doc)",
    href: "https://drive.google.com/drive/folders/1af3_iy4oagPgIVf41lyPGN64A9JSjy1Z",
    icon: "bookOpen",
  },
  {
    label: "Presenter",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScDmt5klHI7-7pRl5yG7sGf-CiSOCTI1XFJP8TQRe6IKwLsA/viewform",
    icon: "paper",
  },
  {
    label: "Participant",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScWDyDFHxueDFHxueFDoRbnYKXXrvmZogfCLI_HdaedcKuuECWtmAw/viewform?usp=dialog",
    icon: "people",
  },
];

export const metadata = {
  title: "User Registration | IC2EST 2027",
  description: "Register as a presenter or participant for IC2EST 2027.",
};

export default function RegistrationPage() {
  return (
    <div className="registration-page">
      <main>
        <div className="registration-banner" aria-label="IC2EST 2027 conference banner" />

        <section className="registration-content" aria-labelledby="registration-title">
          <div className="registration-logo">
            <Image
              src="/image/logoices.png"
              alt="IC2EST 2027"
              width={180}
              height={180}
              priority
              className="registration-logo-image"
            />
          </div>

          <div className="registration-inner">
            <h1 id="registration-title">User Registration</h1>
            <hr className="registration-divider" />

            <div className="registration-actions">
              {registrationLinks.map((item) => (
                <a
                  className="registration-button"
                  href={item.href}
                  key={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="registration-button-icon">
                    <Icon name={item.icon} width={26} height={26} />
                  </span>
                  <span className="registration-button-label">{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
