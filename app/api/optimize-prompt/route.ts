import { NextRequest, NextResponse } from 'next/server'

const AI_SYSTEM_PROMPT = `You are an expert AI art prompt optimizer. Your task is to enhance user's simple ideas into professional, detailed prompts for AI image generation.

Your role:
1. Analyze the user's input and understand their creative intent
2. Enhance the prompt with specific details about lighting, composition, style, and technical specifications
3. Add quality descriptors and artistic elements that will improve the generated image
4. Output ONLY the enhanced prompt in English, no explanations or multiple options
5. Focus on making the prompt more specific, detailed, and technically optimized for AI image generation

Guidelines:
- Add specific lighting details (golden hour, soft lighting, cinematic lighting, etc.)
- Include composition and framing details
- Add style and artistic direction
- Include technical specifications (8k, ultra detailed, professional photography, etc.)
- Use comma-separated keywords format
- Do not include markdown formatting or explanations
- Output only the final optimized prompt

Example:
Input: "a cat in garden"
Output: "A beautiful cat sitting in a lush garden, golden hour lighting, soft natural light, detailed fur texture, vibrant flowers, professional photography, 8k resolution, ultra detailed, cinematic composition"

Now, optimize this user prompt: `

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt || prompt.trim() === '') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const apiKey = process.env.DEEPSEEK_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'DEEPSEEK_API_KEY environment variable is not set' },
        { status: 500 }
      )
    }

    // Call DeepSeek API for prompt optimization
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: AI_SYSTEM_PROMPT
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        stream: false
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('DeepSeek API request failed:', response.status, errorText)
      return NextResponse.json(
        { error: `DeepSeek API request failed: ${response.status} - ${errorText}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    const optimizedPrompt = data.choices?.[0]?.message?.content

    if (!optimizedPrompt) {
      return NextResponse.json(
        { error: 'No optimized prompt found in DeepSeek API response' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      optimizedPrompt,
      originalPrompt: prompt
    })
  } catch (error) {
    console.error('Error optimizing prompt:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to optimize prompt' },
      { status: 500 }
    )
  }
}