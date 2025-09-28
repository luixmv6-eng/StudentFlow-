"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import {
  Home,
  GraduationCap,
  ListChecks,
  CalendarDays,
  Settings as SettingsIcon,
  LogOut,
} from "lucide-react"
import * as React from "react"

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ")
}

export default function SiteHeader() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  // Mostrar barra solo si hay sesión y NO estamos en "/"
  const shouldShow = Boolean(user) && pathname !== "/"
  if (!shouldShow) return null

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  // Navegación principal (una única barra)
  const nav = [
    { href: "/", label: "Inicio", icon: Home, match: (p: string) => p === "/" },
    { href: "/dashboard", label: "Panel", icon: GraduationCap, match: (p: string) => p.startsWith("/dashboard") },
    { href: "/tasks", label: "Tareas", icon: ListChecks, match: (p: string) => p.startsWith("/tasks") },
    { href: "/calendar", label: "Calendario", icon: CalendarDays, match: (p: string) => p.startsWith("/calendar") },
    { href: "/settings", label: "Ajustes", icon: SettingsIcon, match: (p: string) => p.startsWith("/settings") },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        {/* Izquierda: links con iconos al lado del nombre */}
        <div className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => {
            const Icon = item.icon
            const active = item.match(pathname || "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden xs:inline">{item.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Derecha: tema + salir */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Salir
          </Button>
        </div>
      </div>
    </header>
  )
}