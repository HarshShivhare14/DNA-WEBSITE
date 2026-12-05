"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { getAllServices, type ServiceCategory } from "@/data/dna/servicesData";
import { publicEnv } from "@/lib/env";
import { cn } from "@/lib/cn";
import { ServiceIcon } from "@/components/dna/ServiceIcon";
import { DnaBrandLogo } from "@/components/dna/DnaBrandLogo";

const SERVICE_CATEGORY_COLUMNS: Array<{
  category: ServiceCategory;
  subtitle: string;
}> = [
  { category: "Health & Life", subtitle: "Clinical & Policy Verification" },
  { category: "Motor & Field", subtitle: "On-Site & Incident Enquiries" },
  { category: "Verification & Records", subtitle: "Identity & Registry Audits" },
];

const NAV_LINKS = [
  { name: "HOME", href: "/" },
  { name: "ABOUT", href: "/about" },
  { name: "SERVICES", href: "/services", hasDropdown: true },
  { name: "PROCESS", href: "/investigation-process" },
  { name: "INDUSTRIES", href: "/industries" },
  { name: "CONTACT US", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const hasPrefetchedServicesRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [hoveredServiceSlug, setHoveredServiceSlug] = useState<string | null>(null);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(
    pathname.startsWith("/services")
  );
  const [navTransition, setNavTransition] = useState<{ from: string; to: string } | null>(null);

  const mobileMenuOpen = openOnPath === pathname;
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const menuItemsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeTimeoutRef = useRef<number | null>(null);
  const dropdownId = useId();
  const services = getAllServices();

  const beginNav = (href: string) => {
    setNavTransition(href === pathname ? null : { from: pathname, to: href });
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOnPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        dropdownTriggerRef.current?.focus();
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [servicesOpen]);

  function openDropdown() {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (!hasPrefetchedServicesRef.current) {
      hasPrefetchedServicesRef.current = true;
      router.prefetch("/services");
      services.forEach((service) => {
        router.prefetch(`/services/${service.slug}`);
      });
    }
    setServicesOpen(true);
  }

  function scheduleDropdownClose() {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      closeTimeoutRef.current = null;
    }, 180);
  }

  function handleTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openDropdown();
      requestAnimationFrame(() => menuItemsRef.current[0]?.focus());
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setServicesOpen((prev) => !prev);
    }
  }

  function handleMenuItemKeyDown(index: number, event: ReactKeyboardEvent<HTMLAnchorElement>) {
    const total = services.length + 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      menuItemsRef.current[(index + 1) % total]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      menuItemsRef.current[(index - 1 + total) % total]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      menuItemsRef.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      menuItemsRef.current[total - 1]?.focus();
    }
  }

  const currentPath =
    navTransition && navTransition.from === pathname ? navTransition.to : pathname;
  const isLinkActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Floating Pill Navbar Container */}
      <header className="fixed top-3 sm:top-5 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
        <div
          className={cn(
            "pointer-events-auto w-full max-w-[1160px] rounded-full border bg-white/95 backdrop-blur-md px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 transition-all duration-300",
            scrolled
              ? "shadow-[0_10px_35px_rgba(11,29,58,0.12)] border-black/[0.12]"
              : "shadow-[0_6px_24px_rgba(11,29,58,0.06)] border-black/[0.08]"
          )}
        >
          {/* Geometric Typographic Logo */}
          <Link
            href="/"
            aria-label={publicEnv.agencyName}
            onClick={() => {
              beginNav("/");
              setServicesOpen(false);
              setOpenOnPath(null);
            }}
            className="flex items-center group min-w-0 shrink-0 max-w-[calc(100%-3rem)] xl:max-w-none focus-visible:outline-none"
          >
            <DnaBrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4.5 2xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    ref={dropdownWrapperRef}
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleDropdownClose}
                    onBlur={(event) => {
                      if (
                        dropdownWrapperRef.current &&
                        !dropdownWrapperRef.current.contains(event.relatedTarget as Node)
                      ) {
                        setServicesOpen(false);
                      }
                    }}
                  >
                    <div className="relative inline-flex items-center py-1">
                      <Link
                        href={link.href}
                        onClick={() => {
                          beginNav(link.href);
                          setServicesOpen(false);
                        }}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "text-[11px] xl:text-[12px] font-semibold tracking-wider transition-colors pr-1 whitespace-nowrap",
                          active ? "text-[#0B1D3A]" : "text-[#1D2F4F]/75 hover:text-[#0B1D3A]"
                        )}
                      >
                        {link.name}
                      </Link>
                      <button
                        ref={dropdownTriggerRef}
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls={dropdownId}
                        aria-haspopup="menu"
                        aria-label="Toggle Services submenu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        onKeyDown={handleTriggerKeyDown}
                        className="text-[#1D2F4F]/70 hover:text-[#0B1D3A] transition-colors cursor-pointer"
                      >
                        <ChevronDown
                          size={13}
                          className={cn(
                            "transition-transform duration-200",
                            servicesOpen && "rotate-180"
                          )}
                        />
                      </button>

                      {active && (
                        <motion.div
                          layoutId="desktopNavbarActiveUnderline"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#5B7CF0] rounded-full shadow-[0_1px_4px_rgba(91,124,240,0.5)]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </div>

                    {/* Symmetric 3-Column Categorized Services Mega-Dropdown */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <div className="absolute left-1/2 top-full z-50 w-[820px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
                          <motion.div
                            id={dropdownId}
                            role="menu"
                            aria-label="Claim Investigation Services"
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                            onMouseLeave={() => setHoveredServiceSlug(null)}
                            className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_28px_70px_-15px_rgba(11,29,58,0.28)]"
                          >
                            {/* Top Dark Navy Header Bar */}
                            <div className="flex items-center justify-between gap-4 bg-[#0B1D3A] px-6 py-4 text-white">
                              <div className="flex items-center gap-3">
                                <span className="inline-flex h-2 w-2 rounded-full bg-[#2FE0D0] animate-pulse shrink-0" />
                                <div>
                                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2FE0D0]">
                                    9 Claim Investigation Disciplines
                                  </p>
                                  <p className="mt-0.5 text-xs text-slate-300">
                                    Select a specialized verification line to inspect field scope and reporting.
                                  </p>
                                </div>
                              </div>
                              <Link
                                ref={(el) => {
                                  menuItemsRef.current[services.length] = el;
                                }}
                                href="/services"
                                role="menuitem"
                                onClick={() => {
                                  beginNav("/services");
                                  setServicesOpen(false);
                                }}
                                onKeyDown={(e) => handleMenuItemKeyDown(services.length, e)}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#0B1D3A] transition hover:bg-[#2FE0D0]"
                              >
                                <span>All 9 Services</span>
                                <ArrowRight size={13} />
                              </Link>
                            </div>

                            {/* Symmetric 3-Column Body */}
                            <div className="grid grid-cols-3 gap-5 p-5 bg-white">
                              {SERVICE_CATEGORY_COLUMNS.map((group) => {
                                const groupServices = services.filter(
                                  (item) => item.category === group.category
                                );
                                return (
                                  <div key={group.category} className="flex flex-col">
                                    <div className="mb-2.5 border-b border-slate-100 pb-2 px-1.5">
                                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                                        {group.category}
                                      </p>
                                      <p className="text-[10.5px] text-slate-400 font-medium mt-0.5">
                                        {group.subtitle}
                                      </p>
                                    </div>

                                    <div className="space-y-1">
                                      {groupServices.map((service) => {
                                        const flatIdx = services.findIndex(
                                          (s) => s.slug === service.slug
                                        );
                                        const serviceHref = `/services/${service.slug}`;
                                        const serviceActive = currentPath === serviceHref;
                                        return (
                                          <Link
                                            key={service.slug}
                                            ref={(el) => {
                                              if (flatIdx >= 0) {
                                                menuItemsRef.current[flatIdx] = el;
                                              }
                                            }}
                                            href={serviceHref}
                                            role="menuitem"
                                            onMouseEnter={() => setHoveredServiceSlug(service.slug)}
                                            onFocus={() => setHoveredServiceSlug(service.slug)}
                                            onClick={() => {
                                              beginNav(serviceHref);
                                              setServicesOpen(false);
                                            }}
                                            onKeyDown={(e) => handleMenuItemKeyDown(flatIdx, e)}
                                            className={cn(
                                              "group flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 transition-all",
                                              serviceActive
                                                ? "border-[#5B7CF0]/35 bg-[#EAF3FD] text-[#0B1D3A]"
                                                : "border-transparent text-[#1D2F4F] hover:border-slate-200/80 hover:bg-[#F8FBFF] hover:text-[#0B1D3A]"
                                            )}
                                          >
                                            <div className="flex items-center gap-2.5 min-w-0">
                                              <span
                                                className={cn(
                                                  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-200",
                                                  serviceActive
                                                    ? "border-[#5B7CF0] bg-[#2563EB] text-white"
                                                    : "border-slate-200 bg-slate-50 text-[#2563EB] group-hover:border-[#2563EB] group-hover:bg-[#0B1D3A] group-hover:text-[#2FE0D0]"
                                                )}
                                              >
                                                <ServiceIcon
                                                  iconKey={service.icon}
                                                  className="h-3.5 w-3.5"
                                                />
                                              </span>
                                              <div className="min-w-0">
                                                <p className="text-[12.5px] font-semibold leading-tight truncate">
                                                  {service.title}
                                                </p>
                                                <p className="text-[10.5px] text-slate-500 truncate mt-0.5">
                                                  {service.verificationPoints[0]}
                                                </p>
                                              </div>
                                            </div>
                                            <ArrowRight
                                              size={13}
                                              className="shrink-0 text-slate-300 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#2563EB]"
                                            />
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Live Hover Summary & Quick Enquiry Strip */}
                            {(() => {
                              const previewService = hoveredServiceSlug
                                ? services.find((s) => s.slug === hoveredServiceSlug)
                                : null;
                              return (
                                <div className="flex items-center justify-between gap-4 border-t border-slate-100 bg-[#F4F8FD] px-6 py-3">
                                  <p className="text-xs text-[#1D2F4F]/85 truncate">
                                    {previewService ? (
                                      <>
                                        <span className="font-bold text-[#0B1D3A]">
                                          {previewService.shortTitle}:
                                        </span>{" "}
                                        {previewService.tagline}
                                      </>
                                    ) : (
                                      <>
                                        <span className="font-bold text-[#0B1D3A]">
                                          Combined Assignments:
                                        </span>{" "}
                                        Multiple verification lines can be scoped together on a single claim file.
                                      </>
                                    )}
                                  </p>
                                  <Link
                                    href="/contact"
                                    onClick={() => {
                                      beginNav("/contact");
                                      setServicesOpen(false);
                                    }}
                                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:text-[#0B1D3A] transition-colors"
                                  >
                                    <span>Initiate Enquiry</span>
                                    <ArrowRight size={12} />
                                  </Link>
                                </div>
                              );
                            })()}
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    beginNav(link.href);
                    setServicesOpen(false);
                    setOpenOnPath(null);
                  }}
                  className={cn(
                    "text-[11px] xl:text-[12px] font-semibold tracking-wider transition-colors relative py-1 whitespace-nowrap",
                    active ? "text-[#0B1D3A]" : "text-[#1D2F4F]/75 hover:text-[#0B1D3A]"
                  )}
                >
                  {link.name}
                  {active && (
                    <motion.div
                      layoutId="desktopNavbarActiveUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#5B7CF0] rounded-full shadow-[0_1px_4px_rgba(91,124,240,0.5)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions (Reference Dual Action: Subtle Link + Navy Pill CTA) */}
          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <Link
              href="/why-choose-us"
              onClick={() => beginNav("/why-choose-us")}
              className={cn(
                "text-xs font-semibold transition-colors whitespace-nowrap",
                isLinkActive("/why-choose-us")
                  ? "text-[#2563EB]"
                  : "text-[#0B1D3A] hover:text-[#5B7CF0]"
              )}
            >
              Why Us
            </Link>

            <Link
              href="/contact"
              onClick={() => beginNav("/contact")}
              className="group relative flex items-center gap-2 bg-[#0B1D3A] text-white px-5 py-2 rounded-full text-xs font-semibold shadow-xs hover:bg-[#1D2F4F] transition-all duration-200 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0] transition-all duration-200 group-hover:scale-0 group-hover:opacity-0 group-hover:w-0" />
              <span>Request Enquiry</span>
              <ArrowRight
                size={13}
                className="w-0 scale-0 opacity-0 -ml-1 transition-all duration-200 text-[#2FE0D0] group-hover:w-3.5 group-hover:scale-100 group-hover:opacity-100 group-hover:ml-0"
              />
            </Link>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            className="xl:hidden text-[#0B1D3A] p-1.5 rounded-full hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
            onClick={() =>
              setOpenOnPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 max-h-[calc(100vh-6rem)] overflow-y-auto bg-white/95 backdrop-blur-md rounded-3xl border border-black/[0.08] shadow-2xl p-6 flex flex-col gap-3 xl:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);

                if (link.hasDropdown) {
                  return (
                    <div key={link.href} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={link.href}
                          onClick={() => {
                            beginNav(link.href);
                            setOpenOnPath(null);
                          }}
                          className={cn(
                            "flex-1 text-sm font-semibold py-2 px-3 rounded-xl transition-colors",
                            active
                              ? "bg-slate-100 text-[#0B1D3A] font-bold"
                              : "text-slate-700 hover:bg-slate-50"
                          )}
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={mobileServicesExpanded}
                          aria-label="Toggle individual investigation services"
                          onClick={() => setMobileServicesExpanded((prev) => !prev)}
                          className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <ChevronDown
                            size={16}
                            className={cn(
                              "transition-transform duration-200",
                              mobileServicesExpanded && "rotate-180"
                            )}
                          />
                        </button>
                      </div>

                      {mobileServicesExpanded && (
                        <div className="ml-3 space-y-1.5 border-l-2 border-[#5B7CF0]/30 pl-3 py-1.5">
                          {services.map((service) => {
                            const serviceHref = `/services/${service.slug}`;
                            const activeService = currentPath === serviceHref;
                            return (
                              <Link
                                key={service.slug}
                                href={serviceHref}
                                onClick={() => {
                                  beginNav(serviceHref);
                                  setOpenOnPath(null);
                                }}
                                className={cn(
                                  "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors",
                                  activeService
                                    ? "bg-[#EAF3FD] font-semibold text-[#0B1D3A]"
                                    : "text-slate-600 hover:bg-slate-50"
                                )}
                              >
                                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FC] text-[#2563EB]">
                                  <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                                </span>
                                <span>{service.title}</span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      beginNav(link.href);
                      setOpenOnPath(null);
                    }}
                    className={cn(
                      "text-sm font-semibold py-2 px-3 rounded-xl transition-colors",
                      active
                        ? "bg-slate-100 text-[#0B1D3A] font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <Link
                href="/contact"
                onClick={() => {
                  beginNav("/contact");
                  setOpenOnPath(null);
                }}
                className="w-full text-center py-3 rounded-full bg-[#0B1D3A] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2FE0D0]" />
                <span>Request an Enquiry</span>
                <ArrowRight size={13} className="text-[#2FE0D0]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
