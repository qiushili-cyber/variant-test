// Assets – replace with local files before production
const brand1Src = 'https://www.figma.com/api/mcp/asset/1b1b8fe7-c389-477c-96b9-65d34c2f3260'
const brand2Src = 'https://www.figma.com/api/mcp/asset/1aa267ca-741a-4e29-8086-6294a3be7b7e'
const brand3Src = 'https://www.figma.com/api/mcp/asset/d6193ae9-6cff-465e-9ea5-abf9494cb1ed'

const brands = [brand1Src, brand2Src, brand3Src, brand1Src, brand2Src, brand3Src]

export default function Brands() {
  return (
    <section className="mx-[30px] mt-7 bg-secondary rounded-card px-[220px] py-[50px] flex flex-col gap-[50px]">
      <h2 className="font-urbanist font-bold text-[45px] text-white leading-tight">
        Our Brands
      </h2>

      <div className="grid grid-cols-6 gap-[37px] w-full">
        {brands.map((src, i) => (
          <div
            key={i}
            className="bg-white/10 rounded-input h-[100px] flex items-center justify-center p-[10px]"
          >
            <img src={src} alt={`Brand ${i + 1}`} className="max-h-[50px] w-auto object-contain" />
          </div>
        ))}
      </div>
    </section>
  )
}
