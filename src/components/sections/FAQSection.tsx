"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion"

const faqs = [
  {
    question: "How much does Bridal Mehendi cost?",
    answer: "Our Bridal Mehendi packages are customized based on the intricacy and length of the design. Packages typically start from ₹3,000. Please contact us for a detailed quote based on your specific requirements."
  },
  {
    question: "Do you provide home service?",
    answer: "Yes, absolutely! We specialize in premium home service across Bangalore, allowing you to enjoy your mehendi session in the comfort of your own home."
  },
  {
    question: "Which areas in Bangalore do you serve?",
    answer: "We serve almost all major areas in Bangalore including Indiranagar, Koramangala, Jayanagar, HSR Layout, Whitefield, JP Nagar, and Malleshwaram. Travel charges may apply for very distant locations."
  },
  {
    question: "How long does the Mehendi stain last?",
    answer: "With our 100% natural and organic henna, the stain typically lasts between 7 to 14 days depending on your skin type and aftercare. We provide complete aftercare instructions to ensure the darkest stain possible."
  },
  {
    question: "How early should I book before my wedding?",
    answer: "For bridal mehendi, we recommend booking at least 1 to 2 months in advance, especially during peak wedding seasons, to ensure your dates are secured."
  }
]

export function FAQSection() {
  return (
    <section className="py-24 bg-zk-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold text-zk-primary mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-zk-text">
            Everything you need to know about our premium mehendi services.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b border-zk-primary/10">
              <AccordionTrigger className="text-left font-semibold text-zk-dark hover:text-zk-primary transition-colors text-lg py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-zk-text leading-relaxed pb-6 text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
