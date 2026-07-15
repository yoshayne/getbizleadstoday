import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-media">
        <Image
          src="/hero.jpg"
          alt="Two business professionals reviewing lead results together"
          fill
          priority
          sizes="(max-width: 880px) 100vw, 60vw"
        />
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">We Are Your Marketing Source</p>
          <h1>
            <span className="lg">Get Leads</span>
            For Your Business
            <span className="gold">Within 48 Hours</span>
          </h1>
          <p>
            We deliver high-quality, real-time leads so you can focus on closing
            deals and growing your business.
          </p>
          <a className="btn-gold" href="#request">
            Get Started Today
            <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div />
      </div>
    </section>
  );
}
