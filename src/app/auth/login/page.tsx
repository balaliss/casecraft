import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/dashboard");

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50">
      <div className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-8">
        <h1 className="text-xl font-semibold tracking-tight">Sign in to Casecraft</h1>
        <p className="mt-2 text-sm text-stone-500">
          Enter your email — we&apos;ll send a magic link.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
