// Asset: Variant logo (Figma MCP asset – replace with local asset before production)
const logoSrc =
  'https://www.figma.com/api/mcp/asset/4b60fef5-ba34-476e-a900-55a33f8fa9ed'
const phoneIconSrc =
  'https://www.figma.com/api/mcp/asset/2e868695-1fb6-4e10-b79b-a91b0ea931c5'

const navLinks = [
  { label: 'Services', hasDropdown: true },
  { label: 'Locations', hasDropdown: true },
  { label: 'Dynamic', hasDropdown: true },
  { label: 'Blog' },
  { label: 'Gallery' },
  { label: 'Faq' },
  { label: 'Who We Are' },
  { label: 'Contact' },
]

function ChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path d="M1 1L5 5L9 1" stroke="#0d1519" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Navbar() {
  return (
    <header className="relative flex items-center justify-between px-[245px] py-[47px]">
      {/* Logo */}
      <a href="/" aria-label="Variant home">
        <img src={logoSrc} alt="Variant logo" className="h-[73px] w-auto" />
      </a>

      {/* Nav pill */}
      <nav
        className="flex items-center gap-5 px-[30px] py-5 rounded-pill bg-white/80 backdrop-blur-[8.7px] border border-grey"
        aria-label="Main navigation"
      >
        {navLinks.map(({ label, hasDropdown }) => (
          <a
            key={label}
            href="#"
            className="flex items-center gap-[10px] text-black font-urbanist text-base leading-[26px] whitespace-nowrap hover:opacity-70 transition-opacity"
          >
            {label}
            {hasDropdown && <ChevronDown />}
          </a>
        ))}
      </nav>

      {/* CTA phone button */}
      <a
        href="tel:0404040404"
        className="flex items-center gap-[5px] h-[50px] px-[30px] rounded-pill bg-primary text-secondary-dark font-urbanist text-base leading-6 whitespace-nowrap hover:brightness-105 transition-all"
      >
        <img src={phoneIconSrc} alt="" className="size-[30px]" />
        0404 040 404
      </a>
    </header>
  )
}
