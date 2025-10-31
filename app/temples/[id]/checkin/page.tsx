"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function CheckInPage() {
  const params = useParams()
  const router = useRouter()
  const templeId = Number.parseInt(params.id as string)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null)
  const [locationError, setLocationError] = useState("")
  const [cameraActive, setCameraActive] = useState(false)
  const [hasCamera, setHasCamera] = useState(false)

  useEffect(() => {
    // Check if device has camera
    navigator.mediaDevices
      .enumerateDevices()
      .then((devices) => {
        const hasVideoInput = devices.some((device) => device.kind === "videoinput")
        setHasCamera(hasVideoInput)
      })
      .catch(() => setHasCamera(false))

    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
        },
        () => {
          setLocationError("Unable to get your location. Please enable location services.")
        },
      )
    }
  }, [])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
        setCameraActive(false)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setCameraActive(true)
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      setLocationError("Unable to access camera")
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)
        const imageData = canvasRef.current.toDataURL("image/jpeg")
        setUploadedImage(imageData)

        // Stop camera
        if (videoRef.current.srcObject) {
          const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
          tracks.forEach((track) => track.stop())
        }
        setCameraActive(false)
      }
    }
  }

  const handleSubmit = async () => {
    if (!uploadedImage) {
      alert("Please upload or capture a photo")
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call - in production, this would upload to a backend
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Save check-in to localStorage
      const checkIns = JSON.parse(localStorage.getItem("checkIns") || "[]")
      checkIns.push({
        templeId,
        date: new Date().toISOString(),
        photo: uploadedImage,
        notes,
        location,
      })
      localStorage.setItem("checkIns", JSON.stringify(checkIns))

      // Trigger badge earning logic
      const checkInCount = checkIns.length
      const badges = JSON.parse(localStorage.getItem("badges") || "[]")

      if (checkInCount === 1) {
        badges.push({
          id: 1,
          name: "First Steps",
          description: "Check in to your first temple",
          unlockedDate: new Date().toISOString(),
        })
      } else if (checkInCount === 5) {
        badges.push({
          id: 2,
          name: "Temple Explorer",
          description: "Check in to 5 temples",
          unlockedDate: new Date().toISOString(),
        })
      } else if (checkInCount === 10) {
        badges.push({
          id: 3,
          name: "Spiritual Adventurer",
          description: "Check in to 10 temples",
          unlockedDate: new Date().toISOString(),
        })
      }

      localStorage.setItem("badges", JSON.stringify(badges))

      router.push(`/temples/${templeId}/checkin/success`)
    } catch (error) {
      console.error("Error submitting check-in:", error)
      alert("Failed to save check-in. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-secondary to-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <Link href={`/temples/${templeId}`} className="inline-block mb-4 opacity-75 hover:opacity-100">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold">Check In at Temple</h1>
          <p className="text-sm opacity-90 mt-1">Capture your spiritual moment</p>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-2xl mx-auto px-4 py-12">
        <div className="space-y-6">
          {/* Location Status */}
          {location && (
            <Card className="p-4 bg-accent/10 border-accent">
              <div className="flex items-center gap-2">
                <span className="text-lg">📍</span>
                <div>
                  <p className="font-semibold text-sm">Location Detected</p>
                  <p className="text-xs text-foreground/70">
                    {location.lat.toFixed(4)}, {location.lon.toFixed(4)}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {locationError && (
            <Card className="p-4 bg-destructive/10 border-destructive">
              <p className="text-sm text-destructive">{locationError}</p>
            </Card>
          )}

          {/* Photo Upload Section */}
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-4">Upload Your Photo</h2>

                {uploadedImage ? (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden bg-muted h-64">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setUploadedImage(null)
                        if (fileInputRef.current) {
                          fileInputRef.current.value = ""
                        }
                      }}
                      className="w-full bg-transparent"
                    >
                      Change Photo
                    </Button>
                  </div>
                ) : cameraActive ? (
                  <div className="space-y-4">
                    <div className="relative rounded-lg overflow-hidden bg-muted">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        className="w-full h-64 object-cover"
                        style={{ transform: "scaleX(-1)" }}
                      />
                    </div>
                    <canvas ref={canvasRef} className="hidden" />
                    <div className="flex gap-2">
                      <Button
                        onClick={capturePhoto}
                        className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        Capture Photo
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          if (videoRef.current?.srcObject) {
                            const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
                            tracks.forEach((track) => track.stop())
                          }
                          setCameraActive(false)
                        }}
                        className="flex-1 bg-transparent"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {hasCamera && (
                      <Button
                        onClick={startCamera}
                        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        📷 Take Photo with Camera
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full bg-transparent"
                    >
                      📁 Upload from Gallery
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                )}
              </div>

              {/* Notes Section */}
              <div className="pt-4 border-t">
                <label className="block text-sm font-semibold mb-2">Add Notes (Optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your experience at this temple..."
                  className="w-full p-3 rounded-lg border bg-background text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-accent"
                  rows={4}
                />
              </div>

              {/* Submit Button */}
              <Button onClick={handleSubmit} disabled={!uploadedImage || isSubmitting} size="lg" className="w-full">
                {isSubmitting ? "Saving..." : "Complete Check-In & Earn Badge"}
              </Button>
            </div>
          </Card>

          <div className="text-center text-sm text-foreground/70">
            <p>Each photo check-in earns you points toward badges!</p>
          </div>
        </div>
      </section>
    </main>
  )
}
