"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Maximize } from "lucide-react"

interface MediaPlayerProps {
  type: "audio" | "video"
}

export function MediaPlayer({ type }: MediaPlayerProps) {
  const mediaRef = useRef<HTMLAudioElement | HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)

  const mediaSrc =
    type === "audio"
      ? "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      : "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"

  useEffect(() => {
    const media = mediaRef.current
    if (!media) return

    const updateTime = () => setCurrentTime(media.currentTime)
    const updateDuration = () => setDuration(media.duration)
    const handleEnded = () => setIsPlaying(false)

    media.addEventListener("timeupdate", updateTime)
    media.addEventListener("loadedmetadata", updateDuration)
    media.addEventListener("ended", handleEnded)

    return () => {
      media.removeEventListener("timeupdate", updateTime)
      media.removeEventListener("loadedmetadata", updateDuration)
      media.removeEventListener("ended", handleEnded)
    }
  }, [])

  const togglePlay = () => {
    const media = mediaRef.current
    if (!media) return

    if (isPlaying) {
      media.pause()
    } else {
      media.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const media = mediaRef.current
    if (!media) return
    media.currentTime = value[0]
    setCurrentTime(value[0])
  }

  const handleVolumeChange = (value: number[]) => {
    const media = mediaRef.current
    if (!media) return
    const newVolume = value[0]
    media.volume = newVolume
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const media = mediaRef.current
    if (!media) return
    media.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const skip = (seconds: number) => {
    const media = mediaRef.current
    if (!media) return
    media.currentTime = Math.max(0, Math.min(duration, media.currentTime + seconds))
  }

  const toggleFullscreen = () => {
    const media = mediaRef.current
    if (!media || type !== "video") return
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      media.requestFullscreen()
    }
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <Card
      className={`p-6 space-y-5 shadow-lg border-2 ${type === "audio" ? "border-secondary/20 bg-secondary/5" : "border-accent/20 bg-accent/5"}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-11 h-11 rounded-2xl text-foreground bg-destructive-foreground ${type === "audio" ? "bg-secondary" : "bg-accent"} flex items-center justify-center shadow-md`}
        >
          {type === "audio" ? (
            <Volume2 className="h-6 w-6 text-secondary-foreground" />
          ) : (
            <Play className="h-6 w-6 text-accent-foreground" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-primary capitalize">{type === "audio" ? "Аудио" : "Видео"} Плеер</h3>
          
        </div>
      </div>

      {/* Media Element */}
      <div className="relative bg-muted rounded-2xl overflow-hidden shadow-inner">
        {type === "audio" ? (
          <div className="h-52 flex items-center justify-center">
            <audio ref={mediaRef as React.RefObject<HTMLAudioElement>} src={mediaSrc} />
            <div className="text-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-secondary/20 flex items-center justify-center mx-auto shadow-lg">
                <Volume2 className="h-12 w-12 text-secondary" />
              </div>
              <p className="text-sm text-muted-foreground font-medium">Sample Audio Track</p>
            </div>
          </div>
        ) : (
          <video ref={mediaRef as React.RefObject<HTMLVideoElement>} src={mediaSrc} className="w-full aspect-video" />
        )}
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <Slider
          value={[currentTime]}
          max={duration || 100}
          step={0.1}
          onValueChange={handleSeek}
          className="cursor-pointer"
        />
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => skip(-10)} className="h-10 w-10 rounded-xl shadow-sm">
            <SkipBack className="h-4 w-4" />
          </Button>
          <Button
            variant="default"
            size="icon"
            onClick={togglePlay}
            className={`h-12 w-12 rounded-xl shadow-md ${type === "audio" ? "bg-secondary hover:bg-secondary/90" : "bg-accent hover:bg-accent/90"}`}
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </Button>
          <Button variant="outline" size="icon" onClick={() => skip(10)} className="h-10 w-10 rounded-xl shadow-sm">
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleMute} className="h-10 w-10 rounded-xl">
              {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.01}
              onValueChange={handleVolumeChange}
              className="w-24"
            />
          </div>

          {type === "video" && (
            <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="h-10 w-10 rounded-xl">
              <Maximize className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
