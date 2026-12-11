import { LoginForm } from "@/components/login-form";
import { Suspense } from "react";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9faf6]" />}>
      <LoginForm />
    </Suspense>
  );
}
