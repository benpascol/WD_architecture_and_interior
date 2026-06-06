import Link from "next/link";

export default function Portfolio() {
  return (
    <div className="flex-grow p-margin md:p-12 lg:p-16 flex flex-col gap-12 bg-surface">
      {/* Header Section */}
      <header className="flex flex-col gap-6 max-w-4xl">
        <h1 className="font-display-lg text-[48px] md:text-display-lg uppercase tracking-tight leading-none text-on-background">
          Selected Works
        </h1>
        <p className="font-body-lg text-body-lg max-w-2xl text-on-surface-variant">
          A curated selection of our structural interventions, exploring the
          tension between mass, light, and material honesty.
        </p>
      </header>

      {/* Filter Bar */}
      <section className="flex flex-wrap gap-4 border-b-4 border-on-background pb-6">
        <button className="filter-btn bg-primary text-on-primary font-label-technical text-label-technical border-2 border-on-background px-4 py-2 uppercase">
          All
        </button>
        <button className="filter-btn bg-surface text-on-surface font-label-technical text-label-technical border-2 border-on-background px-4 py-2 uppercase hover:bg-surface-container-highest">
          Minimalist
        </button>
        <button className="filter-btn bg-surface text-on-surface font-label-technical text-label-technical border-2 border-on-background px-4 py-2 uppercase hover:bg-surface-container-highest">
          Industrial
        </button>
        <button className="filter-btn bg-surface text-on-surface font-label-technical text-label-technical border-2 border-on-background px-4 py-2 uppercase hover:bg-surface-container-highest">
          Renovation
        </button>
      </section>

      {/* Project Grid (Bento Layout) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {/* Project 1 (Large Span) */}
        <Link href="/portfolio/the-concrete-pavilion" className="bento-card border-4 border-on-background bg-surface hard-shadow flex flex-col md:col-span-2 lg:col-span-2 group cursor-pointer text-on-background">
          <div className="relative h-80 md:h-[400px] border-b-4 border-on-background overflow-hidden bg-surface-container">
            <img
              alt="Project Concrete Pavilion"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr6_cOhsgI-ZaT4D9LcZPRU6zhabE8nl1Tvp6LShnHHMdK03KsEWAdusVLOaI_lsrnoLYmIvPhWNqnF-1IYCU0HlLrzQabM2gBy8qS3YmN1NoIq8L778Jgj7KriOuPxdYj7p37HSQmEmtEGFUkmLbCuT9ovf1OX3z4ukfhbhf8Zeeu9Qhp_-aW9icT3v2SZPUj5E-vIz0KGh5G7U8ra6vobOf5jP78V2TFbDb3swXrRhrQf41NfB4-uyTx2NrNXjnwPDeFh-O0CRhw"
            />
            <div className="absolute top-4 left-4 bg-surface border-2 border-on-background px-3 py-1 font-label-sm text-label-sm uppercase text-on-background">
              Minimalist
            </div>
          </div>
          <div className="p-8 flex justify-between items-end bg-surface">
            <div>
              <h2 className="font-headline-xl text-headline-xl mb-2">
                The Concrete Pavilion
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                A study in monolithic form and natural light.
              </p>
            </div>
            <span className="material-symbols-outlined text-4xl transform -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              arrow_forward
            </span>
          </div>
        </Link>

        {/* Project 2 */}
        <Link href="/portfolio/warehouse-04" className="bento-card border-4 border-on-background bg-surface hard-shadow flex flex-col group cursor-pointer text-on-background">
          <div className="relative h-64 border-b-4 border-on-background overflow-hidden bg-surface-container">
            <img
              alt="Urban Loft Renovation"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwOZ4kgGqwNmqw_hleBp6ZVa-Y0LsHo5DAg4rpevHOSjfT9x6l6yg0AFR9UuI-0gdvMS5kfp18wr5rx4Yl5xDnFDOqRNSP0g6N3vctBs_zPLKVw8fkdO0WcTVCJdfdbg86XqDIWybRlYzhu3VIHXzzzLs0Ysau6CwXcpX8KOafz7yxa3V4JVrU56PuiNeolXOfulwfb_8UrMKYsOYwVm97UXFDe_CNsKpnF8ZF9nuTNwdNt7isr6eINIXjmWk_L20nn-8EYWnmHrVv"
            />
            <div className="absolute top-4 left-4 bg-primary text-on-primary border-2 border-on-background px-3 py-1 font-label-sm text-label-sm uppercase">
              Industrial
            </div>
          </div>
          <div className="p-6 bg-surface flex-grow flex flex-col justify-between">
            <div>
              <h2 className="font-headline-lg text-headline-lg mb-2 leading-tight">
                Warehouse 04
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Adaptive reuse of an early 20th-century foundry.
              </p>
            </div>
          </div>
        </Link>

        {/* Project 3 */}
        <Link href="/portfolio/cliffside-void" className="bento-card border-4 border-on-background bg-primary-container text-on-primary-container hard-shadow flex flex-col group cursor-pointer">
          <div className="relative h-64 border-b-4 border-on-background overflow-hidden bg-surface-container">
            <img
              alt="Cliffside Residence"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 mix-blend-luminosity opacity-80 group-hover:opacity-100"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAAJ84TqDQY3-wimJnHJdnwU_h6ms9DTCi57V9pmkmdPl9rxB8MfMNUBj4IvIuspSEY0mRZV2b7VQjJRCXUicq8HtDSZT2PpWGFMPJEeJ4yu7Xda4LF2ePQeICXE8mDZPWQUlKfskvFMCBmTcG_qL8lJMcyzBi0c7YpQpOTEScdDQWNpfbG_GBO69l4womqQNyuVt_AL7WuQlh_dCfDkk-aW-COECELvD7knidmzjaP_m_DTYszAF_6_zzE6eZSBccrmGWCFticz0e"
            />
            <div className="absolute top-4 left-4 bg-surface text-on-surface border-2 border-on-background px-3 py-1 font-label-sm text-label-sm uppercase">
              Minimalist
            </div>
          </div>
          <div className="p-6 flex-grow flex flex-col justify-between">
            <div>
              <h2 className="font-headline-lg text-headline-lg mb-2 leading-tight">
                Cliffside Void
              </h2>
              <p className="font-body-md text-body-md opacity-80">
                Cantilevered steel and structural glass integration.
              </p>
            </div>
          </div>
        </Link>

        {/* Project 4 (Wide) */}
        <Link href="/portfolio/grid-tower-lobby" className="bento-card border-4 border-on-background bg-surface hard-shadow flex flex-col md:col-span-2 lg:col-span-2 group cursor-pointer text-on-background">
          <div className="relative h-80 border-b-4 border-on-background overflow-hidden bg-surface-container">
            <img
              alt="Corporate Headquarters"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDi7ARqwghJgfry7OiXk5E7eTqslPiqZnHOkMk1OIpZ0sOC-E0oyDyGJziEWQZTa06JNL7v7pEOVzfUlQKkJ6Q7Yys8gcfXDqVBP_hEdYHhy5bLnsxCA0hhCLRmRKicskpo9512qbesfcdTNdn4WA_LEkyUfGoFx02xzru3fk-HaHo6m5tkgseE_hRwngyx9osuEDn6FUGPUpINAnMlZiD-B2j_ptklltz1dxuj84Sd_wftlrC3V15LMdgjct6YwXXQbYkW4lcy3iYG"
            />
            <div className="absolute top-4 left-4 bg-surface border-2 border-on-background px-3 py-1 font-label-sm text-label-sm uppercase text-on-background">
              Renovation
            </div>
          </div>
          <div className="p-8 flex justify-between items-end bg-surface">
            <div>
              <h2 className="font-headline-xl text-[36px] md:text-headline-xl mb-2">
                Grid Tower Lobby
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Restoring the monumental scale of a 1970s brutalist icon.
              </p>
            </div>
            <span className="material-symbols-outlined text-4xl transform -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              arrow_forward
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
