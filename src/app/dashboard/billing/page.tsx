"use client";

import React, { useState } from "react";
import { CheckCircle2, CreditCard, ExternalLink, Sparkles, X } from "lucide-react";
import { useSkillPet } from "@/lib/store/SkillPetContext";

export default function BillingPage() {
  const { profile, setPlanTier } = useSkillPet();
  const [checkoutPlan, setCheckoutPlan] = useState<"monthly" | "yearly" | null>(
    null
  );
  const [processing, setProcessing] = useState(false);

  const handleConfirmCheckout = async () => {
    if (!checkoutPlan) return;
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 600));
    await setPlanTier(checkoutPlan);
    setProcessing(false);
    setCheckoutPlan(null);
  };

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              Billing
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Subscription &amp; billing
            </h1>
            <p className="text-sm text-slate-500 max-w-xl">
              Subscribe with Stripe, unlock paid and freemium content, and
              manage your plan through the customer portal.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-4 min-w-52">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              Current Status
            </div>
            <div className="mt-1 text-xl font-extrabold text-slate-900">
              {profile.planTier === "free"
                ? "Free Tier"
                : profile.planTier === "monthly"
                ? "Pro Monthly"
                : "Pro Yearly"}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              {profile.planTier === "free"
                ? "No active renewal date yet."
                : "Active • Renews automatically"}
            </div>
          </div>
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                Monthly
              </div>
              <div className="mt-2 text-4xl font-extrabold text-slate-900">
                $5.99
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Flexible monthly access for all paid and locked freemium
                chapters.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutPlan("monthly")}
              disabled={profile.planTier === "monthly"}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] disabled:opacity-50 text-white font-bold py-3.5 text-sm transition cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              {profile.planTier === "monthly"
                ? "Current Plan"
                : "Choose Monthly"}
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold tracking-widest text-slate-400 uppercase">
                Yearly
              </div>
              <div className="mt-2 text-4xl font-extrabold text-slate-900">
                $49.99
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                Best value annual access for the full SkillPet learning catalog.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutPlan("yearly")}
              disabled={profile.planTier === "yearly"}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-[#1fd655] hover:bg-[#19be4a] disabled:opacity-50 text-white font-bold py-3.5 text-sm transition cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              {profile.planTier === "yearly" ? "Current Plan" : "Choose Yearly"}
            </button>
          </div>
        </div>

        {/* Portal & Status Footer */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setPlanTier("free")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 cursor-pointer"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Manage in customer portal
          </button>
          <span className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600 font-medium">
            Latest payment status:{" "}
            <strong>
              {profile.planTier === "free" ? "not available yet" : "Paid"}
            </strong>
          </span>
        </div>
      </div>

      {/* Simulated Stripe Checkout Modal */}
      {checkoutPlan && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm text-slate-900">
                  SkillPet Checkout
                </span>
                <span className="rounded-md bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-bold">
                  Sandbox
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutPlan(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100">
              <div className="text-xs text-slate-500">
                Subscribe to SkillPet{" "}
                {checkoutPlan === "monthly" ? "Monthly Plan" : "Yearly Plan"}
              </div>
              <div className="mt-1 text-3xl font-extrabold text-slate-900">
                {checkoutPlan === "monthly" ? "$5.99" : "$49.99"}{" "}
                <span className="text-xs font-medium text-slate-500">
                  / {checkoutPlan === "monthly" ? "month" : "year"}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-700">Contact information</div>
              <div className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-slate-700 bg-slate-50">
                {profile.email}
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmCheckout}
              disabled={processing}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 text-sm transition cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              {processing ? "Activating Pro..." : "Subscribe (Sandbox Demo)"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
