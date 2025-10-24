import { MediaPlayer } from "@/components/media-player"
import { CanvasStudio } from "@/components/canvas-studio"
import { ImageEditor } from "@/components/image-editor"
import { Music, Palette, ImageIcon, Sparkles } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-2 border-primary/10 bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h1 className="text-4xl font-bold text-primary tracking-tight">Мультимедиа Студия</h1>
              <p className="text-base text-muted-foreground">Работа с аудио, видео и изображениями</p>
            </div>
            <div className="flex gap-3 mt-2">
              <div className="px-4 py-2 rounded-2xl bg-secondary text-secondary-foreground text-sm font-medium shadow-sm">
                Аудио
              </div>
              <div className="px-4 py-2 rounded-2xl bg-accent text-accent-foreground text-sm font-medium shadow-sm">
                Видео
              </div>
              <div className="px-4 py-2 rounded-2xl bg-chart-3 text-primary text-sm font-medium shadow-sm">Canvas</div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        <div className="space-y-16">
          {/* Media Players Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm bg-destructive-foreground text-chart-5">
                <Music className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">Медиаплееры</h2>
                
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <MediaPlayer type="audio" />
              <MediaPlayer type="video" />
            </div>
          </section>

          {/* Canvas Studio Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/30 flex items-center justify-center shadow-sm border-destructive-foreground text-destructive-foreground">
                <Palette className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">Canvas Студия</h2>
                
              </div>
            </div>
            <CanvasStudio />
          </section>

          {/* Image Editor Section */}
          <section className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-chart-3/30 flex items-center justify-center shadow-sm">
                <ImageIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-primary">Редактор Изображений</h2>
                
              </div>
            </div>
            <ImageEditor />
          </section>
        </div>
      </main>

      
    </div>
  )
}
