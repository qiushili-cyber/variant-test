// Assets – replace with local files before production
const heroBgSrc = 'https://www.figma.com/api/mcp/asset/7f8dec61-dd9c-45a0-9f75-2fe0e2cc9162'
const arrowRightSrc = 'https://www.figma.com/api/mcp/asset/7e472936-9761-41bf-80a0-5108a710937d'
const googleBadgeSrc = 'https://www.figma.com/api/mcp/asset/021e18f8-2b3f-4f4e-910b-fd062a6db227'

const bulletPoints = [
  'Knowledgable team with extensive industry experience',
  'Custom-designed cabinetry solutions for every space',
  'A clear and transparent process from beginning to end',
]

export default function Hero() {
  return (
    <section className="mx-[29px] rounded-card overflow-hidden relative h-[967px]">
      {/* Background image + overlay */}
      <img
        src={heroBgSrc}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      {/* Hero content */}
      <div className="relative z-10 flex items-start justify-between h-full px-[220px] py-[297px]">
        {/* Left: headline + bullets + badge */}
        <div className="flex flex-col gap-10 w-[669px]">
          <h1 className="font-urbanist font-bold text-[70px] leading-tight text-white">
            Cabinetry Builders in Broadbeach Waters
          </h1>

          <ul className="flex flex-col gap-5" aria-label="Key features">
            {bulletPoints.map((point) => (
              <li key={point} className="flex items-center gap-[15px]">
                <img src={arrowRightSrc} alt="" className="size-[25px] shrink-0" />
                <span className="font-urbanist font-normal text-[20px] leading-[35px] text-white whitespace-nowrap">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <img
            src={googleBadgeSrc}
            alt="Google rating badge"
            className="w-[180px] h-[101px] object-cover rounded-[10px]"
          />
        </div>

        {/* Right: Free quote form */}
        <QuoteForm />
      </div>
    </section>
  )
}

function QuoteForm() {
  return (
    <div className="bg-secondary flex flex-col gap-[15px] p-10 rounded-card w-[480px]">
      <h2 className="font-urbanist font-bold text-[30px] leading-[42px] text-white whitespace-nowrap">
        Get a FREE Quote
      </h2>

      {/* Name */}
      <input
        type="text"
        placeholder="Name"
        className="bg-white/10 h-[51px] px-5 rounded-input text-base text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-primary/60 w-full"
      />

      {/* Phone + Email row */}
      <div className="flex gap-[15px]">
        <input
          type="tel"
          placeholder="Phone"
          className="bg-white/10 h-[51px] px-5 rounded-input text-base text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-primary/60 flex-1"
        />
        <input
          type="email"
          placeholder="Email"
          className="bg-white/10 h-[51px] px-5 rounded-input text-base text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-primary/60 flex-1"
        />
      </div>

      {/* Message */}
      <textarea
        placeholder="Message"
        rows={4}
        className="bg-white/10 p-5 rounded-input text-base text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-primary/60 resize-none w-full"
      />

      {/* Submit */}
      <button
        type="submit"
        className="h-[50px] px-5 rounded-pill bg-primary text-secondary-dark font-urbanist text-base leading-6 w-[222px] hover:brightness-105 transition-all"
      >
        Send
      </button>
    </div>
  )
}
