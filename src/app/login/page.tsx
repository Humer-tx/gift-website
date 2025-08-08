
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { login } from "./actions";
import { useRouter } from "next/navigation";
import { useRef } from "react";

export default function LoginPage() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const roleRef = useRef<HTMLInputElement>(null);

  const handleLogin = async (role: 'client' | 'admin') => {
    if (formRef.current && roleRef.current) {
      roleRef.current.value = role;
      const formData = new FormData(formRef.current);
      await login(formData);
      router.refresh(); // Force a refresh to re-check auth state and redirect
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] py-12">
      <Card className="w-full max-w-sm mx-auto rounded-xl shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>Welcome back! Please enter your details.</CardDescription>
        </CardHeader>
        <form ref={formRef} onSubmit={(e) => e.preventDefault()}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Forgot your password?
                </Link>
              </div>
              <Input id="password" name="password" type="password" required />
            </div>
            <input type="hidden" name="role" ref={roleRef} />
            <div className="flex flex-col space-y-2">
                <Button type="button" onClick={() => handleLogin('client')} className="w-full rounded-full">
                Login as Client
                </Button>
                <Button type="button" onClick={() => handleLogin('admin')} className="w-full rounded-full" variant="secondary">
                Login as Admin
                </Button>
            </div>
          </CardContent>
        </form>
        <CardFooter className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="underline ml-1">
            Sign up
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
