import React from 'react'
import './App.css';
import hero from './assets/hero.png';
import image1 from './assets/image1.png';
import image2 from './assets/image2.png';
import image3 from './assets/image3.png';
import coffee from './assets/coffee.png';
import bghero from './assets/bghero.png';
import bgmenu from './assets/bgmenu.png';
import bgabout from './assets/bgabout.png';
import bgreview from './assets/bgreview.png';
import bgfooter from './assets/bgfooter.png';
import coffeeBeansSpoon from './assets/coffee beans spoon.png';
import { useState } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(TextPlugin, ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroHeading = useRef(null);
  const heroPara = useRef(null);
  const heroImage = useRef(null);
  const menuSection = useRef(null);
  const menuCards = useRef([]);
  const aboutImage = useRef(null);
  const reviewImage = useRef(null);
  const promotionSection = useRef(null);
  const promotionCards = useRef([]);

  useEffect(() => {
    // ===== TEXT LOOP TIMELINE =====
    const textTl = gsap.timeline({
      repeat: -1,          // infinite loop
      repeatDelay: 1.5,    // thora gap between loops
    });

    textTl
      .set(heroHeading.current, { text: "" })
      .set(heroPara.current, { text: "" })

      // Heading typing
      .to(heroHeading.current, {
        text: "Discover an exquisite taste in every sip!",
        duration: 2.5,
        ease: "none",
      })

      // Paragraph typing
      .to(
        heroPara.current,
        {
          text:
            "Our coffee is not just a drink, but an art. We invite you on a unique culinary journey, where every sip is a meeting with the perfect taste.",
          duration: 3,
          ease: "none",
        },
        "+=0.3"
      )

      // Small pause
      .to({}, { duration: 2 });

    // ===== IMAGE FLOATING LOOP =====
    gsap.fromTo(
      heroImage.current,
      {
        y: 0,
        rotation: 0,
      },
      {
        y: -40,
        rotation: 3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      menuSection.current,
      {
        y: 100,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: menuSection.current,
          start: "top 75%",   // jab scroll karke yahan aaye
          toggleActions: "play none none none",
        },
      }
    );

    // ===== MENU CARDS STAGGER =====
    gsap.fromTo(
      menuCards.current,
      {
        y: 60,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        stagger: 0.25,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: menuSection.current,
          start: "top 85%",
        },
      }
    );
    gsap.fromTo(
      aboutImage.current,
      {
        y: 0,
        rotation: 0,
      },
      {
        y: -40,
        rotation: 3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      }
    );

    gsap.fromTo(
      reviewImage.current,
      {
        y: 0,
        rotation: 0,
      },
      {
        y: -40,
        rotation: 3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      }
    );
    gsap.fromTo(
      promotionSection.current,
      {
        y: 100,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: promotionSection.current,
          start: "top 75%",   // jab scroll karke yahan aaye
          toggleActions: "play none none none",
        },
      }
    );

    // ===== MENU CARDS STAGGER =====
    gsap.fromTo(
      promotionCards.current,
      {
        y: 60,
        autoAlpha: 0,
      },
      {
        y: 0,
        autoAlpha: 1,
        duration: 1,
        stagger: 0.25,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: promotionSection.current,
          start: "top 85%",
        },
      }
    );

  }, []);

  return (
    <>

      {/* navbar */}
      <nav className="bg-[#302019] fixed w-full z-20 top-0 start-0">
        <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a href="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <span className="self-center text-[#C1AF98] sm:text-3xl md:text-3xl text-heading font-semibold whitespace-nowrap">BODR☕︎N</span>
          </a>
          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button type="button" className="text-white bg-[#5A9C95] text-md hover:bg-[#42756f] box-border border rounded-full border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 px-4 py-2 focus:outline-none duration-300 transition-transform hover:translate-y-1 hover:scale-105">Place an order</button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm rounded md:hidden hover:bg-neutral-secondary-soft focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#C1AF98"
              >
                <path strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
              </svg>
            </button>

          </div>
          <div
            className={`items-center justify-between bg-[#ffffff15] py-1 rounded-2xl px-5 w-full md:flex md:w-auto md:order-1 ${menuOpen ? "flex" : "hidden"} md:flex`}>
            <ul className="flex flex-col p-4 md:p-0 mt-4  font-medium bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
              <li>
                <a href="#" className="block p-2 text-lg text-[#ffe0b1] bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Home</a>
              </li>
              <li>
                <a href="#menu" className="block p-2 text-lg text-[#C9A97A] hover:text-[#ffe0b1] text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Menu</a>
              </li>
              <li>
                <a href="#about" className="block p-2 text-lg text-[#C9A97A] hover:text-[#ffe0b1] text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">About</a>
              </li>
              <li>
                <a href="#review" className="block p-2 text-lg text-[#C9A97A] hover:text-[#ffe0b1] text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Reviews</a>
              </li>
              <li>
                <a href="#promotions" className="block py-2 px-3 text-lg text-[#C9A97A] hover:text-[#ffe0b1] text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Promotions</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* hero */}
      <section className="relative text-gray-600 body-font overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              `url(${bghero})`,
          }}
        ></div>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#2b1d16]/70"></div>

        {/* Content */}
        <div className="relative z-10 container max-w-7xl mx-auto flex px-5 py-20 md:flex-row flex-col items-center">

          <div className="lg:grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
            <h1 ref={heroHeading} className="title-font sm:text-6xl text-5xl mb-4 font-medium text-[#bd976f]">
              Discover an
              <br className="hidden lg:inline-block" />
              exquisite taste in
              <br className="hidden lg:inline-block" />
              every sip!
            </h1>

            <p ref={heroPara} className="mb-8 leading-relaxed text-xl text-[#806d59]">
              Our coffee is not just a drink, but an art. We invite you on a unique culinary journey,
              where every sip is a meeting with the perfect taste.
            </p>

            <div className="flex justify-center">
              <button className="inline-flex text-white bg-[#5A9C95] text-md hover:bg-[#42756f] border-0 py-2 px-15 focus:outline-none rounded-full text-lg duration-300 transition-transform hover:-translate-y-1 hover:scale-105">
                Choose coffee
              </button>
            </div>
          </div>

          <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
            <img
              ref={heroImage}
              className="coffecup object-cover object-center drop-shadow-[0_20px_20px_#5E4938] duration-300 transition-transform hover:-translate-y-1 hover:scale-115"
              alt="hero"
              src={hero}
            />
          </div>

        </div>
      </section>


      {/* menu */}
      <section ref={menuSection} id='menu' className="relative text-[#A8967E] py-18 overflow-hidden">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              `url(${bgmenu})`,
          }}
        ></div>

        {/* Optional dark overlay (recommended for contrast) */}
        <div className="absolute inset-0 bg-[#2b1d16]/70"></div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-5">

          {/* Cards */}
          <div className="flex flex-wrap justify-center gap-6">

            {/* Cappuccino */}
            <div ref={(el) => (menuCards.current[0] = el)} className="w-full mt-24 sm:w-1/2 lg:w-1/4">
              <div className="bg-[#ffffff15] hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:translate-y-1 hover:scale-105 rounded-2xl p-6 text-center relative">

                <span className="absolute top-4 right-4 bg-white text-black text-xs font-semibold px-2 py-1 rounded">
                  4.9 ⭐
                </span>

                <img
                  src={image1}
                  alt="Cappuccino"
                  className="mx-auto -mt-30 mb-4 h-30 transition-transform hover:translate-y-1 hover:scale-105"
                />

                <div className="mx-auto -mt-20 mb-4 bg-[#806d59] h-20 w-22 rounded"></div>

                <h2 className="text-2xl font-semibold mb-1">Cappuccino</h2>
                <p className="text-sm mb-4">
                  20% espresso, 40% milk foam,<br />
                  40% milk
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold">120 ₽.</span>
                  <button className="bg-[#6bb6b1] text-black w-9 h-9 rounded-full text-xl font-bold">
                    +
                  </button>
                </div>

              </div>
            </div>

            {/* Latte */}
            <div ref={(el) => (menuCards.current[1] = el)} className="w-full mt-24 sm:w-1/2 lg:w-1/4">
              <div className="bg-[#ffffff15] hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:translate-y-1 hover:scale-105 rounded-2xl p-6 text-center relative">

                <span className="absolute top-4 right-4 bg-white text-black text-xs font-semibold px-2 py-1 rounded">
                  5.0 ⭐
                </span>

                <img
                  src={image2}
                  alt="Latte"
                  className="mx-auto -mt-30 mb-4 h-30 transition-transform hover:translate-y-1 hover:scale-105"
                />

                <div className="mx-auto -mt-20 mb-4 bg-[#806d59] h-20 w-22 rounded"></div>

                <h2 className="text-2xl font-semibold mb-1">Latte</h2>
                <p className="text-sm mb-4">
                  30% espresso,<br />
                  70% milk
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold">140 ₽.</span>
                  <button className="bg-[#6bb6b1] text-black w-9 h-9 rounded-full text-xl font-bold">
                    +
                  </button>
                </div>

              </div>
            </div>

            {/* Mocha */}
            <div ref={(el) => (menuCards.current[2] = el)} className="w-full mt-24 sm:w-1/2 lg:w-1/4">
              <div className="bg-[#ffffff15] hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:translate-y-1 hover:scale-105 rounded-2xl p-6 text-center relative">

                <span className="absolute top-4 right-4 bg-white text-black text-xs font-semibold px-2 py-1 rounded">
                  4.7 ⭐
                </span>

                <img
                  src={image3}
                  alt="Mocha"
                  className="mx-auto -mt-30 mb-4 h-30 transition-transform hover:translate-y-1 hover:scale-105"
                />

                <div className="mx-auto -mt-20 mb-4 bg-[#806d59] h-20 w-22 rounded"></div>

                <h2 className="text-2xl font-semibold mb-1">Mocha</h2>
                <p className="text-sm mb-4">
                  20% espresso, 50% milk,<br />
                  30% chocolate syrup
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold">140 ₽.</span>
                  <button className="bg-[#6bb6b1] hover:bg-[#42756f] text-black w-9 h-9 rounded-full text-xl font-bold">
                    +
                  </button>
                </div>

              </div>
            </div>

          </div>

          {/* View Menu */}
          <div className="text-center mt-10">
            <a href="#" className="text-md hover:font-bold underline">
              View full menu
            </a>
          </div>

        </div>
      </section>


      {/* about */}
      <section id='about' className="relative py-18 text-[#A8967E] overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              `url(${bgabout})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-[#2b1d16]/80"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* Title */}
          <h2 className="text-center text-3xl font-semibold mb-16 text-[#bd976f]">
            BODRIN IS
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

            {/* Left Features */}
            <div className="space-y-12 lg:text-right">
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#bd976f]">
                  High quality beans
                </h3>
                <p className="text-lg text-[#806d59]">
                  Our passion for coffee begins with selecting the best beans.
                  We carefully monitor every stage so that every cup brings you exceptional quality and pleasure.
                  With us, you do not just drink coffee - you immerse yourself in an amazing world of unforgettable flavors.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#bd976f]">
                  Cozy Atmosphere
                </h3>
                <p className="text-lg text-[#806d59]">
                  Our cozy space is filled with warmth, care, and attentive service.
                  Here you can relax, enjoy delicious coffee, and immerse yourself in pleasant conversations.
                </p>
              </div>
            </div>

            {/* Center Cup */}
            <div className="flex flex-col items-center">
              <img
                ref={aboutImage}
                src={coffee}   // coffee cup image
                alt="Bodrin Coffee"
                className="w-70 drop-shadow-[0_20px_20px_#5E4938] duration-300 transition-transform hover:-translate-y-1 hover:scale-105 mb-6"
              />

              <button className="bg-[#5A9C95] text-white mt-2 px-10 py-3 rounded-full text-lg font-medium hover:bg-[#42756f] transition-transform hover:translate-y-1 hover:scale-105">
                Order
              </button>
            </div>

            {/* Right Features */}
            <div className="space-y-12 text-left">
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#bd976f]">
                  Individual approach to every guest
                </h3>
                <p className="text-lg text-[#806d59]">
                  We prepare coffee that reflects your preferences, creating unique drinks especially for you.
                  With us, coffee is not just a drink, but a personalized experience that becomes a real event.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-2 text-[#bd976f]">
                  Professional team of baristas
                </h3>
                <p className="text-lg text-[#806d59]">
                  Our baristas have extensive experience in the art of coffee preparation and are always ready to demonstrate their excellent skills to you.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* review */}
      <section id='review' className="relative py-18 text-[#A8967E] overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              `url(${bgreview})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-[#2b1d16]/80"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6">

          <div className="duration-300 transition-transform hover:-translate-y-1 hover:scale-95 bg-[#ffffff15] backdrop-blur-md rounded-3xl px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left Text */}
            <div>
              <h2 className="text-2xl lg:text-3xl font-semibold text-[#bd976f] mb-6">
                Discover the coffee that perfectly suits your taste, lifestyle, and every moment of your day
              </h2>

              <button className="bg-[#5A9C95] text-white px-8 py-3 rounded-full text-lg hover:bg-[#42756f] transition-transform hover:translate-y-1 hover:scale-105">
                See what others love - then find yours
              </button>
            </div>

            {/* Right Image */}
            <img
              ref={reviewImage}
              src={coffeeBeansSpoon}
              alt="Coffee beans"
              className="w-64 drop-shadow-[0_20px_20px_#5E4938] duration-300 transition-transform hover:-translate-y-1 hover:scale-110"
            />

          </div>

        </div>
      </section>

      {/* promotions */}
      <section
        ref={promotionSection}
        id="promotions"
        className="relative py-18 text-[#A8967E] overflow-hidden"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              `url(${bgmenu})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-[#2b1d16]/80"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6">

          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-semibold text-[#bd976f] mb-4">
              Special Promotions
            </h2>
            <p className="text-lg text-[#806d59] max-w-2xl mx-auto">
              Enjoy exclusive offers crafted to make your coffee moments even more special.
              Limited-time deals you would not want to miss.
            </p>
          </div>

          {/* Promotion Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div ref={(el) => (promotionCards.current[0] = el)}>
              <div className="bg-[#ffffff15] backdrop-blur-md rounded-2xl p-8 hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:-translate-y-1 hover:scale-105">
                <h3 className="text-2xl font-semibold text-[#bd976f] mb-3">
                  Morning Coffee Deal
                </h3>
                <p className="text-[#806d59] mb-6">
                  Get <span className="text-[#ffe0b1] font-semibold">20% off</span> on all hot coffees
                  every morning from 8 AM to 11 AM.
                </p>
                <button className="bg-[#5A9C95] text-white px-6 py-2 rounded-full hover:bg-[#42756f] transition-transform hover:-translate-y-1 hover:scale-105">
                  Order Now
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div ref={(el) => (promotionCards.current[1] = el)}>
              <div className="bg-[#ffffff15] backdrop-blur-md rounded-2xl p-8 hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:-translate-y-1 hover:scale-105">
                <h3 className="text-2xl font-semibold text-[#bd976f] mb-3">
                  Buy 1 Get 1 Free
                </h3>
                <p className="text-[#806d59] mb-6">
                  Buy any medium coffee and get another one
                  <span className="text-[#ffe0b1] font-semibold"> absolutely free</span>.
                </p>
                <button className="bg-[#5A9C95] text-white px-6 py-2 rounded-full hover:bg-[#42756f] transition-transform hover:-translate-y-1 hover:scale-105">
                  Grab the Deal
                </button>
              </div>

            </div>

            {/* Card 3 */}
            <div ref={(el) => (promotionCards.current[2] = el)}>
              <div className="bg-[#ffffff15] backdrop-blur-md rounded-2xl p-8 hover:shadow-[0_5px_10px_#5E4938] transition-transform hover:-translate-y-1 hover:scale-105">
                <h3 className="text-2xl font-semibold text-[#bd976f] mb-3">
                  Loyalty Reward
                </h3>
                <p className="text-[#806d59] mb-6">
                  Collect 5 orders and enjoy your
                  <span className="text-[#ffe0b1] font-semibold"> 6th coffee on us</span>.
                </p>
                <button className="bg-[#5A9C95] text-white px-6 py-2 rounded-full hover:bg-[#42756f] transition-transform hover:-translate-y-1 hover:scale-105">
                  Join Loyalty
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      <footer className="relative text-[#A8967E] overflow-hidden">

        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-100"
          style={{
            backgroundImage:
              `url(${bgfooter})`,
          }}
        ></div>
        <div className="absolute inset-0 bg-[#2b1d16]/90"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-5">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

            {/* Brand */}
            <div>
              <h2 className="text-3xl font-semibold text-[#C1AF98] mb-4">
                BODR☕︎N
              </h2>
              <p className=" text-sm leading-relaxed">
                BODRIN is more than coffee.
                It is a journey of taste, quality, and unforgettable moments in every cup.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-[#bd976f] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[#ffe0b1]">Home</a></li>
                <li><a href="#menu" className="hover:text-[#ffe0b1]">Menu</a></li>
                <li><a href="#promotions" className="hover:text-[#ffe0b1]">Promotions</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold text-[#bd976f] mb-4">
                Support
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:text-[#ffe0b1]">About Us</a></li>
                <li><a href="#review" className="hover:text-[#ffe0b1]">Reviews</a></li>
                <li><a href="#contact" className="hover:text-[#ffe0b1]">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 id='contact' className="text-lg font-semibold text-[#bd976f] mb-4">
                Contact Us
              </h3>
              <p className="text-sm mb-2">
                📍 Karachi, Pakistan
              </p>
              <p className="text-sm mb-3 flex items-center gap-2">
                <span className="text-lg">🔗</span>
                <a
                  href="https://www.linkedin.com/in/ishkmaheen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ffe0b1] transition"
                >
                  linkedin.com/in/ishkmaheen
                </a>
              </p>

              <p className="text-sm mb-4 flex items-center gap-2">
                <span className="text-lg">✉️</span>
                <a
                  href="mailto:maheenrashidsheikh@gmail.com"
                  className="hover:text-[#ffe0b1] transition"
                >
                  maheenrashidsheikh@gmail.com
                </a>
              </p>
            </div>

          </div>

          {/* Bottom */}
          <div className="border-t border-[#ffffff20] mt-16 pt-6 text-center text-md text-[#806d59]">
            © {new Date().getFullYear()} BODRIN Coffee. All rights reserved. <b className='text-[#C1AF98]'>Designed by MAHEEN SHEIKH</b>
          </div>

        </div>
      </footer>

    </>
  )
}

export default App