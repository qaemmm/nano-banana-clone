"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Upload, ImageIcon, Wand2, Loader2, X, Sparkles } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleOptimizePrompt = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt to optimize")
      return
    }

    setIsOptimizing(true)
    try {
      const response = await fetch('/api/optimize-prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to optimize prompt')
      }

      // Directly set the optimized prompt to the input field
      setPrompt(data.optimizedPrompt)
      toast.success("Prompt optimized successfully!")
    } catch (error) {
      console.error("Optimization error:", error)
      toast.error(error instanceof Error ? error.message : "Failed to optimize prompt")
    } finally {
      setIsOptimizing(false)
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt")
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          uploadedImage: uploadedImage || undefined
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setGeneratedImages(prev => [...prev, data.imageUrl])
      toast.success("Image generated successfully!")
    } catch (error) {
      console.error("Generation error:", error)
      toast.error(error instanceof Error ? error.message : "Failed to generate image")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="editor" className="container py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            Get Started
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Try The AI Editor
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🎨</span>
                Prompt Engine
              </CardTitle>
              <CardDescription>Begin with your image and AI-powered editing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="image-upload" className="mb-2 block text-sm font-medium">
                  Upload Image
                </Label>
                <div className="relative">
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 p-8 transition-colors hover:bg-muted"
                  >
                    <div className="relative group">
                      {uploadedImage ? (
                        <>
                          <img src={uploadedImage || "/placeholder.svg"} alt="Uploaded" className="max-h-48 rounded-lg" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()
                              setUploadedImage(null)
                            }}
                            className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </>
                      ) : (
                        <>
                          <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">Add Image</span>
                          <span className="text-xs text-muted-foreground">Max 10MB</span>
                        </>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <Label htmlFor="prompt" className="text-sm font-medium">
                    Main Prompt
                  </Label>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      NEW
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleOptimizePrompt}
                      disabled={isGenerating || isOptimizing || !prompt.trim()}
                      className="h-6 px-2 text-xs"
                    >
                      {isOptimizing ? (
                        <>
                          <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                          Optimizing...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-1 h-3 w-3" />
                          Optimize
                        </>
                      )}
                    </Button>
                  </div>
                </div>
                <Textarea
                  id="prompt"
                  placeholder="A futuristic city powered by nano-technology, golden hour lighting, ultra detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              {/* Reference Image feature commented out - currently only supports single image */}
              {/* <div className="space-y-2">
                <Label className="text-sm font-medium">Reference Image: 0/9</Label>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50 p-8">
                  <div className="text-center">
                    <ImageIcon className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Add Image</span>
                  </div>
                </div>
              </div> */}

              <div className="flex gap-2">
                <Button
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                  size="lg"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Now
                    </>
                  )}
                </Button>
                {generatedImages.length > 0 && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setGeneratedImages([])}
                    className="px-4"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">🖼️</span>
                Output Gallery
              </CardTitle>
              <CardDescription>Your ultra-fast AI creations appear instantly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="min-h-[400px]">
                {generatedImages.length === 0 ? (
                  <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/50">
                    <div className="text-center">
                      <ImageIcon className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
                      <h3 className="mb-2 text-lg font-semibold text-foreground">Ready for instant generation</h3>
                      <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                    {generatedImages.map((imageUrl, index) => (
                      <div key={index} className="group relative overflow-hidden rounded-lg border bg-muted/50">
                        <img
                          src={imageUrl}
                          alt={`Generated image ${index + 1}`}
                          className="h-auto w-full object-cover transition-transform group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <p className="text-sm font-medium text-white">Generated Image {index + 1}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
