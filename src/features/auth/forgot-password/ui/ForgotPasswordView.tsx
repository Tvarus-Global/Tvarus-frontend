"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@heroui/react";
import { Mail, ArrowRight, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { toast } from "sonner";
import { useForgotPassword } from "../hooks/useForgotPassword";
import s from "./forgot-password.module.css";

// ─────────────────────────────────────────────
// Animated SVG heartbeat line
// ─────────────────────────────────────────────
function HeartbeatLine() {
  return (
    <div className={s.hbWrap}>
      <svg viewBox="0 0 500 64" className={s.hbSvg} preserveAspectRatio="none">
        <defs>
          <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="rgba(153,246,228,0)" />
            <stop offset="35%"  stopColor="rgba(153,246,228,0.6)" />
            <stop offset="50%"  stopColor="#99f6e4" />
            <stop offset="65%"  stopColor="rgba(153,246,228,0.6)" />
            <stop offset="100%" stopColor="rgba(153,246,228,0)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,32 L80,32 L100,12 L120,52 L145,4 L168,60 L190,32 L270,32 L295,18 L320,46 L345,32 L500,32"
          fill="none"
          stroke="url(#hbg)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.8, ease: "easeInOut", delay: 0.6 }}
        />
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────
// Floating label input
// ─────────────────────────────────────────────
function FloatingInput({
  id, label, type = "text", value, onChange,
  icon: Icon, rightSlot,
}: {
  id: string; label: string; type?: string; value: string;
  onChange: (v: string) => void; icon: React.ElementType;
  rightSlot?: React.ReactNode;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className={s.fieldWrap}>
      <Icon className={s.fieldIcon} />
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={s.fieldInput}
        autoComplete={id}
        placeholder=" "
      />
      <label htmlFor={id} className={`${s.fieldLabel}${lifted ? ` ${s.lifted}` : ""}`}>
        {label}
      </label>
      {rightSlot}
    </div>
  );
}

// ─────────────────────────────────────────────
// View
// ─────────────────────────────────────────────
export function ForgotPasswordView() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const forgotPasswordMutation = useForgotPassword();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email) { setError("Please enter your email address."); return; }

    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: (data) => {
          if (data.success) {
            toast.success(data.message || "Password reset link sent to your email!");
            setIsSuccess(true);
          } else {
            setError(data.message || "Failed to send reset link.");
          }
        },
        onError: (err: any) => {
          setError(
            err.response?.data?.message || err.message || "An unexpected error occurred. Please try again."
          );
        },
      }
    );
  };

  const isLoading = forgotPasswordMutation.isPending;

  return (
    <div className={s.root}>

      {/* ══════════════════════════════════════
          LEFT BANNER — 60%
      ══════════════════════════════════════ */}
      <div className={s.banner}>
        {/* Glow blobs */}
        <div className={s.blobA} />
        <div className={s.blobB} />
        <div className={s.blobC} />

        {/* Central orb */}
        <div className={s.orb} />

        {/* Heartbeat line */}
        <HeartbeatLine />

        {/* Content */}
        <div className={s.bannerInner}>
          {/* Logo */}
          <motion.div
            className={s.logo}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <Logo 
              isLink={false}
              iconClassName="w-10 h-10 bg-white text-sky-600 shadow-md" 
              textClassName="text-white text-3xl" 
              badgeClassName="text-sky-200" 
            />
          </motion.div>

          {/* Headline + sub */}
          <motion.div
            className={s.copy}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
          >
            <h2 className={s.copyTitle}>
              Your Health,<br />
              <span className={s.copyAccent}>Our Priority</span>
            </h2>
            <p className={s.copySub}>
              World-class medical care, seamlessly connected across 50+ countries.
            </p>

            {/* Stats */}
            <div className={s.stats}>
              {[
                { n: "50K+", l: "Patients"  },
                { n: "300+", l: "Hospitals" },
                { n: "40+",  l: "Countries" },
              ].map((item, i) => (
                <motion.div
                  key={item.l}
                  className={s.stat}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.45 }}
                >
                  <span className={s.statN}>{item.n}</span>
                  <span className={s.statL}>{item.l}</span>
                </motion.div>
              ))}
            </div>

            {/* Trust badge */}
            <motion.div
              className={s.trust}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <ShieldCheck className={s.trustIcon} />
              <span>Government of India Recognised · JCI &amp; NABH Accredited</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          RIGHT FORM PANEL — 40%
      ══════════════════════════════════════ */}
      <div className={s.formPanel}>
        <motion.div
          className={s.card}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className={s.cardHdr}>
            <div>
              <h1 className={s.cardTitle}>Reset password</h1>
              <p className={s.cardSub}>Enter your email to receive a reset link</p>
            </div>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                className={s.error}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                ⚠ {error}
              </motion.div>
            )}
          </AnimatePresence>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-teal-600 w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Check your email</h3>
              <p className="text-sm text-slate-500 mb-8">
                We sent a password reset link to <br/>
                <span className="font-medium text-slate-700">{email}</span>
              </p>
              
              <Link href="/login" className={s.submitBtn} style={{ textDecoration: 'none' }}>
                <ArrowLeft size={18} />
                Back to Login
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleReset} className={s.form} noValidate>

              <FloatingInput
                id="email"
                label="Email address"
                type="email"
                value={email}
                onChange={setEmail}
                icon={Mail}
              />

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading}
                className={s.submitBtn}
                whileHover={{ scale: isLoading ? 1 : 1.012 }}
                whileTap={{ scale: isLoading ? 1 : 0.988 }}
                style={{ marginTop: '0.8rem' }}
              >
                {isLoading ? (
                  <Spinner size="sm" color="current" />
                ) : (
                  <>
                    Send Reset Link
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </form>
          )}

          {/* Back to Login link */}
          {!isSuccess && (
            <p className={s.signupTxt}>
              Remember your password?{" "}
              <Link href="/login" className={s.signupLink}>
                Login
              </Link>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
