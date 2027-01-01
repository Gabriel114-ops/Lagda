import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Eye, EyeOff, Lock, User } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [idNumber, setIdNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(idNumber, password);
    if (!result.ok) {
      setError(result.error ?? "Unable to log in. Please check your details.");
      return;
    }
    setError(null);
    navigate("/home");
  };

  return (
    <div className="flex min-h-dvh flex-col bg-white lg:grid lg:grid-cols-2">
      {/* Electric-blue brand splash panel (visible on larger screens, inspired by reference splash) */}
      <aside className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center bg-gradient-to-br from-[#0b74e5] to-[#0055cc] px-12 text-white">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
          <Box className="h-9 w-9 text-white stroke-[1.9]" />
        </div>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight">Lagda</h2>
        <p className="mt-2 max-w-xs text-center text-sm text-white/80">
          Queue Smart, Save Time. Fast appointments, clearances, and QR tickets
          in one minimal app.
        </p>
      </aside>

      {/* Minimalist clean white login form (matching reference screen 2) */}
      <main className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-sm">
          {/* Compact mobile brand mark */}
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lagda-blue text-white shadow-sm shadow-lagda-blue/30">
              <Box className="h-5 w-5 stroke-[2.2]" />
            </span>
            <div className="leading-none">
              <p className="text-lg font-extrabold tracking-tight text-[#0f172a]">
                Lagda
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-[#64748b]">
                Queue Smart, Save Time
              </p>
            </div>
          </div>

          <header className="mb-8">
            <h1 className="text-[30px] font-extrabold leading-[1.15] tracking-tight text-[#0f172a]">
              Welcome to Lagda!
            </h1>
            <p className="mt-2 text-sm text-[#64748b]">
              A canteen online ordering app!
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label
                htmlFor="id-number"
                className="text-xs font-semibold text-[#334155]"
              >
                ID Number
              </Label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
                <Input
                  id="id-number"
                  name="idNumber"
                  type="text"
                  autoComplete="username"
                  placeholder="Enter ID Number"
                  value={idNumber}
                  onChange={(e) => {
                    setIdNumber(e.target.value);
                    if (error) setError(null);
                  }}
                  className="pl-10 pr-4"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="text-xs font-semibold text-[#334155]"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="pl-10 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#94a3b8] transition-colors hover:text-[#334155] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600 ring-1 ring-rose-100"
              >
                {error}
              </p>
            )}

            <div className="pt-2">
              <Button type="submit" variant="lagda" size="lg" className="w-full">
                Log In
              </Button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-[#94a3b8]">
            Login your information to continue using the app.
          </p>
        </div>
      </main>
    </div>
  );
}
