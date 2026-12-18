# Graph Report - kepegawaian-fe  (2026-12-01)

## Corpus Check
- 501 files · ~158,763 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .ico 1, .css 1, (none) 1)

## Summary
- 2356 nodes · 9345 edges · 89 communities (84 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 20 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0663ec17`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OrgChart
- jenis-sp.ts
- roles-client.tsx
- button.tsx
- keluarga-client.tsx
- appwriteSession.ts
- kepegawaian.ts
- field-renderers.tsx
- ref_tanstack_react_query
- batch.ts
- pendukung-layout-client.tsx
- profesi.ts
- usePendukungQueries.ts
- sidebar.tsx
- statistik-page-client.tsx
- hasPermission
- section-left-panel.tsx
- kontrak-form-sheet.tsx
- components/periode-filter.tsx
- users-client.tsx
- client.ts
- dnp-page-client.tsx
- useDashboardSections.tsx
- keahlian.config.ts
- throwIfNotOk
- mutasi-page-client.tsx
- dropdown-menu.tsx
- statistik-pendidikan2-view.tsx
- riwayat.ts
- kuota.ts
- ref_zod
- biodata.ts
- components/rincian-gaji-panel.tsx
- providers.tsx
- useFkOptions
- so-page-client.tsx
- mutasi-form-sheet.tsx
- ref_react
- command.tsx
- profil.ts
- enum-labels.ts
- tambahan-client.tsx
- sanksi/form.tsx
- persetujuan-page-client.tsx
- dashboard-sections.tsx
- cuti/page.test.tsx
- riwayat-layout-client.tsx
- mutasi-client.tsx
- PageQuery
- ref_testing_library_user_event
- page-client.tsx
- ref_next
- org-chart.tsx
- kuota-form-sheet.test.tsx
- approval-client.tsx
- kontrak-form-sheet.test.tsx
- apiErrorMessage
- _shared/index.ts
- persetujuan-client.test.tsx
- Label
- ref_lucide_react
- pengajuan-form-sheet.test.tsx
- sanksi.ts
- terminasi-form-sheet.test.tsx
- kontrak-page-client.tsx
- pdf-viewer.test.tsx
- crud-form.tsx
- HttpError
- sp-client.tsx
- verifikasi-client.test.tsx
- proses-gaji-client.tsx
- pengajuan-page-client.tsx
- useBatchInfo.test.tsx
- utils.ts
- kpi.ts
- master-entity-types.ts
- jabatan.ts
- input-group.tsx
- Badge
- pengajuan-klaim.test.tsx
- edit-gaji-sheet.test.tsx
- edit-profil-sheet.test.tsx
- sk-form-sheet.test.tsx
- date.ts
- usePegawaiDashboard.ts
- apiErrorMessage
- terminasi-client.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 205 edges
2. `Button()` - 199 edges
3. `hasPermission()` - 94 edges
4. `verifySession` - 94 edges
5. `throwIfNotOk()` - 89 edges
6. `PageQuery` - 87 edges
7. `toApiParams()` - 72 edges
8. `Input()` - 63 edges
9. `forbidden()` - 62 edges
10. `DataTable()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `renderSheet()` --calls--> `KuotaFormSheet()`  [EXTRACTED]
  src/app/(app)/cuti/kuota/kuota-form-sheet.test.tsx → src/app/(app)/cuti/kuota/kuota-form-sheet.tsx
- `renderDialog()` --calls--> `KuotaImportDialog()`  [EXTRACTED]
  src/app/(app)/cuti/kuota/kuota-import-dialog.test.tsx → src/app/(app)/cuti/kuota/kuota-import-dialog.tsx
- `renderSheet()` --calls--> `PengajuanFormSheet()`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.test.tsx → src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.tsx
- `renderClient()` --calls--> `PengajuanPageClient()`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-klaim.test.tsx → src/app/(app)/cuti/pengajuan/pengajuan-page-client.tsx
- `renderClient()` --calls--> `PengajuanPageClient()`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-page-client.test.tsx → src/app/(app)/cuti/pengajuan/pengajuan-page-client.tsx

## Import Cycles
- None detected.

## Communities (89 total, 5 thin omitted)

### Community 0 - "OrgChart"
Cohesion: 0.06
Nodes (4): ChartState, d3-org-chart, NodeObject, OrgChart

### Community 1 - "jenis-sp.ts"
Cohesion: 0.08
Nodes (40): AlertDialogMedia(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage(), BreadcrumbSeparator() (+32 more)

### Community 2 - "roles-client.tsx"
Cohesion: 0.07
Nodes (41): ActionType, getActionBadgeInfo(), MODULE_REGISTRY, ModuleConfig, PERMISSION_DEFINITIONS, PermissionDefinition, resolveModuleConfig(), resolvePermissionMeta() (+33 more)

### Community 3 - "button.tsx"
Cohesion: 0.13
Nodes (36): CrudLike, Editing, SectionCrudSlot(), SlotQuery, PdfViewer, SlipGajiPreviewDialog(), SlipGajiPreviewDialogProps, SignerPicker() (+28 more)

### Community 4 - "keluarga-client.tsx"
Cohesion: 0.07
Nodes (61): KARTU_COLUMNS, KartuIdentitasPage(), KartuToolbar(), KEAHLIAN_COLUMNS, KeahlianPage(), KeahlianToolbar(), TINGKAT_LABEL, KELUARGA_COLUMNS (+53 more)

### Community 5 - "appwriteSession.ts"
Cohesion: 0.13
Nodes (22): ADR-0001, ADR-0010, ADR-0041, AccountSession, appwriteRequest(), fetchAccount(), mintCache, mintJWT() (+14 more)

### Community 6 - "kepegawaian.ts"
Cohesion: 0.07
Nodes (38): FilterState, CHART_COLORS, useLaporanStatistik(), getLaporanStatistik(), STATISTIK_OPTIONS, StatistikDataMap, StatistikFetchParams, StatistikOption (+30 more)

### Community 7 - "field-renderers.tsx"
Cohesion: 0.18
Nodes (42): KuotaFormSheet(), Props, SheetEditGaji(), Props, SheetEditProfil(), FormValues, KartuIdentitasFormSheet(), normalizeFk() (+34 more)

### Community 8 - "ref_tanstack_react_query"
Cohesion: 0.07
Nodes (4): renderDialog(), mockSearchParams, MOCK_PROSES, useBatchMasterProses()

### Community 9 - "batch.ts"
Cohesion: 0.09
Nodes (18): useDeleteBatch(), useReprocessBatch(), BatchSearchParams, GajiBatchMasterPostRequest, GajiBatchRootErrorLogsResponse, GajiBatchRootLampiranMiniResponse, GajiBatchRootPostRequest, GajiBatchRootProcessRequest (+10 more)

### Community 10 - "pendukung-layout-client.tsx"
Cohesion: 0.21
Nodes (11): ENABLED_CATEGORIES, Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, PendukungLayout(), Rail() (+3 more)

### Community 11 - "profesi.ts"
Cohesion: 0.14
Nodes (13): AlatKerjaPostRequest, AlatKerjaRow, ApdPostRequest, ApdRow, GradeMiniResponse, ListResultProfesiListResponse, PageProfesiDetail, PageResultPageProfesiDetail (+5 more)

### Community 12 - "usePendukungQueries.ts"
Cohesion: 0.07
Nodes (26): useKartuIdentitasDetail(), useKartuIdentitasList(), useKeahlianDetail(), useKeahlianList(), useKeluargaDetail(), useKeluargaList(), usePelatihanDetail(), usePelatihanList() (+18 more)

### Community 13 - "sidebar.tsx"
Cohesion: 0.11
Nodes (33): AppShell(), MODULE_ENTITY_MAP, MODULES, SidebarEntityLink(), SidebarModule, SidebarModuleNav(), SidebarSubGroup, VisibleSidebarModule (+25 more)

### Community 14 - "statistik-page-client.tsx"
Cohesion: 0.18
Nodes (18): BULAN_NAMES, StandardStatistikSection(), StatistikPageClient(), MARGIN, StatistikBarChart(), StatistikBarChartProps, StatistikPieChart(), StatistikPieChartProps (+10 more)

### Community 15 - "hasPermission"
Cohesion: 0.17
Nodes (31): CutiKuotaPage(), DataPegawaiPage(), PegawaiRootPage(), PendukungRootPage(), RiwayatRootPage(), TambahPegawaiPage(), TerminasiPage(), DNPReportPage() (+23 more)

### Community 16 - "section-left-panel.tsx"
Cohesion: 0.14
Nodes (22): DashboardClient(), DashboardPage(), Field(), SectionLeftPanel(), SectionRightPanel(), Accordion(), AccordionContent(), AccordionItem() (+14 more)

### Community 17 - "kontrak-form-sheet.tsx"
Cohesion: 0.09
Nodes (20): FormValues, normalizeFk(), Props, schema, SectionLabel(), useGolonganOptions(), FormValues, normalizeFk() (+12 more)

### Community 18 - "components/periode-filter.tsx"
Cohesion: 0.28
Nodes (9): getYearOptions(), MONTH_OPTIONS, PeriodeFilter(), PeriodeFilterProps, PeriodeSelect(), PeriodeSelectProps, useVerifikasiFilters(), usePeriodeFilter() (+1 more)

### Community 19 - "users-client.tsx"
Cohesion: 0.30
Nodes (21): PersetujuanClient(), TambahanClient(), makeColumns(), UsersClient(), ReprocessButton(), ReprocessButtonProps, VerifyButton(), VerifyButtonProps (+13 more)

### Community 20 - "client.ts"
Cohesion: 0.17
Nodes (12): SanksiManager(), SanksiManagerProps, SanksiRow, masterKeys, ProfilFormValues, schema, toDefaults(), useEditProfilPegawai() (+4 more)

### Community 21 - "dnp-page-client.tsx"
Cohesion: 0.17
Nodes (22): DnpGroup, DnpItemWithIndex, DnpPageClient(), formatDnpDate(), formatOrgGroupName(), getOrgSortOrder(), groupDnpByOrganisasi(), COLUMN_NUMBERS (+14 more)

### Community 22 - "useDashboardSections.tsx"
Cohesion: 0.18
Nodes (21): SECTIONS, keahlianMutationUrl, pelatihanMutationUrl, pendidikanMutationUrl, pengalamanKerjaMutationUrl, profilKeys, DashboardQuery, useDashboardSections() (+13 more)

### Community 23 - "keahlian.config.ts"
Cohesion: 0.17
Nodes (21): EntityFormModalProps, FormField, keahlianFormFields, keahlianFormSchema, TINGKAT_KEMAMPUAN_OPTIONS, keluargaCrudConfig, keluargaFormFields, keluargaFormSchema (+13 more)

### Community 24 - "throwIfNotOk"
Cohesion: 0.15
Nodes (20): usePegawaiSession(), useCutiKuotaPegawai(), useCutiList(), useCutiPegawaiList(), useKontrakDetail(), useKontrakList(), useKontrakPegawaiList(), useMutasiContextData() (+12 more)

### Community 25 - "mutasi-page-client.tsx"
Cohesion: 0.20
Nodes (13): formatDate(), getJenisLabel(), MUTASI_TYPES, MutasiPageClient(), ReportTable(), laporanKeys, LaporanSoParams, LaporanStatistikParams (+5 more)

### Community 26 - "dropdown-menu.tsx"
Cohesion: 0.12
Nodes (21): Avatar(), AvatarBadge(), AvatarFallback(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), DropdownMenu(), DropdownMenuCheckboxItem() (+13 more)

### Community 27 - "statistik-pendidikan2-view.tsx"
Cohesion: 0.53
Nodes (5): StatistikPendidikan2View(), handleExport(), StatistikPendidikan2ViewProps, exportStatistikPendidikan2Excel(), StatistikPendidikan2Response

### Community 28 - "riwayat.ts"
Cohesion: 0.03
Nodes (103): Props, Props, SignerPickerProps, Props, potonganTkkConfig, STATUS_KEPEGAWAIAN_OPTIONS, CutiJenisResponse, CutiPengajuanKlaimPostRequest (+95 more)

### Community 29 - "kuota.ts"
Cohesion: 0.07
Nodes (33): ApprovalSearchParams, CutiApprovalMiniResponse, CutiApprovalPostRequest, PageCutiApprovalMiniResponse, CutiKuotaImportRequest, CutiKuotaPegawaiResponse, CutiKuotaPostRequest, CutiKuotaPutRequest (+25 more)

### Community 30 - "ref_zod"
Cohesion: 0.06
Nodes (57): ADR-0008, alasanBerhentiConfig, EntityConfig, FKSource, makeConfig(), namaWajib, nameCol, nameField (+49 more)

### Community 31 - "biodata.ts"
Cohesion: 0.18
Nodes (25): extractErrorMessage(), RFC-7807, useAdminBiodataMutation(), BiodataPatchRequest, BiodataResponse, PegawaiPatchProfil, PegawaiPostRequest, PegawaiPutRequest (+17 more)

### Community 32 - "components/rincian-gaji-panel.tsx"
Cohesion: 0.17
Nodes (16): STATUS_BADGE, STATUS_LABEL, VerifikasiClient(), VerifikasiClientProps, OrganisasiTableGroup(), OrganisasiTableGroupProps, PegawaiOrganisasiTable(), PegawaiOrganisasiTableProps (+8 more)

### Community 33 - "providers.tsx"
Cohesion: 0.25
Nodes (5): inter, metadata, RootLayout(), handleSessionExpired(), Providers()

### Community 34 - "useFkOptions"
Cohesion: 0.24
Nodes (14): FormValues, schema, TambahPegawaiForm(), useJabatanByOrganisasi(), pegawaiKeys, GajiFormValues, schema, toDefaults() (+6 more)

### Community 35 - "so-page-client.tsx"
Cohesion: 0.44
Nodes (7): metadata, StrukturOrganisasiReportPage(), OrgChartView, SoPageClient(), SoChartSkeleton(), SoPageSkeleton(), useLaporanSo()

### Community 36 - "mutasi-form-sheet.tsx"
Cohesion: 0.15
Nodes (14): FormValues, JENIS_SK_BY_MUTASI, Props, schema, SectionLabel(), normalizeFk(), useJabatanProfesiCascade(), useMutasiFormQueries() (+6 more)

### Community 37 - "ref_react"
Cohesion: 0.10
Nodes (27): KomponenDialogProps, FormulaEditorProps, JENIS_LABEL, OPERATORS, KomponenTableProps, appendKode(), formatFormula(), INITIAL_KOMPONEN_FORM (+19 more)

### Community 38 - "command.tsx"
Cohesion: 0.27
Nodes (14): FKComboboxFilter(), FKComboboxFilterProps, FKCombobox(), FKComboboxProps, Command(), CommandDialog(), CommandEmpty(), CommandGroup() (+6 more)

### Community 39 - "profil.ts"
Cohesion: 0.07
Nodes (54): GajiProfilPostRequest, GajiProfilPutRequest, ListResultGajiProfilResponse, PageGajiProfilResponse, PageResultPageGajiProfilResponse, SingleResultGajiProfilResponse, KartuIdentitasDetail, KartuIdentitasSearchParams (+46 more)

### Community 40 - "enum-labels.ts"
Cohesion: 0.14
Nodes (24): ActionButtons(), Field(), Props, RingkasanPanel(), SectionLabel(), SectionSkeleton(), HUBUNGAN_KELUARGA_INT, hubunganKeluargaFilterOptions() (+16 more)

### Community 41 - "tambahan-client.tsx"
Cohesion: 0.19
Nodes (13): PersetujuanClientProps, TambahanClientProps, BATCH_COLUMNS, STATUS_BADGE, STATUS_LABELS, STATUS_OPTIONS, penggajianKeys, batchKeys (+5 more)

### Community 42 - "sanksi/form.tsx"
Cohesion: 0.27
Nodes (9): SanksiForm(), SanksiFormProps, sanksiDefaults(), SanksiFormValues, sanksiSchema, SWITCH_LABELS, SwitchField, MasterSwitch() (+1 more)

### Community 43 - "persetujuan-page-client.tsx"
Cohesion: 0.14
Nodes (22): DetailApprovalDialog(), DetailApprovalDialogProps, DetailTab(), RiwayatTab(), StatusBadge(), CURRENT_YEAR, PersetujuanPageClientProps, RW_OPTIONS (+14 more)

### Community 44 - "dashboard-sections.tsx"
Cohesion: 0.17
Nodes (17): SectionCrudSlotProps, keahlianCrudConfig, pelatihanCrudConfig, pendidikanCrudConfig, pengalamanKerjaCrudConfig, boolStr(), formatPeriode(), hubunganKeluarga() (+9 more)

### Community 45 - "cuti/page.test.tsx"
Cohesion: 0.16
Nodes (11): Page(), KUOTA_PREV_ROW, KUOTA_ROW, MOCK_KUOTA_PAGE_CONTENT, MOCK_KUOTA_PREV_IGNORED, MOCK_PAGE, MOCK_ROWS, mockDefaultFetch() (+3 more)

### Community 46 - "riwayat-layout-client.tsx"
Cohesion: 0.24
Nodes (10): Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, Rail(), RAIL_ITEMS, RailSkeleton() (+2 more)

### Community 47 - "mutasi-client.tsx"
Cohesion: 0.31
Nodes (6): MutasiLampiranCard(), MUTASI_COLUMNS, PairCell(), rp(), SkCell(), val()

### Community 48 - "PageQuery"
Cohesion: 0.03
Nodes (83): ProfilSearchParams, CutiJenisPostRequest, CutiJenisPutRequest, JenisSearchParams, ListResultCutiJenisMiniResponse, PageCutiJenisResponse, PageResultPageCutiJenisResponse, SingleResultCutiJenisResponse (+75 more)

### Community 49 - "ref_testing_library_user_event"
Cohesion: 0.13
Nodes (12): mockFetch(), okJson(), renderClient(), mockFetch(), okJson(), renderClient(), MOCK_PAGE, MOCK_ROWS (+4 more)

### Community 50 - "page-client.tsx"
Cohesion: 0.22
Nodes (12): FILTERS, formatDate(), LepasTanggunganAnakPageClient(), LtaRows(), reportMonth(), mockQuery(), buttonVariants, Calendar() (+4 more)

### Community 51 - "ref_next"
Cohesion: 0.09
Nodes (23): biodataColumns, DataPegawaiClient(), pegawaiColumns, AlasanBerhentiPage(), GolonganPage(), GradePage(), HariLiburPage(), JabatanPage() (+15 more)

### Community 52 - "org-chart.tsx"
Cohesion: 0.32
Nodes (10): downloadFile(), exportHighDefChart(), ExportOptions, OrgChartProps, OrgChartView(), escapeHtml(), OrgChartNode, renderNodeContent() (+2 more)

### Community 53 - "kuota-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 54 - "approval-client.tsx"
Cohesion: 0.32
Nodes (7): ApprovalClient(), COLUMNS, FIELD_MAP, FieldDef, resolveValue(), STATUS_LABEL, useProfilApproval()

### Community 55 - "kontrak-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 56 - "apiErrorMessage"
Cohesion: 0.17
Nodes (10): CURRENT_YEAR, FormValues, normalizeFk(), Props, schema, TINGKAT_OPTIONS, useSaveKuotaMutation(), changePassword() (+2 more)

### Community 57 - "_shared/index.ts"
Cohesion: 0.33
Nodes (4): ListResultStatusPegawaiResponse, StatusPegawaiResponse, EnumOption, ListResultEnumOption

### Community 58 - "persetujuan-client.test.tsx"
Cohesion: 0.08
Nodes (23): asPage(), createWrapper(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, mockFetch(), mockSearchParams (+15 more)

### Community 59 - "Label"
Cohesion: 0.27
Nodes (10): ProfesiForm(), ProfesiFormProps, profesiDefaults(), ProfesiFormValues, profesiSchema, ProfilDialog(), ProfilDialogProps, Label() (+2 more)

### Community 60 - "ref_lucide_react"
Cohesion: 0.12
Nodes (15): ChangePasswordForm(), Data, PasswordField(), schema, ProfilPage(), Data, LoginForm(), LoginPage() (+7 more)

### Community 61 - "pengajuan-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTomorrowInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 62 - "sanksi.ts"
Cohesion: 0.14
Nodes (14): JenisSpSimple, ListResultSanksiJenisSpList, ListResultSanksiQuery, PageResultPageSanksiQuery, PageSanksiQuery, PatchSanksiJenisSpRequest, SanksiJenisSpList, SanksiPostRequest (+6 more)

### Community 63 - "terminasi-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 64 - "kontrak-page-client.tsx"
Cohesion: 0.27
Nodes (11): ContractRows(), FILTERS, formatKontrakDate(), KontrakPageClient(), remainingTerm(), SKELETON_ROWS, mockQuery(), refetch (+3 more)

### Community 65 - "pdf-viewer.test.tsx"
Cohesion: 0.18
Nodes (4): MOCK_PDF_BUFFER, mockCreateObjectURL, mockResizeObserver, mockRevokeObjectURL

### Community 66 - "crud-form.tsx"
Cohesion: 0.12
Nodes (38): CURRENT_YEAR, KuotaImportDialog(), KuotaImportDialogProps, YEAR_OPTIONS, CURRENT_YEAR, KuotaPageClient(), ADR-0040, YEAR_OPTIONS (+30 more)

### Community 68 - "sp-client.tsx"
Cohesion: 0.33
Nodes (7): Page(), FileCell(), isImage(), isPdf(), SP_COLUMNS, SpClient(), SpToolbar()

### Community 69 - "verifikasi-client.test.tsx"
Cohesion: 0.22
Nodes (9): asPage(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, MOCK_MASTER_INTERLEAVED, MOCK_PROSES, mockFetch() (+1 more)

### Community 70 - "proses-gaji-client.tsx"
Cohesion: 0.08
Nodes (37): EntityFormModal(), KpiClient(), KpiPage(), metadata, BASE_COLUMNS, formatPeriodeIndo(), parseYearMonth(), ProsesGajiClientProps (+29 more)

### Community 71 - "pengajuan-page-client.tsx"
Cohesion: 0.20
Nodes (13): ADR-0043, CutiPengajuanPage(), CURRENT_YEAR, JenisBadge(), KuotaStrip(), PengajuanPageClient(), PengajuanPageClientProps, STATUS_ICONS (+5 more)

### Community 72 - "useBatchInfo.test.tsx"
Cohesion: 0.27
Nodes (7): BatchContext, BatchProvider(), BatchState, useBatchContext(), Consumer(), MOCK_BATCH, useBatchInfo()

### Community 73 - "utils.ts"
Cohesion: 0.09
Nodes (20): FormValues, KuotaFormSheetProps, numField, schema, toNum(), CURRENT_YEAR, FormValues, normalizeFk() (+12 more)

### Community 74 - "kpi.ts"
Cohesion: 0.18
Nodes (13): KpiFormDialogProps, KPI_COLUMNS, KpiFormValues, kpiSchema, SelectedPegawaiInfo, useKpiForm(), UseKpiFormProps, useCreateKpi() (+5 more)

### Community 75 - "master-entity-types.ts"
Cohesion: 0.04
Nodes (90): MasterEntityName, MasterEntityTypes, SingleResultString, AlasanBerhentiListResponse, AlasanBerhentiPostRequest, AlasanBerhentiQuery, AlasanBerhentiSearchParams, ListResultAlasanBerhentiListResponse (+82 more)

### Community 76 - "jabatan.ts"
Cohesion: 0.20
Nodes (9): JabatanListResponse, JabatanPostRequest, JabatanPutRequest, JabatanSearchParams, ListResultJabatanListResponse, ListResultJabatanQuery, PageJabatanQuery, PageResultPageJabatanQuery (+1 more)

### Community 77 - "input-group.tsx"
Cohesion: 0.28
Nodes (7): InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupText(), InputGroupTextarea()

### Community 78 - "Badge"
Cohesion: 0.39
Nodes (8): StatusBadge(), StatusBadge(), StatusBadge(), StatusBadge(), Badge(), badgeVariants, approvalStatusTone(), labelApprovalStatus()

### Community 79 - "pengajuan-klaim.test.tsx"
Cohesion: 0.33
Nodes (6): MOCK_APPROVED_CLAIMED, MOCK_KLAIM, MOCK_PENGAJUAN, mockFetch(), okJson(), renderClient()

### Community 80 - "edit-gaji-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_RUMAH_DINAS, mockFetch(), okJson(), renderSheet()

### Community 81 - "edit-profil-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_SOFT_FK, mockFetch(), okJson(), renderSheet()

### Community 82 - "sk-form-sheet.test.tsx"
Cohesion: 0.47
Nodes (5): fillRequiredFields(), mockFetch(), okJson(), pickTodayInOpenPopover(), renderSheet()

### Community 105 - "apiErrorMessage"
Cohesion: 0.19
Nodes (18): generateListHari(), hitungHari(), klaimFormSchema(), KlaimFormValues, ASAL, KlaimFormSheet(), KlaimFormSheetProps, besok() (+10 more)

### Community 107 - "terminasi-client.tsx"
Cohesion: 0.31
Nodes (6): TerminasiClient(), queryClient, renderComponent(), TERMINASI_TABS, TerminasiTabId, useTerminasiTable()

## Knowledge Gaps
- **12 isolated node(s):** `ADR-0040`, `ADR-0043`, `ADR-0040`, `ADR-0040`, `ADR-0008` (+7 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 685 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `jenis-sp.ts` to `roles-client.tsx`, `button.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `pendukung-layout-client.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `components/periode-filter.tsx`, `users-client.tsx`, `dnp-page-client.tsx`, `dropdown-menu.tsx`, `components/rincian-gaji-panel.tsx`, `mutasi-form-sheet.tsx`, `command.tsx`, `enum-labels.ts`, `sanksi/form.tsx`, `persetujuan-page-client.tsx`, `dashboard-sections.tsx`, `riwayat-layout-client.tsx`, `page-client.tsx`, `approval-client.tsx`, `Label`, `ref_lucide_react`, `crud-form.tsx`, `proses-gaji-client.tsx`, `pengajuan-page-client.tsx`, `utils.ts`, `input-group.tsx`, `Badge`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **What connects `ADR-0040`, `ADR-0043`, `ADR-0040` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `OrgChart` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `crud-form.tsx` to `jenis-sp.ts`, `roles-client.tsx`, `button.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `users-client.tsx`, `dnp-page-client.tsx`, `mutasi-page-client.tsx`, `statistik-pendidikan2-view.tsx`, `components/rincian-gaji-panel.tsx`, `useFkOptions`, `so-page-client.tsx`, `mutasi-form-sheet.tsx`, `ref_react`, `command.tsx`, `enum-labels.ts`, `tambahan-client.tsx`, `sanksi/form.tsx`, `persetujuan-page-client.tsx`, `mutasi-client.tsx`, `page-client.tsx`, `ref_next`, `org-chart.tsx`, `approval-client.tsx`, `apiErrorMessage`, `Label`, `ref_lucide_react`, `kontrak-page-client.tsx`, `sp-client.tsx`, `proses-gaji-client.tsx`, `pengajuan-page-client.tsx`, `utils.ts`, `input-group.tsx`, `apiErrorMessage`, `terminasi-client.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `jenis-sp.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07928118393234672 - nodes in this community are weakly interconnected._
- **Why does `PageQuery` connect `PageQuery` to `roles-client.tsx`, `ref_react`, `kepegawaian.ts`, `profil.ts`, `batch.ts`, `master-entity-types.ts`, `jabatan.ts`, `profesi.ts`, `riwayat.ts`, `kuota.ts`, `sanksi.ts`, `biodata.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `roles-client.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07297726070861978 - nodes in this community are weakly interconnected._