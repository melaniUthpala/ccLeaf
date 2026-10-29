import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { brand } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { signIn } from "@/lib/auth";
import authSide from "@/assets/auth-side.png";

const PURPLE = "#6d4aff";
const inputClass =
  "h-[42px] w-full rounded-xl border border-transparent bg-[#f0f0f0] px-3.5 text-[15px] text-[#111] outline-none placeholder:text-[#777] focus:border-[#6d4aff]";

function PasswordInput({
  name, placeholder, value, onChange, autoComplete,
}: { name: string; placeholder: string; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        name={name}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className={`${inputClass} pr-11`}
      />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#777]">
        {show ? <Eye className="h-[18px] w-[18px]" /> : <EyeOff className="h-[18px] w-[18px]" />}
      </button>
    </div>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" className="h-[18px] w-[18px]" aria-hidden="true">
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </svg>
  );
}

export function AccountForm({ register = false }: { register?: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [updates, setUpdates] = useState(true);
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();

  const rules = [
    { label: "Use at least 10 characters", ok: password.length >= 10 },
    { label: "At least one number (e.g.: 0-9)", ok: /[0-9]/.test(password) },
    { label: "Passwords Match", ok: password.length > 0 && password === confirm },
  ];
  const canSubmit = !register || rules.every((r) => r.ok);
  const users = register ? "49,964" : "49,970";
  const avatars = testimonials.filter((t) => t.avatar).slice(0, 6);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSubmit) return;
    // DEMO: any email + any password works. Save the user, then open the dashboard.
    signIn(email);
    navigate({ to: "/app" });
  };

  return (
    <main style={{ background: "#fcf8eb", color: "#111", minHeight: "100vh" }}>
      <div className="grid min-h-screen lg:grid-cols-[43.7%_56.3%]">
        {/* ---------- left: form ---------- */}
        <div className="flex flex-col items-center px-5 pb-10 pt-[38px]">
          <div className="relative w-full max-w-[520px] lg:w-[75.7%] lg:min-w-[380px]">
            {/* floating shapes */}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute hidden sm:block" style={{ left: "85.6%", top: -26, width: 54, height: 54, filter: "blur(0.6px) drop-shadow(0 0 8px #4cc9ff)" }}>
              <defs><linearGradient id="gStar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6ee7ff" /><stop offset="1" stopColor="#2a9dff" /></linearGradient></defs>
              <path fill="url(#gStar)" d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute hidden sm:block" style={{ left: "-1%", top: "84%", width: 56, height: 56, filter: "blur(3px) drop-shadow(0 0 10px #7bff3b)" }}>
              <defs><linearGradient id="gTri" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9bff5a" /><stop offset="1" stopColor="#3ec41a" /></linearGradient></defs>
              <path fill="url(#gTri)" d="M4 3l17 9-17 9z" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute hidden sm:block" style={{ left: "98%", bottom: -30, width: 50, height: 62, filter: "blur(1px) drop-shadow(0 0 8px #ff63d8)" }}>
              <defs><linearGradient id="gBolt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9be8" /><stop offset="1" stopColor="#ff4fd0" /></linearGradient></defs>
              <path fill="url(#gBolt)" d="M13 2L4 14h6l-2 8 10-13h-6z" />
            </svg>

            {/* card */}
            <div className="relative px-[33px] pb-[33px] pt-[34px]" style={{ background: "#fefbf1", borderRadius: 24, boxShadow: "0 10px 40px rgba(120, 100, 40, 0.12)" }}>
              <div className="text-center">
                <h1 className="inline-flex flex-wrap items-center justify-center gap-x-2 font-display text-[21px] font-bold leading-tight">
                  {register ? "Create your" : "Welcome To"}
                  <span className="inline-flex items-center gap-1.5">
                    <Logo className="h-[22px] w-auto" />
                    <span>{brand.name}</span>
                  </span>
                  {register && "Account"}
                </h1>
                <p className="mt-2 flex items-center justify-center gap-1.5 text-[14px] text-[#444]">
                  {register ? "Already have an account?" : `New to ${brand.name}?`}
                  <Link to={register ? "/login" : "/register"} className="rounded-xl bg-[#ececec] px-2.5 py-[3px] text-[12px] font-medium text-[#555]">
                    {register ? "Log in" : "Sign up"}
                  </Link>
                </p>
              </div>

              <form onSubmit={onSubmit} className="mt-7">
                <label className="block text-[14px] text-[#444]">
                  <span className="mb-2 block">Email</span>
                  <input name="email" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={inputClass} />
                </label>
                <div className="mt-4 text-[14px] text-[#444]">
                  <span className="mb-2 block">Password</span>
                  <PasswordInput name="password" placeholder="Password" value={password} onChange={setPassword} autoComplete={register ? "new-password" : "current-password"} />
                </div>
                {register && (
                  <div className="mt-4 text-[14px] text-[#444]">
                    <span className="mb-2 block">Confirm Password</span>
                    <PasswordInput name="confirm" placeholder="Confirm password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
                  </div>
                )}

                {register ? (
                  <>
                    <ul className="mt-3 space-y-[6px]">
                      {rules.map((r) => (
                        <li key={r.label} className="flex items-center gap-2 text-[11px] text-[#aaa]">
                          <span className="h-[5px] w-[5px] rounded-full" style={{ background: r.ok ? "#22c55e" : "#ef3b3b" }} />
                          {r.label}
                        </li>
                      ))}
                    </ul>
                    <label className="mt-4 flex cursor-pointer items-center gap-2 text-[13px] text-[#333]">
                      <input type="checkbox" checked={updates} onChange={(e) => setUpdates(e.target.checked)} className="h-4 w-4 accent-black" />
                      Get {brand.name} updates, sales &amp; giveaways.
                    </label>
                  </>
                ) : (
                  <div className="mt-3 text-right">
                    <button type="button" onClick={() => setNotice("Password recovery is not connected in this demonstration.")} className="text-[13px] text-[#666]">Forgot your password?</button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="mt-5 h-[42px] w-full text-[15px] font-bold text-white transition-colors"
                  style={{ borderRadius: 999, background: canSubmit ? PURPLE : "#a98bff", cursor: canSubmit ? "pointer" : "not-allowed" }}
                >
                  Continue
                </button>
                {notice && <p role="status" className="mt-3 text-center text-[12px]" style={{ color: PURPLE }}>{notice}</p>}

                <div className="my-5 flex items-center gap-3 text-[12px] text-[#777]">
                  <div className="h-px flex-1 bg-[#e5e0cf]" />or<div className="h-px flex-1 bg-[#e5e0cf]" />
                </div>

                <button
                  type="button"
                  onClick={() => setNotice("Google sign-in is not connected in this demonstration.")}
                  className="flex h-[42px] w-full items-center justify-center gap-2.5 text-[15px] font-semibold text-white"
                  style={{ borderRadius: 999, background: "#000" }}
                >
                  <GoogleG />
                  Continue with Google
                </button>
              </form>
            </div>

            {/* under the card */}
            <div className="mt-4 text-center">
              <div className="flex justify-center">
                {avatars.map((a, i) => (
                  <img key={a.name} src={a.avatar} alt="" className="h-[22px] w-[22px] rounded-full object-cover" style={{ marginLeft: i === 0 ? 0 : -6, boxShadow: "0 0 0 1.5px #fcf8eb" }} />
                ))}
              </div>
              <p className="mt-2 text-[13px] text-[#555]">Trusted by <span className="font-semibold text-[#111]">{users}</span> Users</p>
              <Link to="/contact" className="mt-1 block text-[13px] text-[#bbb]">Need help?</Link>
              <p className="mx-auto mt-1 max-w-[440px] text-[11px] leading-snug text-[#555]">
                {register ? "By creating an account, you agree to our " : "By logging in, you agree to our "}
                <Link to="/legal/$policy" params={{ policy: "terms" }} className="font-semibold" style={{ color: PURPLE }}>Terms &amp; Conditions</Link>
                {register ? (
                  <>, including our <Link to="/legal/$policy" params={{ policy: "refund-policy" }} className="font-semibold" style={{ color: PURPLE }}>Refund Policy</Link>, and acknowledge that you have read our </>
                ) : (
                  <> and acknowledge that you have read our </>
                )}
                <Link to="/legal/$policy" params={{ policy: "privacy-policy" }} className="font-semibold" style={{ color: PURPLE }}>Privacy Policy</Link>.
              </p>
            </div>
          </div>
        </div>

        {/* ---------- right: image ---------- */}
        <div className="hidden lg:block" style={{ padding: "38px 7.8% 38px 7.4%" }}>
          <img src={authSide} alt="" className="block w-full object-cover" style={{ aspectRatio: "842 / 768", borderRadius: 22 }} />
        </div>
      </div>
    </main>
  );
}