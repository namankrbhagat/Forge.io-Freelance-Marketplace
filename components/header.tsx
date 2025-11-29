"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Zap, Menu } from "lucide-react"
import { AnimeNavBar } from "@/components/ui/anime-navbar"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"

const AnimatedNavLink = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive?: boolean }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      className="group relative inline-flex h-5 text-sm overflow-hidden cursor-pointer"
    >
      <div className={`flex flex-col transition-transform duration-300 ease-out ${isActive ? "-translate-y-1/2" : "group-hover:-translate-y-1/2"}`}>
        <span className="text-muted-foreground h-5 flex items-center">{children}</span>
        <span className="text-foreground h-5 flex items-center font-medium">{children}</span>
      </div>
    </a>
  )
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -35% 0px", // Adjusts the active area to be more central
      threshold: 0.1
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section)
    })

    window.addEventListener("scroll", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  const navLinksData = [
    { label: "Features", href: "#features" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
  ]

  const handleMobileNavClick = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" })
      }, 300)
    }
  }

  return (
    <nav
      className={`fixed top-12 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out
        ${isScrolled
          ? "py-3"
          : "py-4"
        }
        bg-background/60 backdrop-blur-2xl border border-border/40 rounded-2xl 
        shadow-lg shadow-primary/5
        hover:shadow-xl hover:shadow-primary/10
        hover:border-border/60
        w-[calc(100%-2rem)] sm:w-auto
      `}
    >
      <div className="flex items-center justify-between px-6 sm:px-8 gap-x-6 sm:gap-x-8">


        {/* Logo */}
        <a
          href="/"
          className={`flex items-center gap-2 transition-all duration-300 hover:scale-105
            ${isScrolled ? "" : ""}
          `}
        >
          <Avatar className="h-10 w-10 border border-primary/20 shadow-sm">
            <AvatarImage src="/logo.jpg" alt="Forge.io" />
            <AvatarFallback className="bg-primary text-primary-foreground font-bold">F</AvatarFallback>
          </Avatar>
          <span className="font-bold text-xl text-foreground">Forge.io</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <AnimeNavBar
            items={navLinksData.map(link => ({ name: link.label, url: link.href }))}
            defaultActive="#features"
            activeTab={activeSection}
            onTabChange={(tab) => {
              const element = document.querySelector(tab)
              if (element) {
                element.scrollIntoView({ behavior: "smooth" })
              }
            }}
          />
        </div>

        {/* Desktop CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button className="px-4 py-2 text-sm border border-border/50 bg-muted/30 text-muted-foreground rounded-full hover:border-border hover:text-foreground hover:bg-muted/50 transition-all duration-300 cursor-pointer">
            Log In
          </button>
          <div className="relative group">
            <div className="absolute inset-0 -m-1 rounded-full bg-primary/20 opacity-0 blur-lg pointer-events-none transition-all duration-300 ease-out group-hover:opacity-70 group-hover:blur-xl group-hover:-m-2"></div>
            <button className="relative z-10 px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 shadow-sm cursor-pointer">
              Sign Up
            </button>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/logo.jpg" alt="Forge.io" />
                    <AvatarFallback>F</AvatarFallback>
                  </Avatar>
                  Forge.io
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-8">
                <div className="flex flex-col gap-4">
                  {navLinksData.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        handleMobileNavClick(link.href)
                      }}
                      className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="h-px bg-border" />
                <div className="flex flex-col gap-4">
                  <Button variant="outline" className="w-full rounded-full">
                    Log In
                  </Button>
                  <Button className="w-full rounded-full">
                    Sign Up
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Bottom glass reflection effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/5 to-transparent"></div>
    </nav>
  )
}
