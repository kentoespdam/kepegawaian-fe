import type { LucideIcon } from "lucide-react";
import {
	AlertTriangle,
	Award,
	BookOpen,
	Briefcase,
	Building2,
	CalendarCheck2,
	CalendarOff,
	CheckCircle2,
	CreditCard,
	FileBadge,
	GraduationCap,
	Home as HomeIcon,
	Layers,
	Scale,
	ShieldAlert,
	Stethoscope,
	UserCheck,
	UserRound,
	Users,
	Wrench,
} from "lucide-react";
import Link from "next/link";
import { getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";

interface EntityMeta {
	id: string;
	label: string;
	desc: string;
	icon: LucideIcon;
}

const MASTER_CATEGORIES: {
	title: string;
	description: string;
	icon: LucideIcon;
	entities: EntityMeta[];
}[] = [
	{
		title: "Struktur & Posisi",
		description: "Hierarki organisasi, grade, level jabatan, dan profesi",
		icon: Building2,
		entities: [
			{ id: "organisasi", label: "Organisasi", desc: "Unit kerja & departemen", icon: Building2 },
			{ id: "jabatan", label: "Jabatan", desc: "Posisi struktural & fungsional", icon: Briefcase },
			{ id: "profesi", label: "Profesi", desc: "Rumpun profesi & keahlian", icon: Stethoscope },
			{ id: "golongan", label: "Golongan", desc: "Pangkat & golongan ruang", icon: BookOpen },
			{ id: "grade", label: "Grade", desc: "Tingkatan kelas jabatan", icon: Scale },
			{ id: "level", label: "Level", desc: "Jenjang eselon/manajerial", icon: Layers },
		],
	},
	{
		title: "Kompetensi & Dokumen",
		description: "Data kualifikasi, pelatihan resmi, dan identitas",
		icon: Award,
		entities: [
			{ id: "jenjang-pendidikan", label: "Jenjang Pendidikan", desc: "Tingkat pendidikan formal", icon: GraduationCap },
			{ id: "jenis-pelatihan", label: "Jenis Pelatihan", desc: "Pelatihan & sertifikasi dinas", icon: FileBadge },
			{ id: "jenis-keahlian", label: "Jenis Keahlian", desc: "Spesialisasi keterampilan teknis", icon: Wrench },
			{ id: "jenis-kitas", label: "Kartu Identitas", desc: "KTP, SIM, NPWP, BPJS, dll.", icon: CreditCard },
		],
	},
	{
		title: "Kedisiplinan & Fasilitas",
		description: "Tata tertib, penegakan sanksi, dan aset penunjang",
		icon: ShieldAlert,
		entities: [
			{ id: "sanksi", label: "Sanksi", desc: "Katalog sanksi & ketentuan", icon: ShieldAlert },
			{ id: "jenis-sp", label: "Surat Peringatan", desc: "Kategori SP 1, 2, dan 3", icon: AlertTriangle },
			{ id: "alasan-berhenti", label: "Alasan Berhenti", desc: "Kategori terminasi & pensiun", icon: CalendarOff },
			{ id: "rumah-dinas", label: "Rumah Dinas", desc: "Inventaris hunian dinas pegawai", icon: HomeIcon },
			{ id: "hari-libur", label: "Hari Libur", desc: "Kalender libur resmi & cuti bersama", icon: CalendarCheck2 },
		],
	},
];

// Permukaan datar: pemisah memakai border, bukan bayangan/glow. Hover hanya mengubah
// border; tidak ada angkat kartu, skala ikon, atau tint warna.
const SURFACE = "rounded-xl border border-border bg-card";
const CARD = `${SURFACE} group flex flex-col justify-between gap-5 p-5 transition-colors hover:border-foreground/20`;
const ICON_TILE = "flex size-11 items-center justify-center rounded-lg bg-muted text-foreground";

export default async function Home() {
	const [user, { roles, permissions }] = await Promise.all([verifySession(), getAccountSession()]);

	const canReadPegawai = hasPermission(permissions, PERMISSION.PEGAWAI_READ, roles);
	const canApproveProfil = hasPermission(permissions, PERMISSION.PROFIL_APPROVE, roles);

	const initial = user.name?.charAt(0).toUpperCase() ?? "P";
	const formattedDate = new Intl.DateTimeFormat("id-ID", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(new Date());

	return (
		<div className="mx-auto max-w-6xl space-y-8 pb-8">
			{/* Kartu sambutan */}
			<section className={`${SURFACE} p-6 sm:p-8`}>
				<div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-start gap-4">
						<div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-lg font-semibold text-primary-foreground">
							{initial}
						</div>
						<div className="space-y-1">
							<div className="flex flex-wrap items-center gap-2">
								<span className="text-xs font-semibold tracking-wide text-support uppercase">
									Perumdam Tirta Satria
								</span>
								<span aria-hidden="true" className="text-xs text-muted-foreground">
									&bull;
								</span>
								<span className="text-xs font-medium text-muted-foreground">{formattedDate}</span>
							</div>
							<h1 className="text-xl font-bold text-foreground sm:text-2xl">Selamat Datang, {user.name}</h1>
							<p className="text-sm text-muted-foreground">
								Sistem Informasi Manajemen Kepegawaian &middot; Akses layanan dan kelola data referensi perusahaan
							</p>
						</div>
					</div>

					{roles.length > 0 && (
						<div className="flex shrink-0 flex-wrap items-center gap-1.5 sm:justify-end">
							{roles.map((role) => (
								<span
									key={role}
									className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-foreground"
								>
									{role}
								</span>
							))}
						</div>
					)}
				</div>
			</section>

			{/* Pintasan operasional */}
			<section className="space-y-3">
				<div className="flex items-center justify-between">
					<h2 className="text-base font-bold text-foreground">Layanan & Operasional Kepegawaian</h2>
					<span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
						Pintasan Utama
					</span>
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					<Link href="/kepegawaian/dashboard" className={CARD}>
						<div className="space-y-3">
							<div className={ICON_TILE}>
								<UserRound className="size-5" />
							</div>
							<div>
								<h3 className="text-base font-bold text-foreground">Dashboard Pegawai</h3>
								<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
									Akses profil mandiri, riwayat keluarga, pendidikan, sertifikasi, dan pengalaman kerja.
								</p>
							</div>
						</div>
						<div className="flex items-center gap-1 text-sm font-semibold text-primary">
							<span>Buka Dashboard</span>
							<span className="transition-transform group-hover:translate-x-1">&rarr;</span>
						</div>
					</Link>

					{canReadPegawai && (
						<Link href="/kepegawaian/data" className={CARD}>
							<div className="space-y-3">
								<div className={ICON_TILE}>
									<Users className="size-5" />
								</div>
								<div>
									<h3 className="text-base font-bold text-foreground">Data Pegawai</h3>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
										Kelola database pegawai aktif, riwayat mutasi, SK kenaikan golongan, dan penetapan gaji.
									</p>
								</div>
							</div>
							<div className="flex items-center gap-1 text-sm font-semibold text-primary">
								<span>Kelola Data Pegawai</span>
								<span className="transition-transform group-hover:translate-x-1">&rarr;</span>
							</div>
						</Link>
					)}

					{canReadPegawai && (
						<Link href="/kepegawaian/terminasi" className={CARD}>
							<div className="space-y-3">
								<div className={ICON_TILE}>
									<CalendarOff className="size-5" />
								</div>
								<div>
									<h3 className="text-base font-bold text-foreground">Terminasi & Pensiun</h3>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
										Pantau masa persiapan pensiun (MPP), calon purna tugas, dan arsip data pemberhentian.
									</p>
								</div>
							</div>
							<div className="flex items-center gap-1 text-sm font-semibold text-primary">
								<span>Lihat Terminasi</span>
								<span className="transition-transform group-hover:translate-x-1">&rarr;</span>
							</div>
						</Link>
					)}

					{canApproveProfil && (
						<Link href="/profil/approval" className={CARD}>
							<div className="space-y-3">
								<div className={ICON_TILE}>
									<UserCheck className="size-5" />
								</div>
								<div>
									<h3 className="text-base font-bold text-foreground">Approval Profil</h3>
									<p className="mt-1 text-xs leading-relaxed text-muted-foreground">
										Verifikasi dan setujui pengajuan perubahan biodata dan data keluarga dari pegawai.
									</p>
								</div>
							</div>
							<div className="flex items-center gap-1 text-sm font-semibold text-primary">
								<span>Tinjau Pengajuan</span>
								<span className="transition-transform group-hover:translate-x-1">&rarr;</span>
							</div>
						</Link>
					)}
				</div>
			</section>

			{/* Data referensi */}
			<section className="space-y-4">
				<div>
					<h2 className="text-base font-bold text-foreground">Data Referensi (Master Data)</h2>
					<p className="text-xs text-muted-foreground">Katalog konfigurasi dasar kepegawaian Perumdam</p>
				</div>

				<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
					{MASTER_CATEGORIES.map((category) => {
						const CategoryIcon = category.icon;
						return (
							<div key={category.title} className={`${SURFACE} flex flex-col p-5`}>
								<div className="mb-4 flex items-center gap-3 border-b border-border pb-3">
									<div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground">
										<CategoryIcon className="size-4" />
									</div>
									<div>
										<h3 className="text-sm font-bold text-foreground">{category.title}</h3>
										<p className="text-xs text-muted-foreground">{category.description}</p>
									</div>
								</div>

								<div className="flex flex-col gap-2">
									{category.entities.map((entity) => {
										const Icon = entity.icon;
										return (
											<Link
												key={entity.id}
												href={`/master/${entity.id}`}
												className="flex items-center justify-between gap-2 rounded-lg border border-border/70 px-3 py-2 text-sm transition-colors hover:border-border hover:bg-muted/60"
											>
												<div className="flex min-w-0 items-center gap-3">
													<div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
														<Icon className="size-4" />
													</div>
													<div className="truncate">
														<span className="block truncate font-semibold text-foreground">{entity.label}</span>
														<span className="block truncate text-xs text-muted-foreground">{entity.desc}</span>
													</div>
												</div>
												<span aria-hidden="true" className="shrink-0 text-muted-foreground">
													&rsaquo;
												</span>
											</Link>
										);
									})}
								</div>
							</div>
						);
					})}
				</div>
			</section>

			{/* Catatan kaki */}
			<section className="rounded-lg border border-border bg-muted/40 p-4 text-center text-xs text-muted-foreground">
				<p className="flex items-center justify-center gap-2">
					<CheckCircle2 className="size-4" />
					<span>
						<strong className="text-foreground">Perumdam Tirta Satria</strong>
						{" — Sistem Informasi Manajemen Kepegawaian"}
					</span>
				</p>
			</section>
		</div>
	);
}
