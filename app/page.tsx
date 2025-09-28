"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Calendar, Camera, CheckSquare, GraduationCap, Plus, Star } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export default function WelcomePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [showFeatures, setShowFeatures] = useState(false)

  useEffect(() => {
    if (!isLoading && user) {
      router.push("/dashboard")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <GraduationCap className="h-12 w-12 text-purple-600 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600 dark:text-gray-300">Cargando StudyFlow...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return null // Will redirect to dashboard
  }

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Gestión de Materias",
      description: "Organiza todas tus asignaturas en un solo lugar",
    },
    {
      icon: <CheckSquare className="h-8 w-8" />,
      title: "Tareas y Notas",
      description: "Crea tareas con notas detalladas y recordatorios",
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Calendario Inteligente",
      description: "Programa fechas de entrega y nunca olvides una tarea",
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Fotos en Notas",
      description: "Añade imágenes a tus notas y descripciones",
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Seguimiento de Progreso",
      description: "Visualiza tu progreso académico en tiempo real",
    },
    {
      icon: <Plus className="h-8 w-8" />,
      title: "Y mucho más...",
      description: "Funciones adicionales para optimizar tu estudio",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-8 w-8 text-purple-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">StudyFlow</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => router.push("/auth")}>
                Iniciar Sesión
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Star className="h-4 w-4" />
            Tu agenda estudiantil inteligente
          </div>

          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
            Organiza tu vida académica con <span className="text-purple-600">StudyFlow</span>
          </h2>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto text-pretty">
            La aplicación definitiva para estudiantes que quieren mantener sus materias, tareas y fechas de entrega
            perfectamente organizadas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
              onClick={() => router.push("/auth")}
            >
              Comenzar ahora
            </Button>
            <Button variant="outline" size="lg" onClick={() => setShowFeatures(!showFeatures)}>
              Ver características
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div
          className={`transition-all duration-500 ${showFeatures ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {showFeatures && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-3 bg-purple-100 dark:bg-purple-900 rounded-full w-fit">
                      <div className="text-purple-600 dark:text-purple-400">{feature.icon}</div>
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto border-0 shadow-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">¿Listo para transformar tu forma de estudiar?</h3>
              <p className="text-purple-100 mb-6">
                Únete a miles de estudiantes que ya organizan su vida académica con StudyFlow
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="bg-white text-purple-600 hover:bg-gray-100"
                onClick={() => router.push("/auth")}
              >
                Empezar gratis
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
