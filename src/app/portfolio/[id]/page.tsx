import Link from "next/link";
import Image from "next/image";

export default function ProjectDetail() {
  return (
    <div className="flex-grow p-margin max-w-[1920px] mx-auto w-full flex flex-col gap-margin bg-surface text-on-background">
      {/* Marquee / Title Banner */}
      <div className="w-full border-4 border-on-background bg-secondary overflow-hidden py-base hard-shadow flex items-center whitespace-nowrap">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg uppercase text-on-secondary px-4 marquee-content">
          The Concrete Pavilion • The Concrete Pavilion • The Concrete Pavilion • The Concrete Pavilion •
        </h1>
      </div>

      {/* Upper Grid: Hero & Tech Data */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-margin">
        {/* Hero Image (Bento Card) */}
        <div className="lg:col-span-8 border-4 border-on-background bg-surface-container-low relative h-[600px] overflow-hidden hard-shadow group">
          <div className="absolute top-0 left-0 bg-on-background text-surface px-4 py-2 font-label-technical text-label-technical uppercase z-10 m-4 border-2 border-surface">
            PROJECT FOCUS
          </div>
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgcXkvxeEpVAi9OioBc3vfD551HswQABYyMDrSVYcD5jCSVxmhQYSzDtUJaxqcjpwPfj2VYXAepBF7s-xomyHGZpz8u96nFCuJFoDuT07sIwVvixnIICecut5CLqOHL36RroEpgkDKXfiNXDtgKAqjwSXZnQ0aJwXF_a6BjR2iT0XkbQCWMi6-qHkx1tY0xCvEZV53Gxi5E77QJZ4Ja9T9mUCmmlB_U4hOWXZFREFhHyC1YTICPt7f7pey3D1rTIU_HUSljRid9gRZ"
            alt="The Concrete Pavilion"
          />
        </div>

        {/* Tech Data Grid (Bento Card) */}
        <div className="lg:col-span-4 border-4 border-on-background bg-surface-container-highest p-margin flex flex-col justify-between hard-shadow">
          <div>
            <span className="font-label-technical text-label-technical uppercase bg-on-background text-surface px-2 py-1 border-2 border-surface mb-6 inline-block">
              SPECIFICATIONS
            </span>
            <h2 className="font-headline-xl text-[40px] md:text-headline-xl text-on-background mb-8 mt-4 uppercase leading-tight">
              Project Data
            </h2>
            <ul className="flex flex-col gap-0 border-t-4 border-on-background">
              <li className="flex justify-between items-center py-4 border-b-4 border-on-background">
                <span className="font-label-technical text-label-technical uppercase text-on-surface-variant">
                  Area
                </span>
                <span className="font-label-technical text-label-technical font-bold">
                  450 sqm
                </span>
              </li>
              <li className="flex justify-between items-center py-4 border-b-4 border-on-background">
                <span className="font-label-technical text-label-technical uppercase text-on-surface-variant">
                  Year
                </span>
                <span className="font-label-technical text-label-technical font-bold">
                  2026
                </span>
              </li>
              <li className="flex justify-between items-center py-4 border-b-4 border-on-background">
                <span className="font-label-technical text-label-technical uppercase text-on-surface-variant">
                  Location
                </span>
                <span className="font-label-technical text-label-technical font-bold">
                  Malang
                </span>
              </li>
              <li className="flex justify-between items-center py-4 border-b-4 border-on-background">
                <span className="font-label-technical text-label-technical uppercase text-on-surface-variant">
                  Status
                </span>
                <span className="font-label-technical text-label-technical font-bold bg-secondary text-on-secondary px-2 py-0.5">
                  UNDER CONSTRUCTION
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Grid: Content & Blueprints */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-margin">
        {/* Project Vision (Bento Card) */}
        <div className="lg:col-span-6 border-4 border-on-background bg-surface-bright p-margin hard-shadow flex flex-col">
          <span className="font-label-technical text-label-technical uppercase bg-primary text-on-primary px-2 py-1 border-2 border-on-background self-start mb-6">
            VISION
          </span>
          <h3 className="font-headline-lg text-headline-lg mb-6 leading-tight">
            Honesty in Form &amp; Material
          </h3>
          <div className="font-body-lg text-body-lg text-on-surface space-y-4">
            <p>
              The Concrete Pavilion stands as a testament to the uncompromising
              nature of raw materials. Designed to weather organically with its
              environment, the structure eschews decorative elements in favor of
              structural clarity.
            </p>
            <p>
              By leveraging mass and monumental scale, the design dictates how
              natural light interacts with the interior volumes throughout the
              day. The heavy brutalist forms create an atmosphere of permanence,
              anchoring the pavilion firmly within the cultural and physical
              topography of Malang.
            </p>
          </div>
        </div>

        {/* Blueprint Placeholders */}
        <div className="lg:col-span-3 border-4 border-on-background bg-surface-variant grid-bg relative min-h-[300px] hard-shadow flex items-center justify-center p-8 group overflow-hidden">
          <div className="absolute top-4 left-4 font-label-technical text-label-technical uppercase bg-on-background text-surface px-2 py-1">
            ELEVATION A
          </div>
          <div className="border-2 border-on-background w-full h-full border-dashed opacity-50 flex items-center justify-center group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-[64px] text-on-background opacity-50">
              architecture
            </span>
          </div>
        </div>
        <div className="lg:col-span-3 border-4 border-on-background bg-surface-variant grid-bg relative min-h-[300px] hard-shadow flex items-center justify-center p-8 group overflow-hidden">
          <div className="absolute top-4 left-4 font-label-technical text-label-technical uppercase bg-on-background text-surface px-2 py-1">
            FLOOR PLAN
          </div>
          <div className="border-2 border-on-background w-full h-full border-dashed opacity-50 flex items-center justify-center group-hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-[64px] text-on-background opacity-50">
              grid_4x4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
