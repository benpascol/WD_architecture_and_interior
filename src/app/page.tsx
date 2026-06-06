import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex-grow w-full">
      {/* Hero Section */}
      <section className="w-full px-margin py-24 md:py-32 flex flex-col md:flex-row gap-gutter border-b-4 border-on-background relative overflow-hidden">
        {/* Decorative bg elements */}
        <div className="absolute -right-20 -top-20 w-96 h-96 border-[16px] border-on-background opacity-10 rounded-full pointer-events-none"></div>
        <div className="absolute -left-10 bottom-0 w-64 h-64 bg-primary opacity-5 rounded-none pointer-events-none"></div>
        
        <div className="w-full md:w-2/3 z-10 flex flex-col justify-center">
          <h1 className="font-display-lg text-display-lg-mobile md:text-[64px] md:font-display-lg text-on-background mb-8 uppercase leading-tight tracking-tighter">
            We Build Raw Space Into Masterpieces
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-12">
            Monolith Structural establishes a high-precision, corporate
            Neobrutalist aesthetic tailored for elite architecture. We blend raw,
            technical honesty with refined clarity to create permanent statements
            in physical space.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              href="/portfolio"
              className="bg-primary text-on-primary font-headline-lg text-headline-lg border-4 border-on-background px-8 py-4 neo-shadow neo-shadow-hover w-fit uppercase"
            >
              View Projects
            </Link>
            <button className="bg-surface text-on-surface font-headline-lg text-headline-lg border-4 border-on-background px-8 py-4 neo-shadow neo-shadow-hover w-fit uppercase">
              Our Process
            </button>
          </div>
        </div>
        
        <div className="w-full md:w-1/3 z-10 relative mt-12 md:mt-0">
          <div className="w-full aspect-[3/4] border-4 border-on-background bg-surface-variant neo-shadow relative overflow-hidden">
            <img
              alt="Brutalist Architecture"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-UTX-zmxpPU_tN8sPvXFDxK0-QZP4ImwrDDdfTyg2e42b4RqzPJGhUqqo4Xg6jKpQkjewY44s79RO6PbVOetJjQMqTJBdb6Q3k3dBE6FtDSMUbpWYMPRoGCK8oJxO5V8ESclRDDK0YZ2CN9ykVHDC1j64zAwHxtCk84WMV-KmbVUW00rLEVTVS6lFg8oYUbT4y-BK6SVoOXUYR9Ozb726oOSuWUVIW3NVsXcdZV6do0VIMzjYt6MrOXzpE66rwqF72W3mJ7Io-I6t"
            />
            <div className="absolute bottom-4 left-4 bg-primary border-4 border-on-background px-3 py-1 font-label-technical text-label-technical text-on-primary uppercase neo-shadow">
              01 / Structure
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Marquee */}
      <div className="w-full border-b-4 border-on-background bg-on-background text-surface py-4 marquee-container">
        <div className="marquee-content font-display-lg text-display-lg-mobile md:text-5xl uppercase flex gap-12 whitespace-nowrap">
          <span>STABILITY • TECHNICAL MASTERY • CREATIVE CONFIDENCE</span>
          <span>•</span>
          <span>VISIBLE CONSTRUCTION</span>
          <span>•</span>
          <span>ELITE ARCHITECTURE</span>
          <span>•</span>
          <span>STABILITY • TECHNICAL MASTERY • CREATIVE CONFIDENCE</span>
          <span>•</span>
          <span>VISIBLE CONSTRUCTION</span>
          <span>•</span>
          <span>ELITE ARCHITECTURE</span>
        </div>
      </div>

      {/* Bento Grid Section */}
      <section className="w-full px-margin py-24 bg-surface-container-low border-b-4 border-on-background">
        <h2 className="font-headline-xl text-[40px] md:text-headline-xl text-on-background mb-12 uppercase border-b-4 border-on-background pb-4 inline-block tracking-tight">
          Areas of Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-gutter min-h-[800px]">
          
          {/* Card 1: Large Left */}
          <div className="md:col-span-2 md:row-span-2 border-4 border-on-background bg-surface p-8 neo-shadow neo-shadow-hover group flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                alt="Residential Space"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzRhFvPLaEiG1HTzUQ13JjbrVvY438HHPnovVNVzFq55dK7uwTyRsJwyxa5DkwHChmcmRAsMgfAlZRb9rZyqyHLC5e1U2YLdXfSV-Y2Yy3TKJBJxhUGnjv5Z-OzYiH0_eIBuJFTGOXL3txV24C1jEBoIF3F2jGAwuo5juuImlQMziLRqJUGpbjtx9c9bfNhhcb1YnzaEDQ7-TfEAniF2LGRXqiUMX1ZkKYJ3wBbWB1vCTwGQBbuqsdXmmagF7tTVNmkULSNFRp9k1N"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            </div>
            <div className="relative z-10 font-label-technical text-label-technical bg-surface border-4 border-on-background px-4 py-2 uppercase w-fit">
              Residential
            </div>
            <div className="relative z-10 mt-auto pt-48 md:pt-0">
              <h3 className="font-display-lg text-display-lg-mobile md:text-[56px] text-surface mb-4">
                Living Structures
              </h3>
              <p className="font-body-md text-body-md text-surface-variant max-w-lg mb-6">
                Designing intimate yet commanding spaces that blend raw materials
                with absolute comfort. We build homes that stand as testaments
                to personal permanence.
              </p>
              <Link href="/portfolio?filter=Residential" className="bg-primary text-on-primary border-4 border-on-background p-3 hover:bg-surface hover:text-on-surface transition-colors flex items-center justify-center rounded-none w-14 h-14">
                <span className="material-symbols-outlined text-2xl">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          {/* Card 2: Top Right */}
          <div className="border-4 border-on-background bg-primary-container p-6 neo-shadow neo-shadow-hover flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 opacity-20 transform group-hover:scale-110 transition-transform duration-500 pointer-events-none">
              <span
                className="material-symbols-outlined text-[200px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                domain
              </span>
            </div>
            <div className="relative z-10 font-label-technical text-label-technical bg-surface border-4 border-on-background px-3 py-1 uppercase w-fit text-on-surface">
              Commercial
            </div>
            <div className="relative z-10 mt-12">
              <h3 className="font-headline-lg text-headline-lg text-on-primary-container mb-2">
                Corporate Fortresses
              </h3>
              <p className="font-body-md text-body-md text-on-primary-container/80">
                Authoritative, functional workspaces designed for maximum
                efficiency and bold brand expression.
              </p>
            </div>
          </div>

          {/* Card 3: Bottom Right */}
          <div className="border-4 border-on-background bg-surface-variant p-6 neo-shadow neo-shadow-hover flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <img
                alt="Landscape Architecture"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-300"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyV77FmLwEnEneGMmSQThTTME2aoO2SJ4VI6NS_SrkK2KLXAx-5X4miBMRklSQonCppWXiuDo1F2jAWsTDX07Mt8QEjuuHlchftm7IU9IdrJrsW-8nZ-hD6LUpABMX8xNSPjd_qdU4ACbfk-im2KjAEbZt3SnEKLiBrj2Iev5lI-wusfG5jRILeHBc-LGsGEYcfvW-Tppo9KlAzRMqu6siEATd7RaUmRwAyvbgKLTOshvdDT_bK7O30MNsQNBPIeq6w4CQCT8pJ04M"
              />
            </div>
            <div className="relative z-10 font-label-technical text-label-technical bg-on-background border-4 border-surface text-surface px-3 py-1 uppercase w-fit">
              Landscape
            </div>
            <div className="relative z-10 mt-auto bg-surface/90 border-4 border-on-background p-4 pt-4 mt-12 backdrop-blur-sm">
              <h3 className="font-headline-lg text-[28px] text-on-surface mb-2 leading-tight">
                Ground Control
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Manipulating topography to create strong, undeniable external
                environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Contact Prompt */}
      <section className="w-full px-margin py-24 bg-surface border-b-4 border-on-background flex justify-center items-center">
        <div className="max-w-3xl w-full border-4 border-on-background bg-surface p-8 md:p-12 neo-shadow relative">
          <div className="absolute -top-6 -left-6 bg-primary border-4 border-on-background px-4 py-2 font-label-technical text-label-technical uppercase text-on-primary neo-shadow">
            Network
          </div>
          <h2 className="font-headline-xl text-[36px] md:text-headline-xl text-on-background mb-6 uppercase text-center mt-4">
            Join The Architecture Ledger
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant text-center mb-8">
            Receive our quarterly folio of raw structural forms and technical
            mastery straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow flex flex-col">
              <label
                className="font-label-technical text-label-technical uppercase text-on-background mb-2"
                htmlFor="email"
              >
                Email Address
              </label>
              <input
                className="w-full border-4 border-on-background bg-surface-bright px-4 py-4 font-body-lg text-body-lg focus:bg-primary-fixed-dim/20 focus:outline-none focus:ring-0 neo-shadow-hover"
                id="email"
                placeholder="ENTER YOUR EMAIL"
                type="email"
              />
            </div>
            <button
              className="sm:mt-8 bg-primary text-on-primary font-headline-lg text-headline-lg border-4 border-on-background px-8 py-4 neo-shadow neo-shadow-hover uppercase whitespace-nowrap h-fit"
              type="submit"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
