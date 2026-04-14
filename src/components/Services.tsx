// Assets – replace with local files before production
const serviceImageSrc = 'https://www.figma.com/api/mcp/asset/d5c786ca-a6ea-4f30-a974-1fc0b918633b'
const arrowRightSrc = 'https://www.figma.com/api/mcp/asset/0d7f8e68-6023-4fff-b890-26bb337a5a11'

const MODULES = [
  { title: 'Module 1', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.', featured: true },
  { title: 'Module 2', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.', featured: false },
  { title: 'Module 3', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.', featured: false },
]

export default function Services() {
  return (
    <section className="mx-[26px] mt-7 bg-secondary rounded-card px-[220px] py-[100px] flex flex-col gap-[50px]">
      {/* Header row */}
      <div className="flex items-center justify-between w-full">
        <h2 className="font-urbanist font-bold text-[45px] text-white leading-tight">
          What We Do
        </h2>
        <a
          href="#"
          className="inline-flex items-center gap-[5px] h-[50px] px-[30px] rounded-pill bg-primary text-secondary-dark font-urbanist text-base leading-6 whitespace-nowrap hover:brightness-105 transition-all"
        >
          <img src={arrowRightSrc} alt="" className="size-[30px]" />
          View Our Services
        </a>
      </div>

      {/* Modules + image */}
      <div className="flex gap-[50px] items-stretch w-full">
        {/* Module cards */}
        <div className="flex flex-col gap-5 flex-1">
          {MODULES.map((mod) => (
            <div
              key={mod.title}
              className={`flex flex-col gap-5 p-[30px] rounded-card ${
                mod.featured ? 'bg-primary text-black' : 'bg-white/10 text-white'
              }`}
            >
              <h3 className="font-urbanist font-bold text-[30px] leading-[42px]">
                {mod.title}
              </h3>
              <p className="font-urbanist font-normal text-base leading-6">
                {mod.body}
              </p>
            </div>
          ))}
        </div>

        {/* Service image */}
        <div className="flex-1 min-h-0">
          <img
            src={serviceImageSrc}
            alt="Our services in action"
            className="w-full h-full object-cover rounded-card"
          />
        </div>
      </div>
    </section>
  )
}
