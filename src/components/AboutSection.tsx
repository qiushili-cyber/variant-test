// Assets – replace with local files before production
const cabinetryImageSrc = 'https://www.figma.com/api/mcp/asset/4817fa88-b5b8-4df8-bb61-e5a70ecffd24'
const arrowRightSrc = 'https://www.figma.com/api/mcp/asset/0d7f8e68-6023-4fff-b890-26bb337a5a11'

const HEADING = 'Cabinetry Builders in Broadbeach Waters'
const BODY =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'

function AboutCTA() {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-[5px] h-[50px] px-[30px] rounded-pill bg-primary text-secondary-dark font-urbanist text-base leading-6 whitespace-nowrap hover:brightness-105 transition-all"
    >
      <img src={arrowRightSrc} alt="" className="size-[30px]" />
      About Us
    </a>
  )
}

export default function AboutSection() {
  return (
    <div className="flex flex-col gap-7 mt-7 mx-[29px]">
      {/* Row 1: Image left + Text right + Callout card overlapping */}
      <section className="relative bg-white rounded-card px-[220px] py-[100px] flex items-center gap-[50px]">
        {/* Image */}
        <img
          src={cabinetryImageSrc}
          alt="Cabinetry work"
          className="w-[568px] h-[490px] object-cover rounded-card shrink-0"
        />

        {/* Text */}
        <div className="flex flex-col gap-[47px] w-[500px]">
          <h2 className="font-urbanist font-bold text-[45px] leading-tight text-black">
            {HEADING}
          </h2>
          <p className="font-urbanist font-normal text-base leading-6 text-body-text">
            {BODY}
          </p>
          <AboutCTA />
        </div>

        {/* Callout card – positioned over the gap between sections */}
        <div className="absolute -bottom-[80px] left-[246px] bg-primary rounded-card p-10 w-[404px] z-10">
          <p className="font-urbanist font-bold text-[30px] leading-[42px] text-black text-center">
            Variant designed with the community in mind.
          </p>
        </div>
      </section>

      {/* Spacer for the overlapping callout card */}
      <div className="h-[80px]" aria-hidden="true" />

      {/* Row 2: Text left + Image right (mirrored) */}
      <section className="bg-white rounded-card px-[220px] py-[100px] flex items-center gap-[50px]">
        {/* Text */}
        <div className="flex flex-col gap-[47px] w-[500px]">
          <h2 className="font-urbanist font-bold text-[45px] leading-tight text-black">
            {HEADING}
          </h2>
          <p className="font-urbanist font-normal text-base leading-6 text-body-text">
            {BODY}
          </p>
          <AboutCTA />
        </div>

        {/* Image */}
        <img
          src={cabinetryImageSrc}
          alt="Cabinetry work"
          className="w-[568px] h-[490px] object-cover rounded-card shrink-0"
        />
      </section>
    </div>
  )
}
