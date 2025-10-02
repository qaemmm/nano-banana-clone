import { NextRequest, NextResponse } from 'next/server'

interface VolcesImageResponse {
  created: number
  data: Array<{
    url: string
    revised_prompt: string
    size: string
  }>
}

export async function POST(request: NextRequest) {
  try {
    const { prompt, uploadedImage } = await request.json()

    if (!prompt || prompt.trim() === '') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const apiKey = process.env.ARK_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'ARK_API_KEY environment variable is not set' },
        { status: 500 }
      )
    }

    // Build request body for Volces API
    const requestBody: any = {
      model: 'ep-20251002143355-9kspk',
      prompt: prompt,
      size: '2K',
      stream: false,
      response_format: 'url',
      watermark: true
    }

    // Add image if provided for image-to-image generation
    if (uploadedImage) {
      requestBody.image = uploadedImage
    }

    console.log('Sending request to Volces API:', JSON.stringify(requestBody, null, 2))

    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/images/generations', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('API request failed:', response.status, errorText)
      return NextResponse.json(
        { error: `API request failed: ${response.status} - ${errorText}` },
        { status: response.status }
      )
    }

    const data: VolcesImageResponse = await response.json()
    console.log('API response:', JSON.stringify(data, null, 2))

    // Extract image URL from the response
    if (data.data && data.data.length > 0 && data.data[0].url) {
      return NextResponse.json({ imageUrl: data.data[0].url })
    }

    return NextResponse.json(
      { error: 'No image URL found in API response' },
      { status: 500 }
    )
  } catch (error) {
    console.error('Error generating image:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate image' },
      { status: 500 }
    )
  }
}