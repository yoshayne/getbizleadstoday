import Image from "next/image";

export default function TrustBar() {
  return (
    <section className="trust">
      <div className="trust-media">
        <Image
          src="/industries/headset-agent.jpg"
          alt="Lead specialist ready to take your call"
          fill
          sizes="230px"
        />
      </div>
      <div className="trust-inner">
        <div className="trust-item">
          <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="13" r="7.5" />
            <circle cx="11" cy="13" r="3.6" />
            <path d="M13.6 10.4L20 4M17 4h3v3" />
          </svg>
          <div>
            <div className="trust-t">Quality Leads</div>
            <div className="trust-d">Real, targeted leads that convert.</div>
          </div>
        </div>

        <div className="trust-item">
          <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13.5 2.5L5 13.5h6L10.5 21.5 19 10.5h-6l.5-8z" />
          </svg>
          <div>
            <div className="trust-t">Fast Delivery</div>
            <div className="trust-d">High-quality leads delivered within 48 hours.</div>
          </div>
        </div>

        <div className="trust-item">
          <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="8" r="2.6" />
            <circle cx="16.5" cy="9" r="2.1" />
            <path d="M3.5 18v-2.2A3.3 3.3 0 017 12.8h4a3.3 3.3 0 013.5 3v2.2M15.5 13h1.6a3.2 3.2 0 013.4 3v2" />
          </svg>
          <div>
            <div className="trust-t">Focus on Growth</div>
            <div className="trust-d">We handle the leads so you can close more deals.</div>
          </div>
        </div>

        <div />
      </div>
    </section>
  );
}
