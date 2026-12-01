'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Masked text reveal (Exoape style)
      gsap.fromTo(
        '.para p span',
        { y: '100%', rotate: 6, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.1,
          delay: 0.15,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.headings h1 span',
        { y: '100%', rotate: 8, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.7,
          stagger: 0.14,
          delay: 0.35,
          ease: 'power4.out',
        }
      );

      // Exoape-style long 3D scroll parallax
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        '.picture img',
        {
          opacity: 0.65,
          yPercent: 15,
          ease: 'none',
        },
        0
      );

      tl.to(
        '.heroTextContainer',
        {
          yPercent: -35,
          ease: 'none',
        },
        0
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-[200vh] overflow-hidden bg-black text-white"
    >
      {/* Full-bleed Tall Portrait Image (Exoape style) */}
      <div className="picture w-full h-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/hero_bg.webp"
          alt="Sagar Gupta"
          className="w-full h-[270vh] object-cover object-center will-change-transform"
        />
      </div>

      {/* Text Layer */}
      <div className="absolute w-full top-0 left-0">
        <div className="heroTextContainer text-white mx-auto h-full px-6 sm:px-24 lg:px-32 will-change-transform">
          <div className="para mt-[14rem] sm:mt-[24rem] space-y-1">
            {[
              'मेरी कहानी का हर पन्ना, शिवा bhaiya के नाम,',
              'Certified Digital Marketing Manager turning ad spend',
              'into high-converting campaigns, scalable user acquisition,',
              'and measurable growth — with full Shiva bhaiya blessings.',
            ].map((item) => (
              <p
                key={item}
                className="font-light overflow-hidden text-lg sm:text-2xl leading-relaxed text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                <span className="block origin-left">{item}</span>
              </p>
            ))}
          </div>

          <div className="headings mt-10 sm:mt-28">
            {['Sagar', 'Gupta'].map((item) => (
              <h1
                key={item}
                className="font-display text-6xl sm:text-[10rem] lg:text-[13.5rem] font-bold tracking-tighter leading-[0.95] overflow-hidden drop-shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
              >
                <span className="block origin-left">{item}</span>
              </h1>
            ))}
          </div>

          <div className="mt-16 sm:mt-28">
            <p className="font-light text-base sm:text-2xl sm:w-[42%] leading-relaxed text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              Certified Digital Marketing Manager specializing in Performance
              Marketing, Paid Media, ROI Optimization &amp; Brand Growth. 5 minute
              bolke 2 ghante wait karwana ho ya campaign scale karna ho — sab kuch
              Shiva bhaiya ke naam.
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mt-8 sm:mt-20">
              <a
                className="border-b pb-1 text-base sm:text-lg border-white inline-block text-white hover:opacity-80 transition-opacity"
                href="#hero"
              >
                Certified Digital Marketing Manager
              </a>

              <div className="flex gap-14 sm:gap-28 text-sm">
                <div className="space-y-2.5">
                  {[
                    'Performance Marketing',
                    'Paid Media & ROI',
                    'App & Lead Growth',
                    'Brand Strategy',
                  ].map((item) => (
                    <span key={item} className="block opacity-90">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="space-y-2.5">
                  {[
                    'Sagar Gupta',
                    'Shiva Bhaiya Approved',
                    'New Delhi, India',
                  ].map((item) => (
                    <span key={item} className="block opacity-90">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
