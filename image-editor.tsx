"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Upload, RotateCw, Download, Undo } from "lucide-react"

interface Filters {
  brightness: number
  contrast: number
  saturation: number
  blur: number
  grayscale: number
  sepia: number
}

export function ImageEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null)
  const [filters, setFilters] = useState<Filters>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    grayscale: 0,
    sepia: 0,
  })

  useEffect(() => {
    if (image) {
      applyFilters()
    }
  }, [filters, image])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        setImage(img)
        setOriginalImage(img)
        drawImage(img)
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const drawImage = (img: HTMLImageElement) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const maxWidth = 800
    const maxHeight = 500
    let width = img.width
    let height = img.height

    if (width > maxWidth) {
      height = (height * maxWidth) / width
      width = maxWidth
    }
    if (height > maxHeight) {
      width = (width * maxHeight) / height
      height = maxHeight
    }

    canvas.width = width
    canvas.height = height
    ctx.drawImage(img, 0, 0, width, height)
  }

  const applyFilters = () => {
    if (!image) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    drawImage(image)

    ctx.filter = `
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      saturate(${filters.saturation}%)
      blur(${filters.blur}px)
      grayscale(${filters.grayscale}%)
      sepia(${filters.sepia}%)
    `

    drawImage(image)

    ctx.filter = "none"
  }

  const rotateImage = () => {
    if (!image) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const tempWidth = canvas.width
    canvas.width = canvas.height
    canvas.height = tempWidth

    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate((90 * Math.PI) / 180)
    ctx.drawImage(image, -image.width / 2, -image.height / 2)
    ctx.setTransform(1, 0, 0, 1, 0, 0)

    const rotatedImg = new Image()
    rotatedImg.crossOrigin = "anonymous"
    rotatedImg.onload = () => {
      setImage(rotatedImg)
    }
    rotatedImg.src = canvas.toDataURL()
  }

  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      grayscale: 0,
      sepia: 0,
    })
    if (originalImage) {
      setImage(originalImage)
    }
  }

  const downloadImage = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = canvas.toDataURL()
    link.click()
  }

  const updateFilter = (key: keyof Filters, value: number) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <Card className="p-6 space-y-5 shadow-lg border-2 border-chart-3/20 bg-chart-3/5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg text-primary">Загрузка и Редактирование</h3>
          <p className="text-sm text-muted-foreground mt-1">Применяйте фильтры и трансформации</p>
        </div>
        <div className="flex gap-2">
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            className="gap-2 rounded-xl shadow-sm"
          >
            <Upload className="h-4 w-4" />
            Загрузить
          </Button>
          {image && (
            <>
              <Button
                onClick={rotateImage}
                variant="outline"
                size="icon"
                className="rounded-xl shadow-sm bg-transparent"
              >
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button
                onClick={resetFilters}
                variant="outline"
                size="icon"
                className="rounded-xl shadow-sm bg-transparent"
              >
                <Undo className="h-4 w-4" />
              </Button>
              <Button
                onClick={downloadImage}
                variant="default"
                size="icon"
                className="rounded-xl shadow-sm bg-chart-3 hover:bg-chart-3/90"
              >
                <Download className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="relative bg-muted/50 rounded-2xl overflow-hidden min-h-[400px] flex items-center justify-center shadow-inner">
        {!image ? (
          <div className="text-center space-y-4 p-8">
            <div className="w-20 h-20 rounded-full bg-chart-3/20 flex items-center justify-center mx-auto shadow-lg">
              <Upload className="h-10 w-10 text-chart-3" />
            </div>
            <div>
              <p className="font-bold text-lg text-primary">Изображение не загружено</p>
              <p className="text-sm text-muted-foreground mt-1">Загрузите изображение для начала редактирования</p>
            </div>
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              className="gap-2 rounded-xl shadow-sm"
            >
              <Upload className="h-4 w-4" />
              Выбрать Изображение
            </Button>
          </div>
        ) : (
          <canvas ref={canvasRef} className="max-w-full max-h-[500px] rounded-xl" />
        )}
      </div>

      {image && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t-2 border-border">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Яркость</span>
              <span className="text-primary font-bold">{filters.brightness}%</span>
            </div>
            <Slider
              value={[filters.brightness]}
              min={0}
              max={200}
              step={1}
              onValueChange={(v) => updateFilter("brightness", v[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Контраст</span>
              <span className="text-primary font-bold">{filters.contrast}%</span>
            </div>
            <Slider
              value={[filters.contrast]}
              min={0}
              max={200}
              step={1}
              onValueChange={(v) => updateFilter("contrast", v[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Насыщенность</span>
              <span className="text-primary font-bold">{filters.saturation}%</span>
            </div>
            <Slider
              value={[filters.saturation]}
              min={0}
              max={200}
              step={1}
              onValueChange={(v) => updateFilter("saturation", v[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Размытие</span>
              <span className="text-primary font-bold">{filters.blur}px</span>
            </div>
            <Slider
              value={[filters.blur]}
              min={0}
              max={10}
              step={0.5}
              onValueChange={(v) => updateFilter("blur", v[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Ч/Б</span>
              <span className="text-primary font-bold">{filters.grayscale}%</span>
            </div>
            <Slider
              value={[filters.grayscale]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => updateFilter("grayscale", v[0])}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground font-medium">Сепия</span>
              <span className="text-primary font-bold">{filters.sepia}%</span>
            </div>
            <Slider
              value={[filters.sepia]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => updateFilter("sepia", v[0])}
            />
          </div>
        </div>
      )}
    </Card>
  )
}
