import { AlertTriangle, Info } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function LoginPage() {
	const defaultDomain = process.env.DEFAULT_EMAIL_DOMAIN;

	if (!defaultDomain) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-background p-6">
				<div className="max-w-md text-center">
					<AlertTriangle className="mx-auto mb-4 size-12 text-destructive" />
					<h1 className="text-lg font-semibold text-foreground">Konfigurasi Belum Lengkap</h1>
					<p className="mt-2 text-sm text-muted-foreground">
						Default email domain belum diatur. Hubungi administrator untuk mengatur environment variable{" "}
						<code className="rounded bg-muted px-1.5 py-0.5 text-xs">DEFAULT_EMAIL_DOMAIN</code>.
					</p>
				</div>
			</div>
		);
	}

	return (
		// Dua zona datar. Panel merek = satu bidang petrol gelap (`--brand-panel`), form = kanvas krem.
		// Pemisah hanya border: tanpa gradient, glow, blur, atau bayangan.
		<div className="flex min-h-screen bg-background">
			{/* Panel merek (desktop) */}
			<aside className="hidden w-[48%] flex-col border-brand-panel-border border-r bg-brand-panel p-12 lg:flex">
				<div className="my-auto py-10">
					<div className="mb-5 w-fit rounded-lg bg-card p-4">
						<Image
							src="/logo_pdam.svg"
							alt="Logo Perumdam Tirta Satria"
							width={160}
							height={114}
							priority
							className="h-auto w-32"
						/>
					</div>
					<h1 className="text-2xl font-bold tracking-tight text-brand-panel-foreground">PERUMDAM TIRTA SATRIA</h1>
					<p className="mt-1 text-sm font-medium text-brand-panel-foreground">Sistem Informasi Manajemen Kepegawaian</p>
					<p className="mt-3 text-xs text-brand-panel-muted">PERUMDA Air Minum Kab. Banyumas</p>
					<p className="mt-1 text-xs text-brand-panel-muted italic">&ldquo;Melayani dengan Sepenuh Hati&rdquo;</p>
				</div>

				<div className="border-brand-panel-border border-t pt-4 text-xs text-brand-panel-muted">
					&copy; 2026 Perumdam Tirta Satria. Portal internal, khusus pegawai.
				</div>
			</aside>

			{/* Form login — landmark utama, juga target tautan "Langsung ke konten" */}
			<main id="main-content" className="flex flex-1 items-center justify-center p-6 sm:p-12">
				<div className="w-full max-w-md">
					{/* Merek versi mobile */}
					<div className="mb-8 text-center lg:hidden">
						<div className="mx-auto mb-4 w-fit rounded-lg bg-card p-4">
							<Image
								src="/logo_pdam.svg"
								alt="Logo Perumdam Tirta Satria"
								width={100}
								height={71}
								priority
								className="h-auto w-24"
							/>
						</div>
						<h1 className="text-xl font-bold text-foreground">PERUMDAM TIRTA SATRIA</h1>
						<p className="text-xs text-muted-foreground">Sistem Informasi Manajemen Kepegawaian</p>
					</div>

					<div className="rounded-xl border border-border bg-card p-6 sm:p-8">
						<Suspense fallback={null}>
							<LoginForm defaultDomain={defaultDomain} />
						</Suspense>
					</div>

					{/* Keterangan kredensial: tanpa kotak kedua, cukup jarak dan teks redup */}
					<p className="mt-4 flex gap-2 px-1 text-xs leading-relaxed text-muted-foreground">
						<Info className="mt-0.5 size-3.5 shrink-0" />
						<span>
							Email kedinasan <strong className="text-foreground">@{defaultDomain}</strong> atau NIPAM diterima. Bila
							domain tidak ditulis, sistem menambahkannya otomatis.
						</span>
					</p>
				</div>
			</main>
		</div>
	);
}
