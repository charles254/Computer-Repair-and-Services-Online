"use server";

import { cookies } from "next/headers";
import { cache } from "react";

const STAFF_PASSPHRASE = process.env.STAFF_PASSPHRASE || "TECHPOINT254";

export async function authenticateStaff(passphrase: string) {
  if (passphrase === STAFF_PASSPHRASE) {
    const cookieStore = await cookies();
    cookieStore.set("staff_session", "authorized_2026", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24, // 24 hours
    });
    return { success: true };
  }
  return { success: false };
}

export async function logoutStaff() {
  const cookieStore = await cookies();
  if (!cookieStore.has("staff_session")) {
    throw new Error("Not authenticated");
  }
  cookieStore.delete("staff_session");
  return { success: true };
}

export const checkStaffAuth = cache(async () => {
  const cookieStore = await cookies();
  return cookieStore.has("staff_session");
});
