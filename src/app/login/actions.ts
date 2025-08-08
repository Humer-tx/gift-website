
"use server";

import { z } from "zod";
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function login(formData: FormData) {
  const values = Object.fromEntries(formData.entries());
  
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    console.error("Invalid login data:", parsed.error.flatten().fieldErrors);
    // In a real app, you would redirect back with an error message
    return { success: false, error: "Invalid form data." };
  }

  // Here you would typically handle authentication against a database
  // or an authentication provider like Firebase Auth.
  console.log("Login attempt with:", parsed.data.email);

  // For this example, we'll determine the user's role based on their email
  // and redirect them to the appropriate dashboard.
  const isAdmin = parsed.data.email.endsWith('@giftauto.com');

  cookies().set('isLoggedIn', 'true');
  
  if (isAdmin) {
    redirect('/admin');
  } else {
    redirect('/dashboard');
  }
}

export async function logout() {
  cookies().delete('isLoggedIn');
  redirect('/');
}
