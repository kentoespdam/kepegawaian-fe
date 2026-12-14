"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/useLogin";

import { type LoginFormData, loginSchema } from "@/lib/validations/auth.schema";

const schema = loginSchema;

type Data = LoginFormData;

export function LoginForm({ defaultDomain }: { defaultDomain: string }) {
	const [showPassword, setShowPassword] = useState(false);
	const login = useLogin();

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<Data>({
		resolver: zodResolver(schema as never),
	});

	return (
		<div>
			<div className="mb-6 space-y-1">
				<h2 className="text-xl font-bold text-foreground">Masuk ke Akun</h2>
				<p className="text-sm text-muted-foreground">Masukkan email kedinasan dan password Anda untuk melanjutkan</p>
			</div>

			<form
				onSubmit={handleSubmit((data) => {
					const email = data.email.includes("@") ? data.email : `${data.email}@${defaultDomain}`;
					login.mutate({ email, password: data.password });
				})}
				className="space-y-5"
			>
				<div className="space-y-1.5">
					<Label htmlFor="email" className="text-sm font-medium text-foreground">
						Username
					</Label>
					<Input
						id="email"
						type="text"
						placeholder="Masukkan email atau NIPAM"
						className="h-11 bg-background text-sm"
						aria-invalid={!!errors.email}
						{...register("email")}
					/>
					{errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
				</div>

				<div className="space-y-1.5">
					<div className="flex items-center justify-between">
						<Label htmlFor="password" className="text-sm font-medium text-foreground">
							Password
						</Label>
					</div>
					<div className="relative">
						<Input
							id="password"
							type={showPassword ? "text" : "password"}
							placeholder="Masukkan password"
							className="h-11 bg-background pr-12 text-sm"
							aria-invalid={!!errors.password}
							{...register("password")}
						/>
						<button
							type="button"
							onClick={() => setShowPassword((prev) => !prev)}
							className="absolute top-0 right-0 flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
							aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
						>
							{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
						</button>
					</div>
					{errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
				</div>

				{login.error && (
					<div
						className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
						role="alert"
					>
						{login.error.message}
					</div>
				)}

				<Button type="submit" className="h-11 w-full text-sm font-semibold" disabled={login.isPending}>
					{login.isPending ? (
						<>
							<Loader2 className="mr-2 size-4 animate-spin" />
							Memproses...
						</>
					) : (
						<>
							<LogIn className="mr-2 size-4" />
							Masuk
						</>
					)}
				</Button>

				<p className="text-center text-sm text-muted-foreground">
					Mengalami kendala login? Hubungi Administrator SIMPEG
				</p>
			</form>
		</div>
	);
}
