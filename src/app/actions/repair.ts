"use server";

import { api } from "../../../convex/_generated/api";
import { ConvexHttpClient } from "convex/browser";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function submitRepairRequest(formData: FormData) {
  const customerName = formData.get("customerName") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const deviceType = formData.get("deviceType") as string;
  const issueDescription = formData.get("issueDescription") as string;
  const county = formData.get("county") as string;
  const town = formData.get("town") as string;
  const hpField = formData.get("hp_field") as string;

  // 1. Honeypot check
  if (hpField) {
    return { success: false, error: "Bot detected" };
  }

  // 2. Server-side validation
  if (!customerName || !email || !phone || !deviceType) {
    return { success: false, error: "Missing required fields" };
  }

  // 3. Robust email and phone validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^(\+254|0)[17]\d{8}$/; // Kenyan phone format

  if (!emailRegex.test(email)) {
    return { success: false, error: "Invalid email address" };
  }

  if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
    return { success: false, error: "Invalid Kenyan phone number" };
  }

  try {
    const repairId = await convex.mutation(api.repair_requests.create, {
      customerName,
      email,
      phone,
      deviceType,
      issueDescription,
      county,
      town,
    });

    return { success: true, repairId };
  } catch (error) {
    console.error("Repair request submission failed:", error);
    return { success: false, error: "Failed to submit request" };
  }
}
