"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Dumbbell, ArrowRight, Calendar, TrendingUp, Zap } from "lucide-react";
import { AppColors } from "@/lib/colors";

export default function HomePage() {
  const colors = AppColors.dark;

  const handleAction = (e: React.MouseEvent) => {
    e.preventDefault();
    alert("Stay tuned! Our beta is launching soon.");
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      {/* Navigation Header */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl"
        style={{
          backgroundColor: `${colors.background}B3`,
          borderColor: colors.border,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-2xl transition-transform hover:scale-105">
              <Image
                src="/images/logo.png"
                alt="FitApp Logo"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className="text-2xl font-black italic tracking-tighter"
              style={{ color: colors.text }}
            >
              FIT<span style={{ color: colors.primary }}>APP</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {["How it Works", "Pricing"].map((item) => (
              <Link
                key={item}
                href={
                  item === "How it Works"
                    ? "/how-it-works"
                    : `#${item.toLowerCase()}`
                }
                className="text-sm font-bold uppercase tracking-widest transition-colors hover:opacity-80"
                style={{ color: colors.textSecondary }}
              >
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/download"
              className="hidden sm:flex items-center gap-2 group"
            >
              <span className="text-xs font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
                DOWNLOAD APP
              </span>
            </Link>
            <button
              onClick={handleAction}
              className="px-8 py-3 rounded-2xl font-black transition-all hover:scale-105 hover:shadow-orange-500/20 shadow-xl"
              style={{ backgroundColor: colors.primary, color: "white" }}
            >
              GET STARTED
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/home_hero.png"
              alt="Fitness Hero"
              fill
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, rgba(13, 13, 18, 0.85), rgba(13, 13, 18, 0.4), ${colors.background})`,
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-3xl">
                <div className="inline-flex px-5 py-2 rounded-full border mb-8 bg-white/5 border-white/10 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-white/60">
                    The Premium Coaching Ecosystem
                  </span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[1.1] text-white animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                  Dominate Your
                  <br />
                  <span style={{ color: colors.primary }}>Potential.</span>
                </h1>
                <p className="text-lg md:text-xl mb-10 leading-relaxed font-medium max-w-xl text-white/70 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
                  Experience the next generation of boutique personal training.
                  Seamlessly bridging elite trainers with dedicated performers
                  through intelligent workflows.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
                  <button
                    onClick={handleAction}
                    className="px-8 h-14 rounded-lg flex items-center justify-center gap-2 font-bold text-white transition-all hover:scale-105 shadow-2xl hover:shadow-orange-500/40"
                    style={{
                      background: `linear-gradient(to right, ${colors.primary}, ${colors.primaryLight})`,
                    }}
                  >
                    START TRAINING
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <Link
                    href="/download"
                    className="px-8 h-14 rounded-lg border-2 border-white/20 flex items-center justify-center bg-white/5 text-white font-bold transition-all hover:bg-white/10"
                  >
                    GET APK
                  </Link>
                </div>
              </div>

              <div className="hidden lg:flex justify-center items-center">
                <div className="relative w-[500px] h-[500px] animate-in fade-in zoom-in duration-1000 delay-500">
                  <div
                    className="absolute inset-0 rounded-full blur-[100px] opacity-20"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <Image
                    src="/icon.png"
                    alt="FitApp Logo Large"
                    fill
                    className="object-contain drop-shadow-[0_0_80px_rgba(255,87,34,0.4)] relative z-10"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="py-32"
          style={{ backgroundColor: colors.background }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-24 gap-10">
              <div className="flex-1">
                <p
                  className="text-sm font-black uppercase tracking-[0.4em] mb-6"
                  style={{ color: colors.primary }}
                >
                  Capabilities
                </p>
                <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
                  Engineered for
                  <br />
                  <span style={{ color: colors.primary }}>Peak Results.</span>
                </h2>
              </div>
              <p className="text-lg max-w-sm leading-relaxed font-medium text-white/60">
                We built our platform using high-performance architecture to
                ensure you spend less time managing and more time growing your
                craft.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Calendar className="w-6 h-6" />}
                title="Google Sync"
                description="Zero latency calendar synchronization. Manage your sessions across devices with enterprise-grade reliability."
                colors={colors}
              />
              <FeatureCard
                icon={<TrendingUp className="w-6 h-6" />}
                title="Performance Logs"
                description="Granular tracking for every set, rep, and macro. Visualize progress with interactive real-time charting."
                colors={colors}
              />
              <FeatureCard
                icon={<Zap className="w-6 h-6" />}
                title="Instant Chat"
                description="Encrypted direct communication channel between trainers and their roster. Send instructions in a flash."
                colors={colors}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="py-32 border-t"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/logo.png"
                    alt="FitApp Logo"
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className="text-4xl font-black italic tracking-tighter"
                  style={{ color: colors.text }}
                >
                  FIT<span style={{ color: colors.primary }}>APP</span>
                </span>
              </div>
              <p className="text-xl mb-10 leading-relaxed font-bold tracking-tight text-white/60">
                Pushing boundaries. Redefining limits.
                <br />
                Empowering the next generation.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <FooterColumn
                title="Product"
                links={["How it Works", "Download APK"]}
                colors={colors}
              />
              <FooterColumn
                title="Legal"
                links={["Privacy", "Terms"]}
                colors={colors}
              />
              <FooterColumn
                title="Support"
                links={["saimanideep.ch12345@gmail.com"]}
                colors={colors}
              />
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
            <p className="text-lg font-bold text-white/30">
              © 2026 FitApp Global. Beyond Potential.
            </p>
            <div className="flex gap-10">
              <span className="text-[10px] font-black tracking-[0.3em] text-white/20 uppercase">
                Premium Coaching Ecosystem
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, colors }: any) {
  return (
    <div
      className="p-10 rounded-[32px] border relative overflow-hidden group transition-all hover:-translate-y-2 hover:shadow-2xl"
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderColor: colors.border,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner transition-colors group-hover:bg-orange-500/20"
        style={{ backgroundColor: `${colors.primary}15` }}
      >
        <div style={{ color: colors.primary }}>{icon}</div>
      </div>
      <h3 className="text-2xl font-black mb-4 tracking-tighter text-white">
        {title}
      </h3>
      <p className="text-base leading-relaxed font-medium text-white/50">
        {description}
      </p>

      <div
        className="absolute -bottom-16 -right-16 w-48 h-48 opacity-[0.03] rounded-full transition-transform group-hover:scale-150"
        style={{ backgroundColor: colors.primary }}
      />
    </div>
  );
}

function FooterColumn({ title, links, colors }: any) {
  return (
    <div>
      <h4
        className="font-black text-xs uppercase tracking-[0.4em] mb-10"
        style={{ color: colors.primary }}
      >
        {title}
      </h4>
      <ul className="space-y-6">
        {links.map((link: string) => (
          <li key={link}>
            <Link
              href={
                link === "Privacy"
                  ? "/privacy"
                  : link === "Terms"
                    ? "/terms"
                    : link === "How it Works"
                      ? "/how-it-works"
                      : link === "Download APK"
                        ? "/download"
                        : link.includes("@")
                          ? `mailto:${link}`
                          : "#"
              }
              className="text-base font-bold transition-colors hover:text-white break-all md:break-normal"
              style={{ color: colors.textSecondary }}
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
