"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  GraduationCap,
  Calendar,
  CheckSquare,
  Home,
  TrendingUp,
  Clock,
  AlertCircle,
  Target,
  Award,
} from "lucide-react"
import { Textarea } from "@/components/ui/textarea"

interface Subject {
  id: string
  name: string
  color: string
  professor: string
  schedule: string
  description: string
  credits: number
  createdAt: Date
}

interface Task {
  id: string
  title: string
  description: string
  subjectId: string
  subjectName: string
  subjectColor: string
  dueDate: string
  priority: "low" | "medium" | "high"
  completed: boolean
  images: string[]
  createdAt: Date
}

const colorOptions = [
  { value: "blue", label: "Azul", class: "bg-blue-500" },
  { value: "green", label: "Verde", class: "bg-green-500" },
  { value: "purple", label: "Púrpura", class: "bg-purple-500" },
  { value: "red", label: "Rojo", class: "bg-red-500" },
  { value: "yellow", label: "Amarillo", class: "bg-yellow-500" },
  { value: "pink", label: "Rosa", class: "bg-pink-500" },
  { value: "indigo", label: "Índigo", class: "bg-indigo-500" },
  { value: "orange", label: "Naranja", class: "bg-orange-500" },
]

export default function DashboardPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    color: "blue",
    professor: "",
    schedule: "",
    description: "",
    credits: 3,
  })

  // Load data from localStorage
  useEffect(() => {
    const savedSubjects = localStorage.getItem("studyflow-subjects")
    const savedTasks = localStorage.getItem("studyflow-tasks")
    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects))
    }
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  // Save subjects to localStorage whenever subjects change
  useEffect(() => {
    localStorage.setItem("studyflow-subjects", JSON.stringify(subjects))
  }, [subjects])

  const resetForm = () => {
    setFormData({
      name: "",
      color: "blue",
      professor: "",
      schedule: "",
      description: "",
      credits: 3,
    })
  }

  const handleAddSubject = () => {
    if (!formData.name.trim()) return

    const newSubject: Subject = {
      id: Date.now().toString(),
      name: formData.name,
      color: formData.color,
      professor: formData.professor,
      schedule: formData.schedule,
      description: formData.description,
      credits: formData.credits,
      createdAt: new Date(),
    }

    setSubjects((prev) => [...prev, newSubject])
    resetForm()
    setIsAddDialogOpen(false)
  }

  const handleEditSubject = () => {
    if (!editingSubject || !formData.name.trim()) return

    setSubjects((prev) =>
      prev.map((subject) => (subject.id === editingSubject.id ? { ...subject, ...formData } : subject)),
    )

    resetForm()
    setEditingSubject(null)
  }

  const handleDeleteSubject = (id: string) => {
    setSubjects((prev) => prev.filter((subject) => subject.id !== id))
  }

  const openEditDialog = (subject: Subject) => {
    setFormData({
      name: subject.name,
      color: subject.color,
      professor: subject.professor,
      schedule: subject.schedule,
      description: subject.description,
      credits: subject.credits,
    })
    setEditingSubject(subject)
  }

  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: "bg-blue-500",
      green: "bg-green-500",
      purple: "bg-purple-500",
      red: "bg-red-500",
      yellow: "bg-yellow-500",
      pink: "bg-pink-500",
      indigo: "bg-indigo-500",
      orange: "bg-orange-500",
    }
    return colorMap[color] || "bg-blue-500"
  }

  // Calculate statistics
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false
    return new Date(task.dueDate) < new Date()
  }).length

  const upcomingTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false
    const taskDate = new Date(task.dueDate)
    const today = new Date()
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
    return taskDate >= today && taskDate <= nextWeek
  }).length

  const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0)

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
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/tasks")}>
                <CheckSquare className="h-4 w-4 mr-2" />
                Tareas
              </Button>
              <Button variant="outline" size="sm" onClick={() => (window.location.href = "/calendar")}>
                <Calendar className="h-4 w-4 mr-2" />
                Calendario
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Panel de Control</h2>
            <p className="text-gray-600 dark:text-gray-300">Resumen de tu progreso académico</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 dark:bg-gray-800 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Materias</CardTitle>
              <BookOpen className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{subjects.length}</div>
              <p className="text-xs text-muted-foreground">{totalCredits} créditos totales</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 dark:bg-gray-800 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tareas Completadas</CardTitle>
              <Target className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedTasks}</div>
              <p className="text-xs text-muted-foreground">de {totalTasks} tareas</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 dark:bg-gray-800 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progreso General</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completionRate}%</div>
              <Progress value={completionRate} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 dark:bg-gray-800 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Próximas Tareas</CardTitle>
              <Clock className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingTasks}</div>
              <p className="text-xs text-muted-foreground">esta semana</p>
            </CardContent>
          </Card>
        </div>

        {/* Alerts Section */}
        {(overdueTasks > 0 || upcomingTasks > 0) && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Alertas</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overdueTasks > 0 && (
                <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20 animate-pulse-soft">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                      <CardTitle className="text-red-800 dark:text-red-200">Tareas Vencidas</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-red-700 dark:text-red-300">
                      Tienes {overdueTasks} tarea{overdueTasks !== 1 ? "s" : ""} vencida{overdueTasks !== 1 ? "s" : ""}.
                      Revisa tu lista de tareas.
                    </p>
                    <Button
                      size="sm"
                      className="mt-3 bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
                      onClick={() => (window.location.href = "/tasks")}
                    >
                      Ver Tareas
                    </Button>
                  </CardContent>
                </Card>
              )}

              {upcomingTasks > 0 && (
                <Card className="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                      <CardTitle className="text-orange-800 dark:text-orange-200">Próximas Entregas</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-orange-700 dark:text-orange-300">
                      Tienes {upcomingTasks} tarea{upcomingTasks !== 1 ? "s" : ""} para esta semana.
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-3 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white dark:border-orange-400 dark:text-orange-400 dark:hover:bg-orange-600 dark:hover:text-white bg-transparent"
                      onClick={() => (window.location.href = "/calendar")}
                    >
                      Ver Calendario
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Subjects Section */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Mis Materias</h3>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Añadir Materia
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Añadir Nueva Materia</DialogTitle>
                <DialogDescription>Completa la información de tu nueva asignatura</DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nombre de la materia</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="ej. Matemáticas Avanzadas"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="professor">Profesor</Label>
                  <Input
                    id="professor"
                    value={formData.professor}
                    onChange={(e) => setFormData((prev) => ({ ...prev, professor: e.target.value }))}
                    placeholder="ej. Dr. García"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="schedule">Horario</Label>
                  <Input
                    id="schedule"
                    value={formData.schedule}
                    onChange={(e) => setFormData((prev) => ({ ...prev, schedule: e.target.value }))}
                    placeholder="ej. Lun-Mié-Vie 10:00-12:00"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="credits">Créditos</Label>
                  <Input
                    id="credits"
                    type="number"
                    min="1"
                    max="10"
                    value={formData.credits}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, credits: Number.parseInt(e.target.value) || 3 }))
                    }
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="color">Color</Label>
                  <Select
                    value={formData.color}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, color: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {colorOptions.map((color) => (
                        <SelectItem key={color.value} value={color.value}>
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full ${color.class}`} />
                            {color.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">Descripción (opcional)</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Descripción de la materia..."
                    rows={3}
                  />
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleAddSubject} className="bg-purple-600 hover:bg-purple-700">
                  Añadir Materia
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Subjects Grid */}
        {subjects.length === 0 ? (
          <Card className="text-center py-12 animate-fade-in-up dark:bg-gray-800 dark:border-gray-700">
            <CardContent>
              <BookOpen className="h-16 w-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No tienes materias registradas
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Comienza añadiendo tu primera materia para organizar tu agenda académica
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)} className="bg-purple-600 hover:bg-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Añadir Primera Materia
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject, index) => {
              const subjectTasks = tasks.filter((task) => task.subjectId === subject.id)
              const completedSubjectTasks = subjectTasks.filter((task) => task.completed).length
              const subjectProgress =
                subjectTasks.length > 0 ? Math.round((completedSubjectTasks / subjectTasks.length) * 100) : 0

              return (
                <Card
                  key={subject.id}
                  className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in-up dark:bg-gray-800 dark:border-gray-700"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${getColorClass(subject.color)}`} />
                        <div>
                          <CardTitle className="text-lg dark:text-white">{subject.name}</CardTitle>
                          <CardDescription className="dark:text-gray-400">{subject.professor}</CardDescription>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => openEditDialog(subject)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSubject(subject.id)}
                          className="text-red-600 hover:text-red-700 dark:text-red-400 hover:dark:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {subject.schedule && (
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Calendar className="h-4 w-4" />
                          {subject.schedule}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{subject.credits} créditos</Badge>
                        {subjectTasks.length > 0 && (
                          <div className="flex items-center gap-2">
                            <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                            <span className="text-sm font-medium">{subjectProgress}%</span>
                          </div>
                        )}
                      </div>
                      {subjectTasks.length > 0 && (
                        <div>
                          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <span>Progreso</span>
                            <span>
                              {completedSubjectTasks}/{subjectTasks.length} tareas
                            </span>
                          </div>
                          <Progress value={subjectProgress} className="h-2" />
                        </div>
                      )}
                      {subject.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                          {subject.description}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog open={!!editingSubject} onOpenChange={() => setEditingSubject(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Editar Materia</DialogTitle>
              <DialogDescription>Modifica la información de tu asignatura</DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Nombre de la materia</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="ej. Matemáticas Avanzadas"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-professor">Profesor</Label>
                <Input
                  id="edit-professor"
                  value={formData.professor}
                  onChange={(e) => setFormData((prev) => ({ ...prev, professor: e.target.value }))}
                  placeholder="ej. Dr. García"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-schedule">Horario</Label>
                <Input
                  id="edit-schedule"
                  value={formData.schedule}
                  onChange={(e) => setFormData((prev) => ({ ...prev, schedule: e.target.value }))}
                  placeholder="ej. Lun-Mié-Vie 10:00-12:00"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-credits">Créditos</Label>
                <Input
                  id="edit-credits"
                  type="number"
                  min="1"
                  max="10"
                  value={formData.credits}
                  onChange={(e) => setFormData((prev) => ({ ...prev, credits: Number.parseInt(e.target.value) || 3 }))}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-color">Color</Label>
                <Select
                  value={formData.color}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, color: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {colorOptions.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full ${color.class}`} />
                          {color.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="edit-description">Descripción (opcional)</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Descripción de la materia..."
                  rows={3}
                />
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setEditingSubject(null)}>
                Cancelar
              </Button>
              <Button onClick={handleEditSubject} className="bg-purple-600 hover:bg-purple-700">
                Guardar Cambios
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
