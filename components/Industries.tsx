import Image from "next/image";

interface IndustryItem {
  label: React.ReactNode;
  alt: string;
  src: string;
  icon: React.ReactNode;
}

const ITEMS: IndustryItem[] = [
  {
    label: (
      <>
        Home
        <br />
        Healthcare
      </>
    ),
    alt: "Home healthcare caregiver with patient",
    src: "/industries/home-healthcare.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20s-7-4.5-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.5-7 9-7 9z" />
        <path d="M5.5 12.5h3l1.5-2.5 2 4 1.5-2h5" />
      </svg>
    ),
  },
  {
    label: (
      <>
        Business
        <br />
        Funding
      </>
    ),
    alt: "Business handshake representing funding partnership",
    src: "/industries/business-funding.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M14.5 9.3c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 1.9 0 2.6 5.4 1.4 5.4 4.1 0 1.2-1.2 2.1-2.8 2.1-1.2 0-2.3-.5-2.8-1.5M12 6.4v11.2" />
      </svg>
    ),
  },
  {
    label: "Landscaping",
    alt: "Landscaper mowing a lawn",
    src: "/industries/landscaping.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20c0-6 3.5-10.5 8-11 .5 5-3 10-8 11z" />
        <path d="M12 20c0-5-3-8.5-7-9 0 4.5 2.5 8.5 7 9zM12 20v-4" />
      </svg>
    ),
  },
  {
    label: (
      <>
        Income Tax
        <br />
        Clients
      </>
    ),
    alt: "Income tax forms and calculator",
    src: "/industries/income-tax.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M10 12h6M10 15.5h6M10 8.5h2" />
      </svg>
    ),
  },
  {
    label: (
      <>
        Car
        <br />
        Sales
      </>
    ),
    alt: "Car keys being handed over at a dealership",
    src: "/industries/car-sales.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 16v-3.2L6 8h12l2 4.8V16" />
        <path d="M4 16h16M6.5 16v2h2v-2M15.5 16v2h2v-2M7 12.6h10" />
      </svg>
    ),
  },
  {
    label: (
      <>
        Health
        <br />
        Insurance
      </>
    ),
    alt: "Couple at home covered by health insurance",
    src: "/industries/health-insurance.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5l6.5 2.5v5.5c0 4-2.8 7.4-6.5 8.5-3.7-1.1-6.5-4.5-6.5-8.5V6z" />
        <path d="M12 8.5v5M9.5 11h5" />
      </svg>
    ),
  },
  {
    label: (
      <>
        Life
        <br />
        Insurance
      </>
    ),
    alt: "Family walking on the beach at sunset",
    src: "/industries/life-insurance.jpg",
    icon: (
      <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="8" cy="8" r="2.3" />
        <circle cx="16" cy="8" r="2.3" />
        <path d="M4 18v-2.2A3 3 0 017 13h2a3 3 0 013 2.8V18M12 18v-2.2A3 3 0 0115 13h2a3 3 0 013 2.8V18" />
      </svg>
    ),
  },
];

export default function Industries() {
  return (
    <section className="industries" id="industries">
      <div className="wrap">
        <div className="section-head">
          <h2>Industries We Assist</h2>
        </div>
      </div>
      <div className="wrap">
        <div className="ind-grid">
          {ITEMS.map((item, i) => (
            <div className="ind" key={i}>
              <div className="ind-photo">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 620px) 50vw, (max-width: 1080px) 25vw, 14vw" />
                <span className="ind-badge">{item.icon}</span>
              </div>
              <div className="ind-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
