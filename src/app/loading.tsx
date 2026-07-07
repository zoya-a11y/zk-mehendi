"use client"

import { Leaf } from "lucide-react"

export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 bg-zk-background flex flex-col items-center justify-center z-50">
      <div className="w-20 h-20 bg-zk-primary rounded-full flex items-center justify-center text-zk-secondary shadow-2xl animate-pulse mb-6">
        <Leaf size={40} className="animate-spin-slow" />
      </div>
      <h2 className="font-heading text-2xl font-bold text-zk-primary tracking-widest uppercase">Loading</h2>
    </div>
  )
}
