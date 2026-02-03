"use strict";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AppColors } from "@/lib/colors";

export default function TermsOfService() {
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
            Terms of <span style={{ color: colors.primary }}>Service</span>
          </h1>
          <p className="text-sm mt-6 font-bold uppercase tracking-[0.2em] opacity-40 text-white">
            Last Updated: February 3, 2026
          </p>
        </div>
      </header>

      <main className="flex-1 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed mb-16 font-medium text-white/70">
            Please read these Terms of Service carefully before using the FitApp
            mobile application. Your access to and use of the service is
            conditioned on your acceptance of and compliance with these Terms.
          </p>

          <div className="space-y-10">
            <Section
              title="1. Acceptance of Terms"
              content="By accessing or using FitApp, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service."
              colors={colors}
            />

            <Section
              title="2. User Eligibility"
              content="You must be at least 18 years of age to use this service. By using FitApp, you represent and warrant that you have the right, authority, and capacity to enter into this agreement."
              colors={colors}
            />

            <Section
              title="3. User Accounts"
              content="When you create an account with us, you must provide accurate, complete, and current information. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our service."
              colors={colors}
            />

            <Section
              title="4. Trainer-Client Interactions"
              content="FitApp facilitates connections between fitness trainers and clients. 
  • Trainers are independent service providers and not employees of FitApp.
  • FitApp is not responsible for the quality, safety, or legality of the training services provided.
  • Any disputes arising from training sessions must be resolved directly between the trainer and the client."
              colors={colors}
            />

            <Section
              title="5. Fees and Payments"
              content="Certain aspects of the service may be provided for a fee:
  • All payments are processed through third-party payment processors.
  • You agree to provide current, complete, and accurate purchase and account information for all purchases.
  • Refund policies are determined by the individual trainer unless otherwise specified."
              colors={colors}
            />

            <Section
              title="6. Prohibited Conduct"
              content="You agree not to:
  • Use the service for any illegal purpose.
  • Post or transmit any content that is offensive, harmful, or violates the rights of others.
  • Attempt to interfere with the proper functioning of the service.
  • Use any automated means to access the service."
              colors={colors}
            />

            <Section
              title="7. Intellectual Property"
              content="The service and its original content, features, and functionality are and will remain the exclusive property of FitApp and its licensors."
              colors={colors}
            />

            <Section
              title="8. Limitation of Liability"
              content="In no event shall FitApp, nor its directors, employees, or partners, be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service."
              colors={colors}
            />

            <Section
              title="9. Changes"
              content="We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any significant changes."
              colors={colors}
            />

            <Section
              title="10. Contact Us"
              content="If you have any questions about these Terms, please contact us at:
  Email: saimanideep.ch12345@gmail.com"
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
      className="p-12 rounded-[40px] border transition-all hover:border-orange-500/30"
      style={{
        backgroundColor: colors.surfaceSecondary,
        borderColor: colors.border,
      }}
    >
      <h2 className="text-3xl font-black mb-6 text-white italic tracking-tight">
        {title}
      </h2>
      <div className="text-lg leading-relaxed font-medium text-white/50 whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}
