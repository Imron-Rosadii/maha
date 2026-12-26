import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";

import { signIn } from "../services/authService";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError("");

    try {
      await signIn(values.email, values.password);
    } catch (error) {
      console.error("Login gagal:", error);

      setServerError("Email atau password salah. Silakan periksa kembali.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {serverError}
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          Email Administrator
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-[#A18B6B]"
          />

          <input
            id="email"
            type="email"
            autoComplete="username"
            placeholder="admin@kokostore.com"
            {...register("email")}
            className="w-full rounded-lg border border-[#E5E0D8] bg-white py-3 pr-4 pl-11 text-sm outline-none transition focus:border-[#A18B6B]"
          />
        </div>

        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-[#172B45]"
        >
          Password
        </label>

        <div className="relative">
          <LockKeyhole
            size={18}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-[#A18B6B]"
          />

          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Masukkan password"
            {...register("password")}
            className="w-full rounded-lg border border-[#E5E0D8] bg-white py-3 pr-12 pl-11 text-sm outline-none transition focus:border-[#A18B6B]"
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={
              showPassword ? "Sembunyikan password" : "Tampilkan password"
            }
            className="absolute top-1/2 right-4 -translate-y-1/2 text-[#A18B6B]"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {errors.password && (
          <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#172B45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#243D5C] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Memproses..." : "Masuk ke Dashboard"}
      </button>
    </form>
  );
}

export default LoginForm;
