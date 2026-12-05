"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bookmark, ChevronDown, Menu, X } from "lucide-react";
import { useBuyerState } from "./buyer-state";
import { briefPath } from "../lib/manufacturing-brief";
import { visualGuide } from "../lib/visual-guide";
import { walletInteriors } from "../lib/wallet-visuals";

const groups = [
  {
    label: "Collections",
    description: "Start with a silhouette and the way it opens.",
    image: walletInteriors.d3,
    links: [
      ["/products", "Explore wallet designs"],
      ["/products/compare", "Compare models"],
      ["/products#shortlist", "Collection shortlist"],
    ],
  },
  {
    label: "Manufacturing",
    description: "Follow a wallet from your design brief to sample approval.",
    image: visualGuide.supplier,
    links: [
      ["/private-label-leather-wallets", "Private label"],
      ["/custom-leather-wallet-manufacturer", "Custom development"],
      ["/wholesale-leather-wallets", "Wholesale wallets"],
      ["/manufacturing", "Manufacturing process"],
      ["/sampling", "Sampling and approval"],
      ["/quality-control", "Quality control"],
    ],
  },
  {
    label: "Materials & branding",
    description: "Compare finishes, logo impressions and packaging decisions.",
    image: visualGuide.brownDetail,
    links: [
      ["/materials", "Leather material library"],
      ["/customization", "Wallet customization"],
      ["/customization#branding", "Logo branding"],
      ["/packaging", "Packaging"],
    ],
  },
  {
    label: "Learn & resources",
    description:
      "Keep a practical guide or worksheet beside your sourcing brief.",
    image: visualGuide.folds,
    links: [
      ["/insights", "Knowledge Hub"],
      ["/insights#guides", "Buyer and manufacturing guides"],
      ["/resources", "Buyer resources"],
      ["/resources#templates", "Downloadable templates"],
    ],
  },
];

export default function Navbar() {
  const [active, setActive] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const { shortlist } = useBuyerState();
  const showShortlist = shortlist.length > 0;

  function close() {
    setActive(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (active === null && !mobileOpen) return;
    const handleOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        close();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (mobileOpen) mobileTrigger.current?.focus();
      else if (active !== null) triggers.current[active]?.focus();
      close();
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [active, mobileOpen]);

  return (
    <header
      ref={header}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          close();
      }}
      className="fixed inset-x-0 top-0 z-50 border-b border-eco-brown-200 bg-[#fbf8f1] text-eco-green-900"
    >
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-2 px-4 md:h-[74px] md:px-7">
        <Link
          href="/"
          onClick={close}
          className="flex h-11 shrink-0 items-center gap-1 whitespace-nowrap font-serif text-lg font-bold min-[390px]:text-[1.35rem]"
        >
          <Image
            src="/images/indowoven-logo.png"
            alt=""
            width={38}
            height={38}
            className="h-8 w-8 rounded-full object-cover mix-blend-multiply min-[390px]:h-[38px] min-[390px]:w-[38px]"
          />
          IndoWoven
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 xl:flex"
        >
          <Link href="/" onClick={close} className="nav-target">
            Home
          </Link>
          {groups.map((group, index) => (
            <div key={group.label}>
              <button
                type="button"
                className="nav-target flex items-center gap-1"
                aria-expanded={active === index}
                aria-controls={`desktop-group-${index}`}
                ref={(node) => {
                  triggers.current[index] = node;
                }}
                onClick={() => setActive(active === index ? null : index)}
              >
                {group.label}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div
                id={`desktop-group-${index}`}
                hidden={active !== index}
                className="absolute inset-x-0 top-full border-y border-eco-brown-200 bg-[#fbf8f1] shadow-md"
              >
                <div className="container-custom grid grid-cols-[1fr_2fr_1.4fr] items-center gap-8 py-7">
                  <div>
                    <p className="font-serif text-3xl leading-tight">
                      {group.label}
                    </p>
                    <p className="mt-2 max-w-48 text-sm leading-relaxed text-eco-brown-800">
                      {group.description}
                    </p>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-4">
                    {group.links.map(([href, title]) => (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={close}
                          className="flex min-h-11 items-center gap-2 py-2 text-sm font-semibold hover:underline"
                        >
                          {title}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {active === index && (
                    <Link
                      href={group.links[0][0]}
                      onClick={close}
                      className="relative block aspect-[8/3] overflow-hidden rounded-md bg-[#eee5d7]"
                    >
                      <Image
                        src={group.image.src}
                        alt={group.image.alt}
                        fill
                        sizes="325px"
                        className="object-cover"
                      />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
          <Link href="/about" onClick={close} className="nav-target">
            About
          </Link>
          <Link href="/contact" onClick={close} className="nav-target">
            Contact
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {showShortlist && (
            <Link
              href="/products#shortlist"
              aria-label={`Shortlist, ${shortlist.length} saved`}
              onClick={close}
              className="flex h-11 min-w-11 items-center justify-center gap-1 px-2 text-sm font-semibold"
            >
              <Bookmark size={17} aria-hidden="true" />
              {shortlist.length}
            </Link>
          )}
          <Link
            href={briefPath}
            onClick={close}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-md bg-eco-green-800 px-4 text-sm font-semibold text-white hover:bg-eco-green-900 sm:inline-flex"
          >
            Build your collection
          </Link>
          <Link
            href={briefPath}
            onClick={close}
            className={`hidden min-h-11 items-center whitespace-nowrap rounded-md bg-eco-green-800 px-3 text-xs font-semibold text-white sm:hidden ${showShortlist ? "min-[425px]:inline-flex" : "min-[360px]:inline-flex"}`}
          >
            Build brief
          </Link>
          <button
            ref={mobileTrigger}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setActive(null);
              setMobileOpen(!mobileOpen);
            }}
            className="grid h-11 w-11 place-items-center xl:hidden"
          >
            {mobileOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={23} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-eco-brown-200 bg-[#fbf8f1] px-4 pb-6 shadow-xl md:max-h-[calc(100dvh-74px)] xl:hidden"
      >
        <div className="mx-auto max-w-lg pt-2">
          <Link
            href={briefPath}
            onClick={close}
            className="btn-primary mb-2 mt-3"
          >
            Build your collection
          </Link>
          <Link href="/" onClick={close} className="nav-mobile-link">
            Home
          </Link>
          {groups.map((group) => (
            <details
              key={group.label}
              className="group border-b border-eco-brown-200"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-2 font-semibold">
                {group.label}
                <ChevronDown
                  className="group-open:rotate-180"
                  size={17}
                  aria-hidden="true"
                />
              </summary>
              <ul className="pb-3 pl-3">
                {group.links.map(([href, title]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={close}
                      className="flex min-h-11 items-center py-2 text-sm text-eco-green-800"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <Link href="/about" onClick={close} className="nav-mobile-link">
            About IndoWoven
          </Link>
          <Link href="/contact" onClick={close} className="nav-mobile-link">
            Request a quotation
          </Link>
        </div>
      </nav>
    </header>
  );
}
