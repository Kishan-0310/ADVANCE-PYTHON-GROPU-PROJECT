'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Video, FileCheck2, Lock, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const router = useRouter();
  const { user, initialized, hydrate } = useAuthStore();

  useEffect(() => {
    if (!initialized) void hydrate();
  }, [initialized, hydrate]);

  useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') router.replace('/admin');
      else if (user.role === 'TEACHER') router.replace('/teacher');
      else router.replace('/student');
    }
  }, [user, router]);

  return (
    <main id="main-content" className="min-h-screen flex flex-col">
      <header className="border-b border-surface-border px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="SPOT LMS Logo" className="w-10 h-10" />
          <div>
            <span className="font-display text-xl font-extrabold text-ink-primary tracking-tight">SPOT LMS</span>
            <p className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
              Privacy & Integrity Platform
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/register/teacher">
            <Button variant="secondary" size="sm">Teacher Registration</Button>
          </Link>
          <Link href="/login">
            <Button size="sm">Sign In</Button>
          </Link>
        </div>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center max-w-5xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-6">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          Production-Ready Role-Based Learning Management System
        </span>
        <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-ink-primary tracking-tight leading-tight">
          Transparent, Secure & Modern Online Learning
        </h1>
        <p className="mt-5 text-base sm:text-lg text-ink-secondary max-w-2xl">
          WebRTC live classrooms, universal lecture playback verification, hardened proctored quizzes,
          real-time chat moderation, teacher verification workflows, assignments, attendance exports, and immutable audit logs.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link href="/login">
            <Button size="lg">
              Enter Portal <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </Link>
          <Link href="/register/teacher">
            <Button size="lg" variant="outline">Apply as Verified Teacher</Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-5 w-full text-left">
          <div className="spot-card p-5 space-y-2">
            <Video className="w-6 h-6 text-emerald-500" aria-hidden="true" />
            <h2 className="font-display font-bold text-ink-primary">Live WebRTC + Video Verification</h2>
            <p className="text-sm text-ink-secondary">
              Real peer-to-peer streaming, screen share, YouTube/Vimeo/Drive/MP4 lecture player, and linear anti-skip watch tracking.
            </p>
          </div>
          <div className="spot-card p-5 space-y-2">
            <Lock className="w-6 h-6 text-sky-500" aria-hidden="true" />
            <h2 className="font-display font-bold text-ink-primary">Hardened Proctored Quizzes</h2>
            <p className="text-sm text-ink-secondary">
              Fullscreen enforcement, visibility, blur, resize, copy/paste, right-click, and DevTools detection with auto-submit & live alerts.
            </p>
          </div>
          <div className="spot-card p-5 space-y-2">
            <FileCheck2 className="w-6 h-6 text-amber-500" aria-hidden="true" />
            <h2 className="font-display font-bold text-ink-primary">Strict RBAC & Privacy Isolation</h2>
            <p className="text-sm text-ink-secondary">
              Students never see peer roll numbers, verification documents, or admin data. Teachers require admin document approval.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
