"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Home,
  BookOpen,
  CheckSquare,
  CalendarIcon,
  Clock,
  AlertCircle,
} from "lucide-react"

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

const monthNames = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
]

const dayNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

const priorityColors = {
  low: "bg-green-100 text-green-800 border-green-200",
  medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  high: "bg-red-100 text-red-800 border-red-200",
}

export default function CalendarPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [view, setView] = useState<"month" | "week">("month")

  // Load data from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("studyflow-tasks")
    const savedSubjects = localStorage.getItem("studyflow-subjects")

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
    if (savedSubjects) {
      setSubjects(JSON.parse(savedSubjects))
    }
  }, [])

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

  const toggleTaskCompletion = (taskId: string) => {
    const updatedTasks = tasks.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task))
    setTasks(updatedTasks)
    localStorage.setItem("studyflow-tasks", JSON.stringify(updatedTasks))
  }

  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => {
      if (!task.dueDate) return false
      const taskDate = new Date(task.dueDate)
      return taskDate.toDateString() === date.toDateString()
    })
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isOverdue = (task: Task) => {
    if (!task.dueDate || task.completed) return false
    return new Date(task.dueDate) < new Date()
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const getWeekDays = (date: Date) => {
    const startOfWeek = new Date(date)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day
    startOfWeek.setDate(diff)

    const weekDays = []
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek)
      day.setDate(startOfWeek.getDate() + i)
      weekDays.push(day)
    }
    return weekDays
  }

  const selectedDateTasks = selectedDate ? getTasksForDate(selectedDate) : []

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
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Calendar Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Calendario</h2>
            <p className="text-gray-600 dark:text-gray-300">Visualiza tus tareas y fechas de entrega</p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={view === "month" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("month")}
              className={view === "month" ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              Mes
            </Button>
            <Button
              variant={view === "week" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("week")}
              className={view === "week" ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              Semana
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl dark:text-white">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setCurrentDate(new Date())}>
                      Hoy
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {view === "month" ? (
                  <div className="grid grid-cols-7 gap-1">
                    {/* Day headers */}
                    {dayNames.map((day) => (
                      <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                        {day}
                      </div>
                    ))}

                    {/* Calendar days */}
                    {getDaysInMonth(currentDate).map((day, index) => {
                      if (!day) {
                        return <div key={index} className="p-2 h-24" />
                      }

                      const dayTasks = getTasksForDate(day)
                      const isSelected = selectedDate?.toDateString() === day.toDateString()

                      return (
                        <div
                          key={day.toISOString()}
                          className={`p-2 h-24 border rounded cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 ${
                            isToday(day)
                              ? "bg-purple-50 border-purple-200 dark:bg-purple-900/30 dark:border-purple-700"
                              : "border-gray-200 dark:border-gray-600"
                          } ${isSelected ? "ring-2 ring-purple-500" : ""}`}
                          onClick={() => setSelectedDate(day)}
                        >
                          <div
                            className={`text-sm font-medium mb-1 ${isToday(day) ? "text-purple-600 dark:text-purple-400" : "text-gray-900 dark:text-white"}`}
                          >
                            {day.getDate()}
                          </div>
                          <div className="space-y-1">
                            {dayTasks.slice(0, 2).map((task) => (
                              <div
                                key={task.id}
                                className={`text-xs p-1 rounded truncate ${
                                  isOverdue(task)
                                    ? "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200"
                                    : task.completed
                                      ? "bg-gray-100 text-gray-600 line-through dark:bg-gray-700 dark:text-gray-400"
                                      : priorityColors[task.priority]
                                }`}
                                title={task.title}
                              >
                                {task.title}
                              </div>
                            ))}
                            {dayTasks.length > 2 && (
                              <div className="text-xs text-gray-500 dark:text-gray-400">+{dayTasks.length - 2} más</div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="grid grid-cols-7 gap-1">
                    {/* Week view headers */}
                    {dayNames.map((day) => (
                      <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                        {day}
                      </div>
                    ))}

                    {/* Week days */}
                    {getWeekDays(currentDate).map((day) => {
                      const dayTasks = getTasksForDate(day)
                      const isSelected = selectedDate?.toDateString() === day.toDateString()

                      return (
                        <div
                          key={day.toISOString()}
                          className={`p-2 h-32 border rounded cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 ${
                            isToday(day)
                              ? "bg-purple-50 border-purple-200 dark:bg-purple-900/30 dark:border-purple-700"
                              : "border-gray-200 dark:border-gray-600"
                          } ${isSelected ? "ring-2 ring-purple-500" : ""}`}
                          onClick={() => setSelectedDate(day)}
                        >
                          <div
                            className={`text-sm font-medium mb-2 ${isToday(day) ? "text-purple-600 dark:text-purple-400" : "text-gray-900 dark:text-white"}`}
                          >
                            {day.getDate()}
                          </div>
                          <div className="space-y-1">
                            {dayTasks.map((task) => (
                              <div
                                key={task.id}
                                className={`text-xs p-1 rounded truncate ${
                                  isOverdue(task)
                                    ? "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200"
                                    : task.completed
                                      ? "bg-gray-100 text-gray-600 line-through dark:bg-gray-700 dark:text-gray-400"
                                      : priorityColors[task.priority]
                                }`}
                                title={task.title}
                              >
                                {task.title}
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Date Tasks */}
            {selectedDate && (
              <Card className="dark:bg-gray-800 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-lg dark:text-white">
                    {selectedDate.toLocaleDateString("es-ES", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardTitle>
                  <CardDescription className="dark:text-gray-400">
                    {selectedDateTasks.length} tarea{selectedDateTasks.length !== 1 ? "s" : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedDateTasks.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-sm">No hay tareas para este día</p>
                  ) : (
                    <div className="space-y-3">
                      {selectedDateTasks.map((task) => (
                        <div key={task.id} className="border rounded p-3 dark:border-gray-600">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => toggleTaskCompletion(task.id)}
                                className="rounded"
                              />
                              <div className={`w-3 h-3 rounded-full ${getColorClass(task.subjectColor)}`} />
                            </div>
                            {isOverdue(task) && <AlertCircle className="h-4 w-4 text-red-500" />}
                          </div>
                          <h4
                            className={`font-medium text-sm mb-1 dark:text-white ${task.completed ? "line-through text-gray-500 dark:text-gray-400" : ""}`}
                          >
                            {task.title}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{task.subjectName}</p>
                          {task.dueDate && (
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                              <Clock className="h-3 w-3" />
                              {new Date(task.dueDate).toLocaleTimeString("es-ES", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          )}
                          <Badge className={`mt-2 ${priorityColors[task.priority]}`} variant="outline">
                            {task.priority === "low" ? "Baja" : task.priority === "medium" ? "Media" : "Alta"}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Upcoming Tasks */}
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg dark:text-white">Próximas Tareas</CardTitle>
                <CardDescription className="dark:text-gray-400">
                  Tareas pendientes en los próximos 7 días
                </CardDescription>
              </CardHeader>
              <CardContent>
                {(() => {
                  const upcomingTasks = tasks
                    .filter((task) => {
                      if (!task.dueDate || task.completed) return false
                      const taskDate = new Date(task.dueDate)
                      const today = new Date()
                      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
                      return taskDate >= today && taskDate <= nextWeek
                    })
                    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                    .slice(0, 5)

                  return upcomingTasks.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-sm">No hay tareas próximas</p>
                  ) : (
                    <div className="space-y-3">
                      {upcomingTasks.map((task) => (
                        <div key={task.id} className="border rounded p-3 dark:border-gray-600">
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-3 h-3 rounded-full ${getColorClass(task.subjectColor)}`} />
                            {isOverdue(task) && <AlertCircle className="h-4 w-4 text-red-500" />}
                          </div>
                          <h4 className="font-medium text-sm mb-1 dark:text-white">{task.title}</h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{task.subjectName}</p>
                          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <CalendarIcon className="h-3 w-3" />
                            {new Date(task.dueDate).toLocaleDateString("es-ES", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                })()}
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="dark:bg-gray-800 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg dark:text-white">Leyenda</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 border border-green-200 rounded dark:bg-green-900/50 dark:border-green-700"></div>
                    <span className="dark:text-gray-300">Prioridad Baja</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-100 border border-yellow-200 rounded dark:bg-yellow-900/50 dark:border-yellow-700"></div>
                    <span className="dark:text-gray-300">Prioridad Media</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-100 border border-red-200 rounded dark:bg-red-900/50 dark:border-red-700"></div>
                    <span className="dark:text-gray-300">Prioridad Alta</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-50 border border-purple-200 rounded dark:bg-purple-900/30 dark:border-purple-700"></div>
                    <span className="dark:text-gray-300">Día actual</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <span className="dark:text-gray-300">Tarea vencida</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
