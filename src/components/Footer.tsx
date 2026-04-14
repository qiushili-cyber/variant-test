// Assets – replace with local files before production
const circleArrowSrc = 'https://www.figma.com/api/mcp/asset/34ce9312-0b4d-4755-9497-664ffb6fa142'
const localSearchLogoSrc = 'https://www.figma.com/api/mcp/asset/54ec9eb3-6852-442b-ba4d-cc4ecbf3f78d'
const facebookIconSrc = 'https://www.figma.com/api/mcp/asset/3cce4872-7f1b-485a-8dcd-69fc54a51ff4'
const twitterIconSrc = 'https://www.figma.com/api/mcp/asset/5c09c2ff-87bb-4ab0-8774-eff4895225d5'
const instagramIconSrc = 'https://www.figma.com/api/mcp/asset/7dd34b38-17fd-4a29-8d12-58266747ba3d'

const contactDetails = [
  '(07) 1252 5388',
  'info@ecohaven.com.au',
  'Gold Coast, Australia',
  'ABN: XX XXX XXX XXX',
]

const quickLinks = ['About Us', 'Gallery', 'Blog', 'Contact']
const services = ['Kitchen Cabinetry', 'Bathroom Vanities', 'Custom Storage', 'Commercial Fit-out']

export default function Footer() {
  return (
    <footer className="mx-[30px] mt-7 mb-7 bg-secondary rounded-card px-[220px] py-[100px] flex flex-col gap-[50px]">
      {/* CTA Headline */}
      <div className="flex items-center gap-[100px] w-full">
        <h2 className="font-urbanist font-bold text-[70px] text-primary leading-tight flex-1 whitespace-pre-line">
          {`Quality work, no fuss.\nBook your job today.`}
        </h2>
        <img src={circleArrowSrc} alt="" aria-hidden="true" className="size-[228px] shrink-0" />
      </div>

      {/* Bottom columns */}
      <div className="flex items-start justify-between w-full gap-[60px]">
        {/* Contact */}
        <div className="flex flex-col gap-10 flex-1">
          <span className="font-urbanist font-bold text-base leading-6 text-primary">
            Contact
          </span>
          <ul className="flex flex-col gap-[30px]">
            {contactDetails.map((detail) => (
              <li key={detail} className="font-urbanist font-normal text-base leading-[29px] text-white/93">
                {detail}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-10 flex-1">
          <span className="font-urbanist font-bold text-base leading-6 text-primary">
            Quick Links
          </span>
          <ul className="flex flex-col gap-[30px]">
            {quickLinks.map((link) => (
              <li key={link}>
                <a href="#" className="font-urbanist font-normal text-base leading-6 text-white hover:text-primary transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div className="flex flex-col gap-10 flex-1">
          <span className="font-urbanist font-bold text-base leading-6 text-primary whitespace-nowrap">
            Our Services
          </span>
          <ul className="flex flex-col gap-[30px]">
            {services.map((service) => (
              <li key={service}>
                <a href="#" className="font-urbanist font-normal text-base leading-6 text-white hover:text-primary transition-colors">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + badge + copyright */}
        <div className="flex flex-col items-end gap-10 shrink-0 w-[327px]">
          {/* Social icons */}
          <div className="flex items-center gap-[18px]">
            <a href="#" aria-label="Facebook">
              <img src={facebookIconSrc} alt="" className="size-[17px]" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src={twitterIconSrc} alt="" className="h-[16px] w-[17px]" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src={instagramIconSrc} alt="" className="w-[9px] h-[17px]" />
            </a>
          </div>

          {/* Powered by Localsearch */}
          <img src={localSearchLogoSrc} alt="Powered by Localsearch" className="h-[46px] w-auto" />

          {/* Copyright */}
          <p className="font-manrope font-normal text-base leading-[26px] text-white/80 whitespace-nowrap">
            Copyright © 2025 Prism. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
