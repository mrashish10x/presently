"use client";

import { useEffect, useState } from "react";
import {
  RefreshCw,
  AlertCircle,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  School,
  ShieldCheck,
  Mail,
  Building2,
  Sparkles,
  Activity,
} from "lucide-react";

interface DashboardData {
  admin: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
  school: {
    id: string;
    name: string;
  };
  statistics: {
    students: number;
    teachers: number;
    classes: number;
    subjects: number;
    attendance: number;
  };
}

const cards = [
  {
    key: "students",
    title: "Total Students",
    icon: GraduationCap,
    color: "bg-blue-50 text-blue-700",
    description: "Registered students",
  },
  {
    key: "teachers",
    title: "Total Teachers",
    icon: Users,
    color: "bg-emerald-50 text-emerald-700",
    description: "Registered teachers",
  },
  {
    key: "classes",
    title: "Total Classes",
    icon: School,
    color: "bg-violet-50 text-violet-700",
    description: "Available classes",
  },
  {
    key: "subjects",
    title: "Total Subjects",
    icon: BookOpen,
    color: "bg-amber-50 text-amber-700",
    description: "Available subjects",
  },
  {
    key: "attendance",
    title: "Attendance Records",
    icon: ClipboardCheck,
    color: "bg-teal-50 text-teal-800",
    description: "Total attendance entries",
  },
] as const;

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  async function loadDashboard(isRefresh = false) {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await fetch("/api/admin/dashboard", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Dashboard load nahi ho paya.");
      }

      setData(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50">
          <RefreshCw className="h-7 w-7 animate-spin text-[#145c46]" />
        </div>
        <p className="text-sm font-medium text-slate-500">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
          <AlertCircle className="h-7 w-7 text-red-500" />
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-800">
          Dashboard Error
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {error || "Dashboard data unavailable."}
        </p>

        <button
          onClick={() => loadDashboard()}
          className="mt-6 rounded-xl bg-[#145c46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#104b39]"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-8">

      {/* WELCOME SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#104b39] via-[#145c46] to-[#0b3025] p-6 text-white shadow-lg sm:p-8 lg:p-10">

        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
              <Sparkles size={14} />
              ADMIN DASHBOARD
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Welcome back, {data.admin.name}!
            </h1>

            <p className="mt-3 text-sm leading-6 text-emerald-100/75 sm:text-base">
              Manage your institution, monitor attendance and keep
              everything organized from one place.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-emerald-100">
              <Building2 size={17} />
              <span>{data.school.name}</span>
            </div>
          </div>

          <button
            onClick={() => loadDashboard(true)}
            disabled={refreshing}
            className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh Data"}
          </button>

        </div>
      </section>

      {/* SECTION HEADING */}
      <section>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-[#145c46]" />
          <h2 className="text-xl font-bold text-[#172b25]">
            Dashboard Overview
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Your institution's statistics from the database.
        </p>
      </section>

      {/* STATISTICS CARDS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.key}
              className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg sm:p-6"
            >
              <div className="flex items-start justify-between">

                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#172b25] sm:text-4xl">
                    {data.statistics[card.key].toLocaleString("en-IN")}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.color} transition group-hover:scale-110`}
                >
                  <Icon size={24} />
                </div>

              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <p className="text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}

      </section>

      {/* SCHOOL INFORMATION */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

        <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#145c46]">
            <Building2 size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#172b25]">
              School Information
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Your institution and account details
            </p>
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-50 p-3 text-slate-500">
              <School size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                SCHOOL NAME
              </p>
              <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {data.school.name}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-50 p-3 text-slate-500">
              <Users size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                ADMINISTRATOR
              </p>
              <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {data.admin.name}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-50 p-3 text-slate-500">
              <Mail size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                ADMIN EMAIL
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                {data.admin.email}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-50 p-3 text-slate-500">
              <ShieldCheck size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                ACCOUNT ROLE
              </p>

              <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#145c46]">
                {data.admin.role}
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER NOTE */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-2 text-center text-xs text-slate-400">
        <ShieldCheck size={14} className="text-emerald-600" />
        Presently · Secure Institution Management
      </div>

    </div>
  );
}