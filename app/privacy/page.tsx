"use strict";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppColors } from "@/lib/colors";

export default function PrivacyPolicy() {
  const colors = AppColors.dark;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header */}
      <header
        className="px-6 py-20 border-b"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      >
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="mb-10 w-12 h-12 flex items-center justify-center rounded-2xl transition-all hover:scale-110 shadow-lg"
            style={{ backgroundColor: colors.surfaceSecondary }}
          >
            <ArrowLeft className="w-6 h-6" style={{ color: colors.text }} />
          </Link>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white">
            Privacy <span style={{ color: colors.primary }}>Policy</span>
          </h1>
          <p className="text-sm mt-6 font-bold uppercase tracking-[0.2em] opacity-40 text-white">
            Last Updated: February 3, 2026
          </p>
        </div>
      </header>

      <main className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed mb-16 font-medium text-white/70">
            At FitApp, we take your privacy seriously. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your
            information when you use our mobile application and services.
          </p>

          <div className="space-y-8">
            <Section
              title="1. Information We Collect"
              content="We collect information that you provide directly to us, including:
  • Personal credentials (name, email, phone number) through Clerk authentication.
  • Profile information such as fitness goals, certifications (for trainers), and profile pictures.
  • Transactional information regarding subscriptions and payments."
              colors={colors}
            />

            <Section
              title="2. Google Calendar Integration"
              content="FitApp offers integration with Google Calendar to sync your training sessions. When granted permission:
  • We access your calendar events to identify availability and manage bookings.
  • We do not store your Google account credentials.
  • You can revoke this access at any time through your Google account settings or within FitApp."
              colors={colors}
            />

            <Section
              title="3. How We Use Your Data"
              content="We use the collected data for various purposes:
  • To provide and maintain our Service.
  • To facilitate bookings and communication between trainers and clients.
  • To process payments and prevent fraudulent transactions.
  • To notify you about changes to our service or important updates."
              colors={colors}
            />

            <Section
              title="4. Data Storage and Security"
              content="Your data is stored securely using industry-standard encryption. We use Convex for our database and Clerk for authentication, both of which maintain rigorous security standards to protect your information."
              colors={colors}
            />

            <Section
              title="5. Third-Party Services"
              content="We may employ third-party companies and individuals due to the following reasons:
  • To facilitate our Service (e.g., Clerk for Auth, Convex for Database, Razorpay/Polar for Payments).
  • To perform Service-related services.
  • To assist us in analyzing how our Service is used."
              colors={colors}
            />

            <Section
              title="6. Your Rights & Choices"
              content="You have the right to:
  • Access the personal data we hold about you.
  • Request the correction of inaccurate personal data.
  • Request the deletion of your account and associated data.
  • Opt-out of marketing communications."
              colors={colors}
            />

            <Section
              title="7. Contact Us"
              content="If you have any questions about this Privacy Policy, please contact us at:
  Email: privacy@fitapp.com
  Support: help.fitapp.com"
              colors={colors}
            />
          </div>

          <div
            className="mt-20 pt-10 border-t"
            style={{ borderColor: colors.border }}
          >
            <p className="text-center text-sm font-bold opacity-30 text-white">
              © 2026 FitApp Global Inc.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({ title, content, colors }: any) {
  return (
    <div
      className="p-10 rounded-[32px] border transition-all hover:bg-white/2"
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderColor: colors.border,
      }}
    >
      <h2 className="text-2xl font-black mb-6 text-white italic tracking-tight">
        {title}
      </h2>
      <div className="text-lg leading-relaxed font-medium text-white/50 whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}
