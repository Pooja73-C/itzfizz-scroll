import HeroSection from '@/components/HeroSection'

export default function Home() {
  return (
    <>
      <div className="glow" />
      <HeroSection />
      <section className="h-[120vh] flex justify-center items-center bg-[#151515] text-2xl">
        <h2>Keep Scrolling</h2>
      </section>
    </>
  )
}
