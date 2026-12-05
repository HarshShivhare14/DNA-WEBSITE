"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

const SERVICE_MENU_SUMMARIES: Record<string, string> = {
  "medical-claim-investigation": "IPD/OPD records, admissions & medical bills",
  "hospital-verification": "Facility infrastructure, licensing & activity",
  "death-claim-investigation": "Municipal filings, hospital & nominee checks",
  "motor-claim-investigation": "Workshop inspection, driver & spot facts",
  "accident-investigation": "Site coordinates, witnesses & FIR timelines",
  "field-investigation": "On-site inspections & timestamped exhibits",
  "address-verification": "Physical premises, landmarks & occupancy",
  "employment-verification": "Employer legitimacy, HR tenure & income",
  "document-verification": "Issuing-desk provenance & metadata audit",
};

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
  const shouldReduceMotion = useReducedMotion();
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
      setHoveredServiceSlug(null);
      closeTimeoutRef.current = null;
    }, 200);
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
                        className={cn(
                          "transition-colors duration-200 cursor-pointer",
                          servicesOpen ? "text-[#2563EB]" : "text-[#1D2F4F]/70 hover:text-[#0B1D3A]"
                        )}
                      >
                        <ChevronDown
                          size={14}
                          className={cn(
                            "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                            servicesOpen && "rotate-180 text-[#2563EB]"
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
                        <div className="absolute left-1/2 top-full z-50 w-[900px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
                          <motion.div
                            id={dropdownId}
                            role="menu"
                            aria-label="Claim Investigation Services"
                            style={{ transformOrigin: "top center", willChange: "transform, opacity" }}
                            initial={
                              shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 12, scale: 0.975 }
                            }
                            animate={
                              shouldReduceMotion
                                ? { opacity: 1 }
                                : { opacity: 1, y: 0, scale: 1 }
                            }
                            exit={
                              shouldReduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, y: 6, scale: 0.985 }
                            }
                            transition={
                              shouldReduceMotion
                                ? { duration: 0.12 }
                                : { type: "spring", stiffness: 360, damping: 28, mass: 0.85 }
                            }
                            onMouseLeave={() => setHoveredServiceSlug(null)}
                            className="overflow-hidden rounded-[26px] border border-[#0B1D3A]/12 bg-white shadow-[0_32px_80px_-15px_rgba(11,29,58,0.28),0_0_0_1px_rgba(11,29,58,0.04)]"
                          >
                            {/* Top Dark Navy Header Bar */}
                            <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#0B1D3A] via-[#0F274D] to-[#132F5C] px-7 py-4.5 text-white">
                              <div className="flex items-center gap-3.5">
                                <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#2FE0D0] shadow-[0_0_10px_rgba(47,224,208,0.85)] animate-pulse shrink-0" />
                                <div>
                                  <p className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#2FE0D0]">
                                    9 Claim Investigation Disciplines
                                  </p>
                                  <p className="mt-0.5 text-[13.5px] leading-snug text-slate-200">
                                    Select a specialized verification line to inspect field scope, primary sources, and reporting.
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
                                className="group/cta inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4.5 py-2 text-[13px] font-bold text-[#0B1D3A] shadow-sm transition-all duration-200 hover:bg-[#2FE0D0] hover:shadow-[0_4px_16px_rgba(47,224,208,0.35)]"
                              >
                                <span>All 9 Services</span>
                                <ArrowRight
                                  size={14}
                                  className="transition-transform duration-200 group-hover/cta:translate-x-0.5"
                                />
                              </Link>
                            </div>

                            {/* Symmetric 3-Column Body */}
                            <div className="grid grid-cols-3 gap-5 p-6 bg-white">
                              {SERVICE_CATEGORY_COLUMNS.map((group, colIdx) => {
                                const groupServices = services.filter(
                                  (item) => item.category === group.category
                                );
                                return (
                                  <motion.div
                                    key={group.category}
                                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={
                                      shouldReduceMotion
                                        ? { duration: 0.08 }
                                        : {
                                            duration: 0.26,
                                            delay: 0.04 + colIdx * 0.045,
                                            ease: [0.16, 1, 0.3, 1],
                                          }
                                    }
                                    className="flex flex-col"
                                  >
                                    <div className="mb-3 border-b border-slate-200/80 pb-2.5 px-2">
                                      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#1D4ED8]">
                                        {group.category}
                                      </p>
                                      <p className="mt-0.5 text-[12px] font-medium text-[#475569]">
                                        {group.subtitle}
                                      </p>
                                    </div>

                                    <div className="space-y-1.5">
                                      {groupServices.map((service) => {
                                        const flatIdx = services.findIndex(
                                          (s) => s.slug === service.slug
                                        );
                                        const serviceHref = `/services/${service.slug}`;
                                        const serviceActive = currentPath === serviceHref;
                                        const isHighlighted =
                                          hoveredServiceSlug === service.slug ||
                                          (!hoveredServiceSlug && serviceActive);
                                        const summaryText =
                                          SERVICE_MENU_SUMMARIES[service.slug] ??
                                          service.verificationPoints[0];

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
                                              "group relative flex items-center justify-between gap-2.5 rounded-2xl px-3 py-2.5 transition-colors duration-200",
                                              serviceActive || isHighlighted
                                                ? "text-[#0B1D3A]"
                                                : "text-[#1D2F4F] hover:text-[#0B1D3A]"
                                            )}
                                          >
                                            {isHighlighted && (
                                              <motion.span
                                                layoutId="servicesMenuHoverPill"
                                                aria-hidden="true"
                                                transition={
                                                  shouldReduceMotion
                                                    ? { duration: 0.08 }
                                                    : { type: "spring", stiffness: 460, damping: 34 }
                                                }
                                                className={cn(
                                                  "absolute inset-0 rounded-2xl border",
                                                  serviceActive
                                                    ? "border-[#3B82F6]/35 bg-[#E8F1FE] shadow-[0_6px_18px_-8px_rgba(37,99,235,0.28)]"
                                                    : "border-[#5B7CF0]/25 bg-[#F2F7FF] shadow-[0_6px_18px_-8px_rgba(11,29,58,0.12)]"
                                                )}
                                              />
                                            )}

                                            <div className="relative z-10 flex items-center gap-3 min-w-0">
                                              <span
                                                className={cn(
                                                  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ease-out",
                                                  serviceActive
                                                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-xs"
                                                    : isHighlighted
                                                      ? "border-[#0B1D3A] bg-[#0B1D3A] text-[#2FE0D0] scale-105 shadow-xs"
                                                      : "border-[#DBEAFE] bg-[#F1F6FD] text-[#1D4ED8]"
                                                )}
                                              >
                                                <ServiceIcon
                                                  iconKey={service.icon}
                                                  className="h-4 w-4"
                                                />
                                              </span>
                                              <div className="min-w-0">
                                                <p className="text-[14.5px] font-semibold leading-snug text-[#0B1D3A] transition-colors duration-150">
                                                  {service.title}
                                                </p>
                                                <p
                                                  className={cn(
                                                    "mt-0.5 text-[12px] leading-snug transition-colors duration-150",
                                                    isHighlighted ? "text-[#334155]" : "text-[#475569]"
                                                  )}
                                                >
                                                  {summaryText}
                                                </p>
                                              </div>
                                            </div>
                                            <ArrowRight
                                              size={14}
                                              className={cn(
                                                "relative z-10 shrink-0 transition-all duration-200 ease-out",
                                                isHighlighted
                                                  ? "opacity-100 translate-x-0 text-[#1D4ED8]"
                                                  : "opacity-0 -translate-x-1.5 text-slate-300"
                                              )}
                                            />
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>

                            {/* Live Hover Summary & Quick Enquiry Strip */}
                            {(() => {
                              const previewService = hoveredServiceSlug
                                ? services.find((s) => s.slug === hoveredServiceSlug)
                                : null;
                              return (
                                <div className="flex items-center justify-between gap-4 border-t border-[#0B1D3A]/8 bg-[#F3F8FE] px-7 py-3.5">
                                  <div className="min-w-0 flex-1">
                                    <AnimatePresence mode="wait">
                                      <motion.p
                                        key={previewService ? previewService.slug : "default"}
                                        initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                                        transition={{ duration: 0.14, ease: "easeOut" }}
                                        className="text-[13px] leading-snug text-[#334155] truncate"
                                      >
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
                                      </motion.p>
                                    </AnimatePresence>
                                  </div>
                                  <Link
                                    href="/contact"
                                    onClick={() => {
                                      beginNav("/contact");
                                      setServicesOpen(false);
                                    }}
                                    className="group/inq inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold text-[#1D4ED8] transition-colors duration-200 hover:bg-[#E0ECFD] hover:text-[#0B1D3A]"
                                  >
                                    <span>Initiate Enquiry</span>
                                    <ArrowRight
                                      size={13}
                                      className="transition-transform duration-200 group-hover/inq:translate-x-0.5"
                                    />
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

                      <AnimatePresence initial={false}>
                        {mobileServicesExpanded && (
                          <motion.div
                            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="ml-3 space-y-1.5 border-l-2 border-[#3B82F6]/30 pl-3 py-1.5">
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
                                      "flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors duration-200",
                                      activeService
                                        ? "bg-[#E8F1FE] font-semibold text-[#0B1D3A]"
                                        : "text-[#334155] hover:bg-[#F3F8FE] hover:text-[#0B1D3A]"
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors",
                                        activeService
                                          ? "bg-[#1D4ED8] text-white"
                                          : "bg-[#EEF5FC] text-[#1D4ED8]"
                                      )}
                                    >
                                      <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                                    </span>
                                    <span>{service.title}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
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
