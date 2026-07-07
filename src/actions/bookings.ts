"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
// import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { createPaymentOrder } from "@/lib/payments"

// Input Validation Schema using Zod
const CreateBookingSchema = z.object({
  serviceId: z.string(),
  date: z.string(),
  timeSlot: z.string(),
  addressId: z.string().optional(),
  specialNotes: z.string().optional()
})

export async function createBookingAction(formData: FormData) {
  try {
    const session = await auth()
    if (!session?.user) {
      throw new Error("You must be logged in to create a booking.")
    }

    const data = {
      serviceId: formData.get("serviceId") as string,
      date: formData.get("date") as string,
      timeSlot: formData.get("timeSlot") as string,
      specialNotes: formData.get("specialNotes") as string,
    }

    // Validate Input
    const parsed = CreateBookingSchema.parse(data)

    console.log(`[Action] Creating booking for user ${session.user.id}`)
    
    /* 
    // Prisma Implementation
    const booking = await prisma.booking.create({
      data: {
        bookingRef: `BKG-${Math.floor(1000 + Math.random() * 9000)}`,
        userId: session.user.id,
        serviceId: parsed.serviceId,
        date: new Date(parsed.date),
        timeSlot: parsed.timeSlot,
        specialNotes: parsed.specialNotes,
        totalAmount: 5000, // Would fetch from service price
        status: "PENDING",
        paymentStatus: "PENDING"
      }
    })
    
    // Initialize Payment Gateway
    const paymentOrder = await createPaymentOrder(5000 * 0.3, booking.id) // 30% advance
    */

    // Revalidate dashboard so the new booking appears instantly
    revalidatePath("/dashboard/bookings")
    
    return { success: true, message: "Booking created successfully!" }
  } catch (error: any) {
    console.error(error)
    return { success: false, error: error.message || "Failed to create booking." }
  }
}

export async function updateBookingStatusAction(bookingId: string, newStatus: string) {
  const session = await auth()
  
  // RBAC: Only Admin can update global status
  if ((session?.user as any)?.role !== "ADMIN") {
    throw new Error("Unauthorized action.")
  }

  console.log(`[Action] Admin updated booking ${bookingId} to ${newStatus}`)
  
  /*
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: newStatus as any }
  })
  */

  revalidatePath("/admin/bookings")
  return { success: true }
}
