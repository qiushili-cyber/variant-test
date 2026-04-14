// Asset: Google reviews screenshot – replace with local file before production
const reviewsImageSrc = 'https://www.figma.com/api/mcp/asset/06e4965e-6a1d-4143-9779-5e3cec4840c5'

export default function Testimonials() {
  return (
    <section className="mx-[26px] mt-7 bg-mid-grey rounded-card px-[220px] py-[100px] flex flex-col gap-[50px] items-center">
      <h2 className="font-urbanist font-bold text-[45px] text-black text-center leading-tight w-full">
        What Our Clients Say
      </h2>

      <img
        src={reviewsImageSrc}
        alt="Google reviews from our clients"
        className="w-full max-w-[1447px] object-cover rounded-[10px]"
      />

      {/* Google CTA */}
      <a
        href="#"
        className="self-end inline-flex items-center h-[50px] px-[30px] rounded-pill bg-primary text-secondary-dark font-urbanist text-base leading-6 whitespace-nowrap hover:brightness-105 transition-all"
      >
        Review us on Google
      </a>
    </section>
  )
}
