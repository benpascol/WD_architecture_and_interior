"use client";

import React from "react";

export default function Contact() {
  return (
    <div className="container mx-auto px-margin py-margin max-w-7xl flex-grow bg-background text-on-background">
      {/* Marquee Strip */}
      <div className="w-full border-b-4 border-on-background bg-on-background text-surface overflow-hidden py-3 flex whitespace-nowrap mb-margin -mx-margin px-margin">
        <div className="marquee-content flex gap-12 font-headline-lg text-[24px] md:text-headline-lg uppercase">
          <span>INITIATE CONTACT SEQUENCE</span>
          <span>•</span>
          <span>GLOBAL STUDIO</span>
          <span>•</span>
          <span>ARCHITECTURAL PRECISION</span>
          <span>•</span>
          <span>INITIATE CONTACT SEQUENCE</span>
          <span>•</span>
          <span>GLOBAL STUDIO</span>
          <span>•</span>
          <span>ARCHITECTURAL PRECISION</span>
          <span>•</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-margin">
        {/* Left Column: Context & Information */}
        <div className="lg:col-span-5 flex flex-col gap-margin">
          {/* Intro Card */}
          <div className="border-4 border-on-background bg-surface p-[32px] neo-shadow h-full flex flex-col justify-between">
            <div>
              <span className="font-label-sm text-label-sm uppercase bg-on-background text-surface px-2 py-1 inline-block mb-6 border-2 border-on-background">
                TERMINAL
              </span>
              <h1 className="font-display-lg text-[48px] md:text-display-lg mb-6 leading-tight">
                COMMUNICATION<br />
                INTERFACE
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-md">
                Establish a direct connection with our structural engineering
                and design divisions. Detail your project parameters below to
                initiate a consultation.
              </p>
            </div>

            {/* Contact Info Blocks (Bento inside Bento) */}
            <div className="grid grid-cols-1 gap-4 mt-8">
              <div className="border-4 border-on-background p-4 flex items-center gap-4 bg-surface-container">
                <span className="material-symbols-outlined text-3xl">
                  location_on
                </span>
                <div>
                  <h3 className="font-label-technical text-label-technical uppercase mb-1">
                    HQ Coordinates
                  </h3>
                  <p className="font-body-md text-body-md">
                    40.7128° N, 74.0060° W
                  </p>
                </div>
              </div>
              <div className="border-4 border-on-background p-4 flex items-center gap-4 bg-surface-container">
                <span className="material-symbols-outlined text-3xl">mail</span>
                <div>
                  <h3 className="font-label-technical text-label-technical uppercase mb-1">
                    Digital Dispatch
                  </h3>
                  <p className="font-body-md text-body-md">
                    build@monolith.studio
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: The Form */}
        <div className="lg:col-span-7">
          <form className="border-4 border-on-background bg-surface p-[32px] neo-shadow flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name Input */}
              <div className="flex flex-col gap-2">
                <label
                  className="font-label-technical text-label-technical uppercase"
                  htmlFor="name"
                >
                  Client Designation
                </label>
                <input
                  className="w-full border-4 border-on-background bg-surface p-4 font-body-lg text-body-lg focus:outline-none focus:bg-[#ffb59c] transition-colors duration-200"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
              {/* Organization Input */}
              <div className="flex flex-col gap-2">
                <label
                  className="font-label-technical text-label-technical uppercase"
                  htmlFor="org"
                >
                  Organization / Firm
                </label>
                <input
                  className="w-full border-4 border-on-background bg-surface p-4 font-body-lg text-body-lg focus:outline-none focus:bg-[#ffb59c] transition-colors duration-200"
                  id="org"
                  name="org"
                  placeholder="Acme Corp"
                  type="text"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="flex flex-col gap-2">
              <label
                className="font-label-technical text-label-technical uppercase"
                htmlFor="email"
              >
                Return Address (Email)
              </label>
              <input
                className="w-full border-4 border-on-background bg-surface p-4 font-body-lg text-body-lg focus:outline-none focus:bg-[#ffb59c] transition-colors duration-200"
                id="email"
                name="email"
                placeholder="john@example.com"
                type="email"
              />
            </div>

            {/* Budget Scale Selectors */}
            <div className="flex flex-col gap-4">
              <label className="font-label-technical text-label-technical uppercase">
                Estimated Capital Allocation
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="budget"
                    type="radio"
                    value="small"
                  />
                  <div className="w-full border-4 border-on-background bg-surface p-4 text-center font-headline-lg text-[20px] md:text-headline-lg-mobile peer-checked:bg-on-background peer-checked:text-surface transition-colors duration-200 hover:bg-surface-container">
                    &lt;$100k
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input
                    defaultChecked
                    className="peer sr-only"
                    name="budget"
                    type="radio"
                    value="medium"
                  />
                  <div className="w-full border-4 border-on-background bg-surface p-4 text-center font-headline-lg text-[20px] md:text-headline-lg-mobile peer-checked:bg-on-background peer-checked:text-surface transition-colors duration-200 hover:bg-surface-container">
                    $100k-$500k
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input
                    className="peer sr-only"
                    name="budget"
                    type="radio"
                    value="large"
                  />
                  <div className="w-full border-4 border-on-background bg-surface p-4 text-center font-headline-lg text-[20px] md:text-headline-lg-mobile peer-checked:bg-on-background peer-checked:text-surface transition-colors duration-200 hover:bg-surface-container">
                    $500k+
                  </div>
                </label>
              </div>
            </div>

            {/* Project Details */}
            <div className="flex flex-col gap-2">
              <label
                className="font-label-technical text-label-technical uppercase"
                htmlFor="details"
              >
                Project Specifications
              </label>
              <textarea
                className="w-full border-4 border-on-background bg-surface p-4 font-body-lg text-body-lg focus:outline-none focus:bg-[#ffb59c] transition-colors duration-200 resize-none"
                id="details"
                name="details"
                placeholder="Provide structural requirements, site constraints, and material preferences..."
                rows={5}
              ></textarea>
            </div>

            {/* Submit Action */}
            <button
              className="w-full bg-primary border-4 border-on-background text-on-primary py-6 font-headline-xl text-[32px] md:text-headline-xl uppercase neo-shadow transition-all duration-200 neo-shadow-hover mt-4 active:bg-primary-container"
              type="submit"
            >
              Transmit Data
            </button>
          </form>
        </div>
      </div>

      {/* Image Area below form */}
      <div className="mt-margin grid grid-cols-1 md:grid-cols-2 gap-margin">
        <div className="border-4 border-on-background bg-surface h-[300px] overflow-hidden neo-shadow group">
          <img
            alt="Architectural details"
            className="w-full h-full object-cover grayscale transition-transform duration-500 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG_8Uqo_ityhkjuJjb00ze9G8pvohB1hLZ25Z49L7CZSU8otvgTvBwrRKPqykbEeTXuEfDQAKQXeYu1EsXCd4DpCWVT1j-IhM8D2IM2MPc3z9iqEs8rTn0__l3BTiLxGFaxxpBhQTcY1a-0FE-mVi6usQFiy8ysSTXIQiOW8SXzsXZKldCLkBzyyI-95N-x489_rDxOXPWwUhpZfw4o1sHwW-d2ISC_YcUDSIRow90JmU7blU03jtcNNnMkLYmW3V5VKpiMXV2D5pe"
          />
        </div>
        <div className="border-4 border-on-background h-[300px] flex items-center justify-center neo-shadow relative overflow-hidden bg-secondary-container">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(#1c1b1b 2px, transparent 2px)",
              backgroundSize: "20px 20px",
            }}
          ></div>
          <h2 className="font-display-lg text-[40px] md:text-display-lg-mobile relative z-10 text-on-background text-center px-4 leading-tight">
            BUILD
            <br />
            TO LAST
          </h2>
        </div>
      </div>
    </div>
  );
}
