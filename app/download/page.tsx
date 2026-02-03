"use strict";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Smartphone, ShieldCheck, Zap } from "lucide-react";
import { AppColors } from "@/lib/colors";

export default function DownloadPage() {
  const colors = AppColors.dark;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header */}
      <nav
        className="px-6 h-24 flex items-center justify-between border-b"
        style={{ borderColor: colors.border }}
      >
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 shadow-lg"
            style={{ backgroundColor: colors.surfaceSecondary }}
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-bold uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
            Back to Home
          </span>
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-3xl w-full">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-2xl"
            style={{ backgroundColor: colors.primary }}
          >
            <Smartphone className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white mb-6">
            Get the <span style={{ color: colors.primary }}>FitApp</span>
          </h1>
          <p className="text-xl text-white/50 mb-12 max-w-xl mx-auto font-medium">
            Take your training to the next level with our high-performance
            mobile application. Build for athletes, by athletes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 text-left">
            <FeatureItem
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Verified APK"
              description="Secure, scanned, and production-ready build for Android devices."
              colors={colors}
            />
            <FeatureItem
              icon={<Zap className="w-6 h-6" />}
              title="Instant Setup"
              description="Lightweight installation with automatic cloud synchronization."
              colors={colors}
            />
          </div>

          <div className="space-y-6">
            <a
              href="/release/fitapp-v1.0.apk"
              download
              className="inline-flex items-center gap-4 px-12 py-6 rounded-3xl font-black text-2xl text-white transition-all hover:scale-105 shadow-2xl shadow-orange-500/20"
              style={{ backgroundColor: colors.primary }}
            >
              DOWNLOAD APK
              <span className="text-xs px-2 py-1 rounded bg-black/20 font-bold uppercase tracking-widest">
                v1.0
              </span>
            </a>
            <p className="text-sm font-bold uppercase tracking-widest text-white/20">
              Compatible with Android 10 and above
            </p>
          </div>
        </div>

        <div className="mt-32 p-10 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-sm max-w-xl mx-auto">
          <h3 className="text-white font-bold mb-4">Installation Guide</h3>
          <ol className="text-white/40 text-sm space-y-3 text-left list-decimal list-inside font-medium">
            <li>Download the APK file to your device.</li>
            <li>
              Enable "Install from Unknown Sources" in your device settings if
              prompted.
            </li>
            <li>Open the file and follow the installation instructions.</li>
            <li>Log in with your existing account to sync your data.</li>
          </ol>
        </div>
      </main>

      <footer
        className="py-10 text-center border-t text-xs font-bold uppercase tracking-widest text-white/20"
        style={{ borderColor: colors.border }}
      >
        © 2026 FitApp Global. Secured by Enterprise Protection.
      </footer>
    </div>
  );
}

function FeatureItem({ icon, title, description, colors }: any) {
  return (
    <div
      className="p-6 rounded-2xl border"
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderColor: colors.border,
      }}
    >
      <div className="mb-4" style={{ color: colors.primary }}>
        {icon}
      </div>
      <h4 className="text-white font-black mb-2 italic">{title}</h4>
      <p className="text-sm text-white/40 font-medium leading-relaxed">
        {description}
      </p>
    </div>
  );
}
