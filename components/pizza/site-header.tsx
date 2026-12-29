"use client"

import Link from "next/link"
import { Navigation } from "./navigation"
import { HamburgerMenu } from "./hamburger-menu"

export function SiteHeader() {
  return (
    <>
      <header className="max-w-4xl w-full mx-auto px-6 pt-10 pb-4 relative">
        {/* פינה שמאל */}
        <div className="absolute top-10 left-6 w-8 h-8 border-t-2 border-l-2 border-border pointer-events-none" />

        {/* המבורגר בפינה ימין */}
        <div className="absolute top-10 right-6">
          <HamburgerMenu />
        </div>

        <Link href="/">
          <span
            className="block text-5xl md:text-6xl font-black text-primary tracking-tighter leading-none text-center hover:text-foreground transition-colors duration-200"
            style={{ fontFamily: 'Impact, "Arial Black", sans-serif', letterSpacing: "-0.03em" }}
          >
            SLICE AFTER SLICE
          </span>
        </Link>
      </header>

      <div className="max-w-4xl w-full mx-auto px-6 pb-6">
        <Navigation />
      </div>
    </>
  )
}
