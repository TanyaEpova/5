"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Pencil, Eraser, Circle, Square, Trash2, Download, Sparkles } from "lucide-react"

type Tool = "pencil" | "eraser" | "circle" | "square"

export function CanvasStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<Tool>("pencil")
  const [color, setColor] = useState("#e879f9")
  const [lineWidth, setLineWidth] = useState(3)
  const [isDrawing, setIsDrawing] = useState(false)
  const [startPos, setStartPos] = useState({ x: 0, y: 0 })
  const [animationRunning, setAnimationRunning] = useState(false)

  const colors = [
    { name: "Pink", value: "#e879f9" },
    { name: "Lime", value: "#a3e635" },
    { name: "Peach", value: "#fb923c" },
    { name: "Blue", value: "#60a5fa" },
    { name: "Purple", value: "#c084fc" },
    { name: "Yellow", value: "#fbbf24" },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setIsDrawing(true)
    setStartPos({ x, y })

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (tool === "pencil" || tool === "eraser") {
      ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color
      ctx.lineWidth = lineWidth
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.lineTo(x, y)
      ctx.stroke()
    }
  }

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (tool === "circle") {
      const radius = Math.sqrt(Math.pow(x - startPos.x, 2) + Math.pow(y - startPos.y, 2))
      ctx.strokeStyle = color
      ctx.lineWidth = lineWidth
      ctx.beginPath()
      ctx.arc(startPos.x, startPos.y, radius, 0, 2 * Math.PI)
      ctx.stroke()
    } else if (tool === "square") {
      const width = x - startPos.x
      const height = y - startPos.y
      ctx.strokeStyle = color
      ctx.lineWidth = lineWidth
      ctx.strokeRect(startPos.x, startPos.y, width, height)
    }

    setIsDrawing(false)
    ctx.closePath()
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const downloadCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement("a")
    link.download = "canvas-drawing.png"
    link.href = canvas.toDataURL()
    link.click()
  }

  const startAnimation = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setAnimationRunning(true)
    clearCanvas()

    let x = 50
    let y = canvas.height / 2
    let dx = 3
    let dy = 2
    const radius = 20

    const animate = () => {
      if (!animationRunning) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fillStyle = color
      ctx.fill()
      ctx.closePath()

      if (x + dx > canvas.width - radius || x + dx < radius) {
        dx = -dx
      }
      if (y + dy > canvas.height - radius || y + dy < radius) {
        dy = -dy
      }

      x += dx
      y += dy

      requestAnimationFrame(animate)
    }

    animate()
  }

  const stopAnimation = () => {
    setAnimationRunning(false)
  }

  return (
    <Card className="p-6 shadow-lg border-2 border-accent/20 bg-accent/5">
      <Tabs defaultValue="draw" className="space-y-5">
        <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 rounded-2xl">
          <TabsTrigger value="draw" className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm">
            Рисование
          </TabsTrigger>
          <TabsTrigger value="animate" className="rounded-xl data-[state=active]:bg-card data-[state=active]:shadow-sm">
            Анимация
          </TabsTrigger>
        </TabsList>

        <TabsContent value="draw" className="space-y-5">
          {/* Drawing Tools */}
          <div className="flex flex-wrap items-center gap-3 p-4 bg-muted/30 rounded-2xl">
            <div className="flex gap-2">
              <Button
                variant={tool === "pencil" ? "default" : "outline"}
                size="icon"
                onClick={() => setTool("pencil")}
                className="h-10 w-10 rounded-xl"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant={tool === "eraser" ? "default" : "outline"}
                size="icon"
                onClick={() => setTool("eraser")}
                className="h-10 w-10 rounded-xl"
              >
                <Eraser className="h-4 w-4" />
              </Button>
              <Button
                variant={tool === "circle" ? "default" : "outline"}
                size="icon"
                onClick={() => setTool("circle")}
                className="h-10 w-10 rounded-xl"
              >
                <Circle className="h-4 w-4" />
              </Button>
              <Button
                variant={tool === "square" ? "default" : "outline"}
                size="icon"
                onClick={() => setTool("square")}
                className="h-10 w-10 rounded-xl"
              >
                <Square className="h-4 w-4" />
              </Button>
            </div>

            <div className="h-8 w-px bg-border" />

            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`w-9 h-9 rounded-xl transition-all hover:scale-110 shadow-sm ${
                    color === c.value ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110" : ""
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                />
              ))}
            </div>

            <div className="h-8 w-px bg-border" />

            <div className="flex items-center gap-3 min-w-36">
              <span className="text-sm font-medium text-foreground">Размер:</span>
              <Slider value={[lineWidth]} min={1} max={20} step={1} onValueChange={(v) => setLineWidth(v[0])} />
            </div>

            <div className="h-8 w-px bg-border" />

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={clearCanvas}
                className="h-10 w-10 rounded-xl shadow-sm bg-transparent"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={downloadCanvas}
                className="h-10 w-10 rounded-xl shadow-sm bg-transparent"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="w-full h-96 border-2 border-border rounded-2xl cursor-crosshair bg-white shadow-inner"
          />
        </TabsContent>

        <TabsContent value="animate" className="space-y-5">
          <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-2xl">
            <Button
              onClick={animationRunning ? stopAnimation : startAnimation}
              className="gap-2 rounded-xl shadow-sm bg-accent hover:bg-accent/90"
            >
              <Sparkles className="h-4 w-4" />
              {animationRunning ? "Остановить" : "Запустить"} Анимацию
            </Button>
            <p className="text-sm text-muted-foreground">
              Анимация прыгающего шарика с использованием requestAnimationFrame()
            </p>
          </div>

          <canvas ref={canvasRef} className="w-full h-96 border-2 border-border rounded-2xl bg-white shadow-inner" />
        </TabsContent>
      </Tabs>
    </Card>
  )
}
