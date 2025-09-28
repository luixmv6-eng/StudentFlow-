"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  GraduationCap,
  Home,
  BookOpen,
  CheckSquare,
  Calendar,
  Settings,
  Bell,
  Download,
  Trash2,
  User,
} from "lucide-react"
import { useTheme } from "next-themes"

interface UserSettings {
  notifications: boolean
  emailReminders: boolean
  darkMode: boolean
  autoSave: boolean
  userName: string
  userEmail: string
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [settings, setSettings] = useState<UserSettings>({
    notifications: true,
    emailReminders: false,
    darkMode: false,
    autoSave: true,
    userName: "",
    userEmail: "",
  })

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("studyflow-settings")
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings)
      setSettings(parsed)
      if (parsed.darkMode !== (theme === "dark")) {
        setTheme(parsed.darkMode ? "dark" : "light")
      }
    }
  }, [theme, setTheme])

  // Save settings to localStorage
  const saveSettings = (newSettings: UserSettings) => {
    setSettings(newSettings)
    localStorage.setItem("studyflow-settings", JSON.stringify(newSettings))
    if (newSettings.darkMode !== (theme === "dark")) {
      setTheme(newSettings.darkMode ? "dark" : "light")
    }
  }

  const exportData = () => {
    const subjects = localStorage.getItem("studyflow-subjects") || "[]"
    const tasks = localStorage.getItem("studyflow-tasks") || "[]"
    const settingsData = localStorage.getItem("studyflow-settings") || "{}"

    const exportData = {
      subjects: JSON.parse(subjects),
      tasks: JSON.parse(tasks),
      settings: JSON.parse(settingsData),
      exportDate: new Date().toISOString(),
    }

    const dataStr = JSON.stringify(exportData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `studyflow-backup-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string)
        if (importedData.subjects) {
          localStorage.setItem("studyflow-subjects", JSON.stringify(importedData.subjects))
        }
        if (importedData.tasks) {
          localStorage.setItem("studyflow-tasks", JSON.stringify(importedData.tasks))
        }
        if (importedData.settings) {
          localStorage.setItem("studyflow-settings", JSON.stringify(importedData.settings))
          setSettings(importedData.settings)
        }
        alert("Datos importados correctamente. Recarga la página para ver los cambios.")
      } catch (error) {
        alert("Error al importar los datos. Verifica que el archivo sea válido.")
      }
    }
    reader.readAsText(file)
  }

  const clearAllData = () => {
    if (confirm("¿Estás seguro de que quieres eliminar todos los datos? Esta acción no se puede deshacer.")) {
      localStorage.removeItem("studyflow-subjects")
      localStorage.removeItem("studyflow-tasks")
      localStorage.removeItem("studyflow-settings")
      alert("Todos los datos han sido eliminados. Recarga la página.")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => (window.location.href = "/")}>
                <Home className="h-4 w-4 mr-2" />
                Inicio
              </Button>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-8 w-8 text-purple-600" />
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">StudyFlow</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/dashboard")}>
                <BookOpen className="h-4 w-4 mr-2" />
                Materias
              </Button>
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/tasks")}>
                <CheckSquare className="h-4 w-4 mr-2" />
                Tareas
              </Button>
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/calendar")}>
                <Calendar className="h-4 w-4 mr-2" />
                Calendario
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-8">
          <Settings className="h-8 w-8 text-purple-600" />
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Configuración</h2>
            <p className="text-gray-600 dark:text-gray-300">Personaliza tu experiencia con StudyFlow</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-purple-600" />
                <CardTitle>Perfil</CardTitle>
              </div>
              <CardDescription>Información personal y de contacto</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="userName">Nombre</Label>
                <Input
                  id="userName"
                  value={settings.userName}
                  onChange={(e) => saveSettings({ ...settings, userName: e.target.value })}
                  placeholder="Tu nombre"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="userEmail">Email</Label>
                <Input
                  id="userEmail"
                  type="email"
                  value={settings.userEmail}
                  onChange={(e) => saveSettings({ ...settings, userEmail: e.target.value })}
                  placeholder="tu@email.com"
                />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-purple-600" />
                <CardTitle>Notificaciones</CardTitle>
              </div>
              <CardDescription>Configura cómo quieres recibir recordatorios</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Notificaciones del navegador</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Recibe alertas sobre tareas próximas</p>
                </div>
                <Switch
                  checked={settings.notifications}
                  onCheckedChange={(checked) => saveSettings({ ...settings, notifications: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Recordatorios por email</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Enviar resúmenes semanales por correo</p>
                </div>
                <Switch
                  checked={settings.emailReminders}
                  onCheckedChange={(checked) => saveSettings({ ...settings, emailReminders: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* App Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de la App</CardTitle>
              <CardDescription>Personaliza el comportamiento de la aplicación</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Modo oscuro</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Cambia entre tema claro y oscuro</p>
                </div>
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => {
                    const newSettings = { ...settings, darkMode: checked }
                    saveSettings(newSettings)
                  }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Guardado automático</Label>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Guarda cambios automáticamente</p>
                </div>
                <Switch
                  checked={settings.autoSave}
                  onCheckedChange={(checked) => saveSettings({ ...settings, autoSave: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Datos</CardTitle>
              <CardDescription>Exporta, importa o elimina tus datos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Button onClick={exportData} variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar Datos
                </Button>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Descarga una copia de seguridad de todos tus datos
                </p>
              </div>

              <Separator />

              <div className="grid gap-2">
                <Label htmlFor="import-file">Importar Datos</Label>
                <Input id="import-file" type="file" accept=".json" onChange={importData} className="cursor-pointer" />
                <p className="text-xs text-gray-600 dark:text-gray-400">Restaura datos desde un archivo de respaldo</p>
              </div>

              <Separator />

              <div className="grid gap-2">
                <Button onClick={clearAllData} variant="destructive" className="w-full">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Eliminar Todos los Datos
                </Button>
                <p className="text-xs text-gray-600 dark:text-gray-400">Esta acción no se puede deshacer</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* App Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Información de la App</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <Label className="font-medium">Versión</Label>
                <p className="text-gray-600 dark:text-gray-400">1.0.0</p>
              </div>
              <div>
                
                
              </div>
          
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
