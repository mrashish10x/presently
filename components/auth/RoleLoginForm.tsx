"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  CalendarCheck2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  GraduationCap,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

type LoginRole = "ADMIN" | "TEACHER" | "STUDENT";

const ROLE_CONFIG: Record<
  LoginRole,
  { label: string; destination: string; description: string }
> = {
  ADMIN: {
    label: "Admin",
    destination: "/admin/dashboard",
    description: "Manage your college, teachers, classes and attendance.",
  },
  TEACHER: {
    label: "Teacher",
    destination: "/teacher",
    description: "Manage your classes and mark student attendance.",
  },
  STUDENT: {
    label: "Student",
    destination: "/student",
    description: "View your attendance, subjects and profile.",
  },
};

export default function RoleLoginForm({ role }: { role: LoginRole }) {
  const router = useRouter();
  const { showToast } = useToast();

  const config = ROLE_CONFIG[role];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading || googleLoading) return;

    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        role,
        redirect: false,
      });

      if (!result || result.error) {
        showToast(
          `Login failed. Check your ${config.label.toLowerCase()} credentials.`,
          "error"
        );
        return;
      }

      showToast(`Welcome back, ${config.label}.`, "success");

      router.replace(config.destination);
      router.refresh();
    } catch (error) {
      console.error(`${role} login failed`, error);
      showToast("Could not complete login. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function googleLogin() {
    if (loading || googleLoading) return;

    setGoogleLoading(true);

    try {
      await signIn("google", {
        redirectTo: "/auth-redirect",
      });
    } catch (error) {
      console.error("Google login failed", error);
      showToast("Could not start Google login.", "error");
      setGoogleLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f4] lg:grid lg:grid-cols-[1.05fr_0.95fr]">

      {/* LEFT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 lg:px-12">

        <div className="w-full max-w-[440px]">

          {/* LOGO */}
          <div className="mb-9 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#145c46] shadow-lg shadow-emerald-900/15">
              <CalendarCheck2 className="h-6 w-6 text-white" />
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#172b25]">
                Presently
              </h2>
              <p className="text-xs text-gray-500">
                Attendance Management System
              </p>
            </div>
          </div>

          {/* HEADING */}
          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e5f2eb] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#145c46]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {config.label.toUpperCase()} PORTAL
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#172b25] sm:text-4xl">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
              {config.description}
            </p>
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={submit} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label
                htmlFor={`${role}-email`}
                className="mb-2 block text-sm font-semibold text-[#263b33]"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  id={`${role}-email`}
                  type="email"
                  autoComplete="username"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-13 w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#17654c] focus:ring-4 focus:ring-[#17654c]/10"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor={`${role}-password`}
                className="mb-2 block text-sm font-semibold text-[#263b33]"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  id={`${role}-password`}
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-13 w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#17654c] focus:ring-4 focus:ring-[#17654c]/10"
                />

                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#145c46]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* SIGN IN BUTTON */}
            <Button
              type="submit"
              className="!h-13 w-full !rounded-xl !bg-[#145c46] text-sm font-semibold !text-white shadow-lg shadow-emerald-900/10 transition hover:!bg-[#104b39] hover:shadow-xl"
              size="lg"
              loading={loading}
              disabled={googleLoading}
            >
              Sign in as {config.label}
            </Button>
          </form>

          {/* DIVIDER */}
          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium tracking-wider text-gray-400">
              OR CONTINUE WITH
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

         

          {/* REGISTER LINK */}
          {role === "ADMIN" && (
            <p className="mt-7 text-center text-sm text-gray-500">
              New college?{" "}
              <Link
                href="/register"
                className="font-bold text-[#145c46] hover:underline"
              >
                Create Admin Account
              </Link>
            </p>
          )}

          {/* ROLE SWITCH */}
          <div className="mt-8 border-t border-gray-200 pt-6">

            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-400">
              Other login portals
            </p>

            <div className="grid grid-cols-2 gap-3">

              {role !== "TEACHER" && (
                <Link
                  href="/login/teacher"
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-[#145c46] transition hover:border-[#145c46] hover:bg-[#eaf4ee]"
                >
                  <Users className="h-4 w-4" />
                  Teacher Login
                </Link>
              )}

              {role !== "STUDENT" && (
                <Link
                  href="/login/student"
                  className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-[#145c46] transition hover:border-[#145c46] hover:bg-[#eaf4ee]"
                >
                  <GraduationCap className="h-4 w-4" />
                  Student Login
                </Link>
              )}

              {role !== "ADMIN" && (
                <Link
                  href="/login/admin"
                  className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm font-semibold text-[#145c46] transition hover:border-[#145c46] hover:bg-[#eaf4ee]"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Presently. All rights reserved.
          </p>
        </div>
      </section>

      {/* RIGHT DESIGN SECTION - DESKTOP ONLY */}
      <aside className="relative hidden min-h-screen overflow-hidden bg-[#0b3025] lg:flex lg:items-center lg:justify-center">

        {/* BACKGROUND DECORATION */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-lg px-12 text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-white/10 shadow-2xl backdrop-blur">
            <CalendarCheck2 className="h-10 w-10 text-white" />
          </div>

          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-emerald-100">
            SMART ATTENDANCE PLATFORM
          </span>

          <h2 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white">
            Attendance management,
            <span className="block text-emerald-300">
              made simple.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-emerald-100/70">
            One platform for administrators, teachers and students.
            Manage attendance and stay connected with your institution.
          </p>

          {/* FEATURE CARDS */}
          <div className="mt-12 grid grid-cols-2 gap-4 text-left">

            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur">
              <Users className="mb-4 h-6 w-6 text-emerald-300" />
              <h3 className="font-semibold text-white">
                Easy Management
              </h3>
              <p className="mt-1 text-xs leading-5 text-emerald-100/60">
                Manage students and teachers in one place.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur">
              <ShieldCheck className="mb-4 h-6 w-6 text-emerald-300" />
              <h3 className="font-semibold text-white">
                Secure Access
              </h3>
              <p className="mt-1 text-xs leading-5 text-emerald-100/60">
                Separate portals for every user role.
              </p>
            </div>

          </div>

          <p className="mt-12 text-xs tracking-wide text-emerald-100/40">
            PRESENTLY · SMARTER INSTITUTION MANAGEMENT
          </p>
        </div>
      </aside>
    </main>
  );
}