import { Suspense } from "react";
import { BrandMark } from "@/components/layout/BrandMark";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background lg:flex-row">
      <div className="flex flex-col items-center justify-center gap-5 bg-sidebar px-6 py-10 text-center lg:w-[44%]">
        <BrandMark className="h-20 w-20 rounded-2xl p-2.5 lg:h-28 lg:w-28 lg:rounded-3xl lg:p-3.5" />
        <div>
          <p className="text-2xl font-bold text-white lg:text-[28px]">CHAWY CRM</p>
          <p className="mt-1 text-sidebar-foreground">ระบบหลังบ้านสมาชิก</p>
        </div>
      </div>
      <main className="flex flex-1 items-start justify-center px-4 py-10 lg:items-center">
        <div className="w-full max-w-[400px] rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h1 className="mb-6 text-2xl font-bold">เข้าสู่ระบบ</h1>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
