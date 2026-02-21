'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const statsRef = useRef([])
  const visualRef = useRef(null)

  useEffect(() => {
    // Smooth scroll setup
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Intro timeline
    const intro = gsap.timeline()
    intro
      .from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
      })
      .from(subtitleRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8')
      .from(statsRef.current, {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.8')
      .from(visualRef.current, {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
      }, '-=1')

    // Scroll-driven animation
    gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    })
      .to(visualRef.current, {
        y: -200,
        scale: 1.15,
      })
      .to([titleRef.current, subtitleRef.current, ...statsRef.current], {
        y: -100,
        opacity: 0.6,
      }, 0)

    // Floating animation
    gsap.to(visualRef.current, {
      y: '+=15',
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    // Counter animations
    statsRef.current.forEach((stat) => {
      const counter = stat.querySelector('.counter')
      const target = +counter.dataset.target

      gsap.to(counter, {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 80%',
        },
        onUpdate: function() {
          counter.innerText = Math.ceil(this.targets()[0].innerText)
        }
      })
    })

    return () => {
      lenis.destroy()
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className="h-screen flex justify-between items-center px-[10%] relative z-10 max-md:flex-col max-md:text-center"
    >
      <div className="max-w-[550px]">
        <h1
          ref={titleRef}
          className="text-6xl leading-tight mb-5 tracking-[0.3em] font-bold max-md:text-4xl"
        >
          W E L C O M E<br />I T Z F I Z Z
        </h1>
        <p
          ref={subtitleRef}
          className="text-xl opacity-80 mb-10 max-md:text-base"
        >
          Designing immersive digital experiences powered by motion.
        </p>

        <div className="flex gap-10 max-md:justify-center">
          <div ref={(el) => (statsRef.current[0] = el)} className="stat">
            <h2 className="counter text-4xl font-bold" data-target="98">0</h2>
            <span className="text-sm opacity-70">% Client Satisfaction</span>
          </div>

          <div ref={(el) => (statsRef.current[1] = el)} className="stat">
            <h2 className="counter text-4xl font-bold" data-target="120">0</h2>
            <span className="text-sm opacity-70">Projects Delivered</span>
          </div>

          <div ref={(el) => (statsRef.current[2] = el)} className="stat">
            <h2 className="counter text-4xl font-bold" data-target="5">0</h2>
            <span className="text-sm opacity-70">Years Innovation</span>
          </div>
        </div>
      </div>

      <div ref={visualRef} className="will-change-transform max-md:mt-10">
        <Image
          src="https://images.unsplash.com/photo-1518770660439-4636190af475"
          alt="Hero Visual"
          width={450}
          height={600}
          className="rounded-3xl"
          priority
        />
      </div>
    </section>
  )
}
