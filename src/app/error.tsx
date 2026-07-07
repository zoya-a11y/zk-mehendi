"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // In production, log to Sentry or similar
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-zk-background flex flex-col items-center justify-center p-6 text-center">
      <AlertCircle className="text-red-500 mb-6" size={64} />
      <h1 className="font-heading text-4xl font-bold text-zk-primary mb-4">Something went wrong</h1>
      <p className="text-zk-text mb-8 max-w-md">
        An unexpected error occurred. Our technical team has been notified.
        <br/><br/>
        <strong className="text-red-500">{error.message}</strong>
      </p>
      <Button variant="luxury" onClick={() => reset()} className="rounded-full px-8">
        Try again
      </Button>
    </div>
  )
}
