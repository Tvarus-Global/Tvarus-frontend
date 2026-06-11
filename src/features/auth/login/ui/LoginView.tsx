"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@heroui/react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/stores";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { toast } from "sonner";
import { useLogin } from "../hooks/useLogin";
import s from "./login.module.css";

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
export function LoginView({ role = "patient" }: { role?: "patient" | "doctor" | "hospital" | "tvarus" }) {
  const router     = useRouter();
  const setUser    = useAuthStore((state) => state.setUser);
  const loginMutation = useLogin();

  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [showPwd,    setShowPwd]    = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email || !password) { setError("Please fill in all fields."); return; }

    try {
      const result = await loginMutation.mutateAsync({ email, password });
      if (result.success && result.user) {
        const permissions = result.user.permissions || [];
        
        if (role === "tvarus" && !permissions.includes("TVARUS_DASHBOARD")) {
          setError("you dont have permission to access this portal");
          return;
        }

        if (role === "hospital" && !permissions.includes("HOSPITAL_DASHBOARD")) {
          setError("you dont have permission to access this portal");
          return;
        }

        setUser(result.user);
        toast.success("Logged in successfully!");
        
        setTimeout(() => {
          if (role === "tvarus") {
            router.push("/tvarus/dashboard");
          } else if (role === "hospital") {
            router.push("/hospital/dashboard");
          } else if (role === "doctor") {
            router.push("/doctor-dashboard");
          } else if (role === "patient") {
            router.push("/patient-dashboard");
          } else {
            router.push("/");
          }
        }, 500);
      } else {
        setError(result.message || "Invalid credentials. Check your email and password.");
      }
    } catch (err: any) {
      setError("An unexpected error occurred. Please try again.");
    }
  };

  const isLoading = loginMutation.isPending;

  const handleGoogle = () => {
    const clientId    = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const redirectUri = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI;
    if (!clientId || !redirectUri) { setError("Google login is not configured."); return; }
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${encodeURIComponent("openid email profile")}&prompt=select_account`;
  };

  const contentMap = {
    patient: {
      title1: "Your Health,",
      title2: "Our Priority",
      sub: "World-class medical care, seamlessly connected across 50+ countries.",
      cardTitle: "Welcome back",
      cardSub: "Sign in to your TVARUS account",
    },
    doctor: {
      title1: "Empowering Doctors,",
      title2: "Elevating Care",
      sub: "Connect with patients globally and manage your practice seamlessly.",
      cardTitle: "Welcome, Doctor",
      cardSub: "Sign in to the TVARUS Doctor Portal",
    },
    hospital: {
      title1: "Streamlining,",
      title2: "Hospital Operations",
      sub: "Manage facilities, staff, and patient care with unmatched efficiency.",
      cardTitle: "Welcome, Admin",
      cardSub: "Sign in to the TVARUS Hospital Portal",
    },
    tvarus: {
      title1: "Managing Operations,",
      title2: "Globally",
      sub: "Access the central TVARUS administrative dashboard.",
      cardTitle: "Welcome, TVARUS Admin",
      cardSub: "Sign in to the TVARUS Admin Portal",
    },
  };

  const content = contentMap[role] || contentMap.patient;

  return (
    <div className={s.root}>
      {/* Back Button */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 z-50">
        <button 
          type="button"
          onClick={() => router.back()} 
          className="inline-flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer text-slate-500 hover:text-sky-600 lg:text-slate-300 lg:hover:text-white"
        >
          <ArrowLeft size={16} />
          Go Back
        </button>
      </div>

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
            className={`${s.logo} mt-12`}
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
              {content.title1}<br />
              <span className={s.copyAccent}>{content.title2}</span>
            </h2>
            <p className={s.copySub}>
              {content.sub}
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
              <h1 className={s.cardTitle}>{content.cardTitle}</h1>
              <p className={s.cardSub}>{content.cardSub}</p>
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

          {/* Google - Only for patients */}
          {role === "patient" && (
            <>
              <button type="button" className={s.googleBtn} onClick={handleGoogle}>
                <svg className={s.googleSvg} viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              {/* Divider */}
              <div className={s.divider}>
                <span className={s.dividerLine} />
                <span className={s.dividerTxt}>or continue with email</span>
                <span className={s.dividerLine} />
              </div>
            </>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className={s.form} noValidate>

            <FloatingInput
              id="email"
              label="Email address"
              type="email"
              value={email}
              onChange={setEmail}
              icon={Mail}
            />

            <FloatingInput
              id="current-password"
              label="Password"
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={setPassword}
              icon={Lock}
              rightSlot={
                <button
                  type="button"
                  className={s.eyeBtn}
                  onClick={() => setShowPwd(!showPwd)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            {/* Forgot */}
            <div className={s.remRow} style={{ justifyContent: "flex-end" }}>
              <Link href="/forgot-password" className={s.forgotLink}>
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              className={s.submitBtn}
              whileHover={{ scale: isLoading ? 1 : 1.012 }}
              whileTap={{ scale: isLoading ? 1 : 0.988 }}
            >
              {isLoading ? (
                <Spinner size="sm" />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>

          {/* Signup link */}
          {role === "patient" && (
            <p className={s.signupTxt}>
              New to TVARUS?{" "}
              <Link href="/signup" className={s.signupLink}>
                Create a free account
              </Link>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
