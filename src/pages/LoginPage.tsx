import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import loginBg from "@/assets/login-bg.jpg";

function UserFilledIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7.5" r="4.25" />
      <path d="M4.5 19.75C4.5 16.02 7.86 13.5 12 13.5s7.5 2.52 7.5 6.25c0 .41-.34.75-.75.75H5.25a.75.75 0 0 1-.75-.75Z" />
    </svg>
  );
}

function LockFilledIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17 10V8a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1Zm-8-2a3 3 0 0 1 6 0v2H9V8Zm3 6.5a1.5 1.5 0 0 1 .75 2.8v1.45a.75.75 0 0 1-1.5 0V17.3a1.5 1.5 0 0 1 .75-2.8Z" />
    </svg>
  );
}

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
    <div className="flex min-h-dvh flex-col bg-[#f7f9fc]">
      {/* Top welcome header band */}
      <header className="w-full shrink-0 bg-[#f7f9fc] px-6 py-10 text-center sm:py-12">
        <h1 className="text-[28px] font-extrabold leading-tight tracking-tight text-lagda-navy sm:text-[36px]">
          Welcome to Lagda!
        </h1>
        <p className="mt-1.5 text-[13px] font-medium text-[#6b7280] sm:text-sm">
          A canteen online ordering app!
        </p>
      </header>

      {/* Main hero area with softened canteen/mealtime background photo */}
      <main className="relative flex flex-1 items-start justify-center overflow-hidden px-5 pb-20 pt-14 sm:items-center sm:py-16">
        <img
          src={loginBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />

        {/* Soft muted overlay matching the faded aesthetic */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#e9eaed]/30 backdrop-blur-[0.5px]"
        />

        {/* Deep navy login card */}
        <Card className="relative z-10 w-full max-w-[356px] rounded-[20px] border-0 bg-lagda-navy text-white shadow-2xl shadow-lagda-navy/25 sm:max-w-[392px]">
          <CardHeader className="px-6 pb-5 pt-8 sm:px-8 sm:pt-9">
            <CardTitle className="text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[32px]">
              Login
            </CardTitle>
            <CardDescription className="pt-0.5 text-[11px] font-normal text-[#c7cde6] sm:text-xs">
              Login your information to continue using the app.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-9 pt-0 sm:px-8 sm:pb-10">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label
                  htmlFor="id-number"
                  className="text-xs font-semibold text-white"
                >
                  ID Number
                </Label>
                <div className="relative">
                  <UserFilledIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-lagda-navy" />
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
                    className="h-11 rounded-xl border-0 bg-white pl-12 pr-4 text-sm text-lagda-navy placeholder:text-[#5b6088] focus-visible:ring-2 focus-visible:ring-lagda-blue"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold text-white"
                >
                  Password
                </Label>
                <div className="relative">
                  <LockFilledIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-lagda-navy" />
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
                    className="h-11 rounded-xl border-0 bg-white pl-12 pr-11 text-sm text-lagda-navy placeholder:text-[#5b6088] focus-visible:ring-2 focus-visible:ring-lagda-blue"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#5b6088] transition-colors hover:text-lagda-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lagda-blue cursor-pointer"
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
                  className="rounded-lg bg-red-500/20 px-3 py-2 text-xs font-medium text-red-100 ring-1 ring-red-400/30"
                >
                  {error}
                </p>
              )}

              <div className="flex justify-center pt-4">
                <Button
                  type="submit"
                  variant="lagda"
                  className="h-11 w-[68%] rounded-xl text-sm font-semibold tracking-wide"
                >
                  Log In
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
