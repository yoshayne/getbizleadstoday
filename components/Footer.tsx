export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="brand">
          <span className="brand-mark">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M20 7c-3.5-1.6-8-.9-8.6 2.6-.6 3.7 4.6 4.2 7.2 5.4 3 1.4 3.6 5.4-.4 6.8-2.8 1-5.9.2-7.4-1.1"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M14 24V10h3.6c4.4 0 7.4 2.6 7.4 7s-3 7-7.4 7H14z"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            <span className="brand-name" style={{ fontSize: "17px" }}>
              SIMPLY DEVINE
            </span>
            <span className="brand-sub" style={{ display: "block", fontSize: "9px" }}>
              ENTERPRISES
            </span>
            <span className="brand-tag" style={{ display: "block" }}>
              WE ARE YOUR MARKETING SOURCE
            </span>
          </span>
        </div>

        <p>
          Simply Devine Enterprises is your trusted partner for high-quality lead
          generation solutions. Let us help you grow your business.
        </p>

        <div className="foot-contact">
          <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.2 3.5h3l1.5 3.8-1.9 1.4a11 11 0 005.5 5.5l1.4-1.9 3.8 1.5v3a1.6 1.6 0 01-1.8 1.6A15.5 15.5 0 014.6 5.3 1.6 1.6 0 016.2 3.5z" />
          </svg>
          <div>
            <div className="foot-phone">(803) 719-3198</div>
            <div className="foot-mail">support@simplydevineenterprises.com</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
