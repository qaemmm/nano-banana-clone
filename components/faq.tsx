import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Unlike traditional tools, you can describe changes in plain English, and our AI will execute them with unprecedented accuracy while preserving character consistency and scene integrity.",
  },
  {
    question: "How fast is the image generation process?",
    answer:
      "Our optimized neural engine can generate high-quality images in under a second. Most edits complete in 0.5-2 seconds, making Nano Banana one of the fastest AI image editors available.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Our Pro and Enterprise plans include full commercial licensing rights with no attribution required.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "Nano Banana supports all major image formats including JPG, PNG, WebP, and HEIC. You can upload images up to 10MB in size, and we automatically optimize output for web and print use.",
  },
  {
    question: "Is there an API available for developers?",
    answer:
      "Yes! We offer a comprehensive REST API that allows you to integrate Nano Banana's capabilities into your own applications. API access is available on our Pro and Enterprise plans with detailed documentation and SDKs.",
  },
  {
    question: "How does the character consistency feature work?",
    answer:
      "Our proprietary AI model analyzes facial features, body proportions, and style elements to maintain consistent character representation across multiple edits and images. This is perfect for creating AI influencers or maintaining brand consistency.",
  },
]

export function FAQ() {
  return (
    <section className="container py-20 bg-muted/30">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            FAQ
          </Badge>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base font-semibold text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
