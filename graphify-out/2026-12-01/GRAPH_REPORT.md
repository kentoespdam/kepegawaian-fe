# Graph Report - kepegawaian-fe  (2026-12-01)

## Corpus Check
- 491 files · ~156,609 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .ico 1, .css 1, (none) 1)

## Summary
- 2324 nodes · 9220 edges · 78 communities (75 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `53e7dbca`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OrgChart
- jenis-sp.ts
- role-permission-dialog.tsx
- button.tsx
- keluarga-client.tsx
- appwriteSession.ts
- kepegawaian.ts
- field-renderers.tsx
- ref_vitest
- ref_tanstack_react_query
- pendukung-layout-client.tsx
- master-entity-types.ts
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
- auth/index.ts
- dashboard-sections.tsx
- throwIfNotOk
- mutasi-page-client.tsx
- dropdown-menu.tsx
- statistik-pendidikan2-view.tsx
- riwayat.ts
- kuota.ts
- ref_zod
- useAdminBiodataMutation.ts
- components/rincian-gaji-panel.tsx
- providers.tsx
- useFkOptions
- duk-page-client.tsx
- mutasi-form-sheet.tsx
- ref_react
- command.tsx
- profil.ts
- ref_tanstack_react_query
- users.ts
- sanksi/form.tsx
- pengajuan.ts
- tunjangan.ts
- cuti/page.test.tsx
- riwayat-layout-client.tsx
- mutasi-client.tsx
- detail-dasar-gaji.ts
- parameter-setting.ts
- roles-client.tsx
- ref_next
- sidebar-utils.ts
- kuota-form-sheet.test.tsx
- approval-client.tsx
- kontrak-form-sheet.test.tsx
- useCutiKuota.ts
- _shared/index.ts
- persetujuan-client.test.tsx
- useProfilApproval.ts
- login-form.tsx
- pengajuan-form-sheet.test.tsx
- data-pegawai-client.tsx
- terminasi-form-sheet.test.tsx
- (app)/page.tsx
- useDataPegawai.ts
- crud-form.tsx
- HttpError
- statistik/types.ts
- DataTable
- pengajuan-page-client.tsx
- utils.ts
- kpi.ts
- PageQuery
- apiErrorMessage
- TerminasiClient

## God Nodes (most connected - your core abstractions)
1. `cn()` - 205 edges
2. `Button()` - 195 edges
3. `hasPermission()` - 90 edges
4. `verifySession` - 90 edges
5. `throwIfNotOk()` - 89 edges
6. `PageQuery` - 87 edges
7. `toApiParams()` - 72 edges
8. `Input()` - 63 edges
9. `DataTable()` - 61 edges
10. `ConfirmDeleteDialog()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `renderSheet()` --calls--> `KuotaFormSheet()`  [EXTRACTED]
  src/app/(app)/cuti/kuota/kuota-form-sheet.test.tsx → src/app/(app)/cuti/kuota/kuota-form-sheet.tsx
- `renderDialog()` --calls--> `KuotaImportDialog()`  [EXTRACTED]
  src/app/(app)/cuti/kuota/kuota-import-dialog.test.tsx → src/app/(app)/cuti/kuota/kuota-import-dialog.tsx
- `renderSheet()` --calls--> `PengajuanFormSheet()`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.test.tsx → src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.tsx
- `renderClient()` --calls--> `PersetujuanPageClient()`  [EXTRACTED]
  src/app/(app)/cuti/persetujuan/persetujuan-page-client.test.tsx → src/app/(app)/cuti/persetujuan/persetujuan-page-client.tsx
- `renderSheet()` --calls--> `KontrakFormSheet()`  [EXTRACTED]
  src/app/(app)/kepegawaian/data/[pegawaiId]/riwayat/kontrak/kontrak-form-sheet.test.tsx → src/app/(app)/kepegawaian/data/[pegawaiId]/riwayat/kontrak/kontrak-form-sheet.tsx

## Import Cycles
- None detected.

## Communities (78 total, 3 thin omitted)

### Community 0 - "OrgChart"
Cohesion: 0.06
Nodes (4): ChartState, d3-org-chart, NodeObject, OrgChart

### Community 1 - "jenis-sp.ts"
Cohesion: 0.10
Nodes (29): AlertDialogMedia(), AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem() (+21 more)

### Community 2 - "role-permission-dialog.tsx"
Cohesion: 0.16
Nodes (19): ActionType, getActionBadgeInfo(), MODULE_REGISTRY, ModuleConfig, PERMISSION_DEFINITIONS, PermissionDefinition, resolveModuleConfig(), resolvePermissionMeta() (+11 more)

### Community 3 - "button.tsx"
Cohesion: 0.13
Nodes (43): SectionCrudSlot(), PdfViewer, SlipGajiPreviewDialog(), SlipGajiPreviewDialogProps, SignerPicker(), FormContainer(), CreateBatchDialog(), CreateBatchDialogProps (+35 more)

### Community 4 - "keluarga-client.tsx"
Cohesion: 0.07
Nodes (30): KARTU_COLUMNS, KartuIdentitasPage(), KartuToolbar(), KELUARGA_COLUMNS, KeluargaPage(), KeluargaToolbar(), PELATIHAN_COLUMNS, PelatihanPage() (+22 more)

### Community 5 - "appwriteSession.ts"
Cohesion: 0.16
Nodes (18): ADR-0010, ADR-0041, AccountSession, appwriteRequest(), fetchAccount(), mintCache, mintJWT(), readSession() (+10 more)

### Community 6 - "kepegawaian.ts"
Cohesion: 0.08
Nodes (24): KenaikanBerkalaResponse, KepegawaianSearchParams, KontrakResponse, ListResultSoResponse, LtaCountResponse, LtaResponse, SingleResultListDnpResponse, SingleResultListDukResponse (+16 more)

### Community 7 - "field-renderers.tsx"
Cohesion: 0.14
Nodes (47): KuotaFormSheet(), Props, SheetEditGaji(), Props, SheetEditProfil(), FormValues, KartuIdentitasFormSheet(), normalizeFk() (+39 more)

### Community 8 - "ref_vitest"
Cohesion: 0.04
Nodes (31): renderDialog(), mockFetch(), okJson(), renderClient(), MOCK_DETAIL, MOCK_DETAIL_NO_RUMAH_DINAS, mockFetch(), okJson() (+23 more)

### Community 9 - "ref_tanstack_react_query"
Cohesion: 0.07
Nodes (28): BatchContext, BatchProvider(), BatchState, useBatchContext(), penggajianKeys, useDeleteBatch(), batchKeys, useBatchList() (+20 more)

### Community 10 - "pendukung-layout-client.tsx"
Cohesion: 0.21
Nodes (11): ENABLED_CATEGORIES, Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, PendukungLayout(), Rail() (+3 more)

### Community 11 - "master-entity-types.ts"
Cohesion: 0.04
Nodes (73): MasterEntityName, MasterEntityTypes, AlasanBerhentiListResponse, AlasanBerhentiPostRequest, AlasanBerhentiQuery, GolonganListResponse, GolonganPostRequest, GolonganQuery (+65 more)

### Community 12 - "usePendukungQueries.ts"
Cohesion: 0.09
Nodes (21): useKartuIdentitasDetail(), useKartuIdentitasList(), useKeahlianDetail(), useKeluargaDetail(), usePelatihanDetail(), usePendidikanDetail(), usePendukungDetail(), usePendukungList() (+13 more)

### Community 13 - "sidebar.tsx"
Cohesion: 0.09
Nodes (43): AppShell(), MODULE_ENTITY_MAP, MODULES, SidebarEntityLink(), SidebarModule, SidebarModuleNav(), SidebarSubGroup, VisibleSidebarModule (+35 more)

### Community 14 - "statistik-page-client.tsx"
Cohesion: 0.18
Nodes (18): BULAN_NAMES, StandardStatistikSection(), StatistikPageClient(), MARGIN, StatistikBarChart(), StatistikBarChartProps, StatistikPieChart(), StatistikPieChartProps (+10 more)

### Community 15 - "hasPermission"
Cohesion: 0.17
Nodes (25): CutiKuotaPage(), PegawaiRootPage(), PendukungRootPage(), RiwayatRootPage(), TambahPegawaiPage(), TerminasiPage(), DNPReportPage(), DUKReportPage() (+17 more)

### Community 16 - "section-left-panel.tsx"
Cohesion: 0.05
Nodes (69): StatusBadge(), DetailApprovalDialog(), DetailApprovalDialogProps, DetailTab(), RiwayatTab(), StatusBadge(), StatusBadge(), DashboardClient() (+61 more)

### Community 17 - "kontrak-form-sheet.tsx"
Cohesion: 0.09
Nodes (21): FormValues, normalizeFk(), Props, schema, SectionLabel(), useGolonganOptions(), FormValues, normalizeFk() (+13 more)

### Community 18 - "components/periode-filter.tsx"
Cohesion: 0.33
Nodes (9): getYearOptions(), MONTH_OPTIONS, PeriodeFilter(), PeriodeFilterProps, PeriodeSelect(), PeriodeSelectProps, useVerifikasiFilters(), usePeriodeFilter() (+1 more)

### Community 19 - "users-client.tsx"
Cohesion: 0.20
Nodes (28): PersetujuanClient(), PersetujuanClientProps, TambahanClient(), TambahanClientProps, UsersClient(), ReprocessButton(), ReprocessButtonProps, VerifyButton() (+20 more)

### Community 20 - "client.ts"
Cohesion: 0.16
Nodes (14): ProfesiForm(), ProfesiFormProps, profesiDefaults(), ProfesiFormValues, profesiSchema, masterKeys, useProfesiForm(), ProfilFormValues (+6 more)

### Community 21 - "dnp-page-client.tsx"
Cohesion: 0.24
Nodes (12): DnpGroup, DnpItemWithIndex, DnpPageClient(), formatDnpDate(), formatOrgGroupName(), getOrgSortOrder(), groupDnpByOrganisasi(), ExportReportOptions (+4 more)

### Community 22 - "auth/index.ts"
Cohesion: 0.12
Nodes (12): ADR-0001, CutiPersetujuanPage(), KomponenPage(), ParameterSettingPage(), PendapatanNonPajakPage(), PotonganTkkPage(), TunjanganPage(), ProfilPage() (+4 more)

### Community 23 - "dashboard-sections.tsx"
Cohesion: 0.06
Nodes (58): SectionCrudSlotProps, EntityFormModalProps, FormField, keahlianCrudConfig, keahlianFormFields, keahlianFormSchema, keahlianMutationUrl, TINGKAT_KEMAMPUAN_OPTIONS (+50 more)

### Community 24 - "throwIfNotOk"
Cohesion: 0.12
Nodes (31): useCutiPersetujuanList(), usePegawaiSession(), useKeahlianList(), useKeluargaList(), usePelatihanList(), usePendidikanList(), usePengalamanKerjaList(), useCutiKuotaPegawai() (+23 more)

### Community 25 - "mutasi-page-client.tsx"
Cohesion: 0.18
Nodes (13): formatDate(), getJenisLabel(), MUTASI_TYPES, MutasiPageClient(), ReportTable(), laporanKeys, LaporanSoParams, LaporanStatistikParams (+5 more)

### Community 26 - "dropdown-menu.tsx"
Cohesion: 0.11
Nodes (27): downloadFile(), exportHighDefChart(), ExportOptions, OrgChartProps, OrgChartView(), escapeHtml(), OrgChartNode, renderNodeContent() (+19 more)

### Community 27 - "statistik-pendidikan2-view.tsx"
Cohesion: 0.53
Nodes (5): StatistikPendidikan2View(), handleExport(), StatistikPendidikan2ViewProps, exportStatistikPendidikan2Excel(), StatistikPendidikan2Response

### Community 28 - "riwayat.ts"
Cohesion: 0.04
Nodes (90): Props, Props, SignerPickerProps, Props, CutiPengajuanMiniResponse, LampiranSkAcceptRequest, LampiranSkPostRequest, ListResultLampiranSkQuery (+82 more)

### Community 29 - "kuota.ts"
Cohesion: 0.10
Nodes (22): ApprovalSearchParams, CutiApprovalMiniResponse, CutiApprovalPostRequest, PageCutiApprovalMiniResponse, CutiKuotaImportRequest, CutiKuotaPostRequest, CutiKuotaPutRequest, CutiKuotaSisa (+14 more)

### Community 30 - "ref_zod"
Cohesion: 0.06
Nodes (55): ADR-0008, rp(), val(), alasanBerhentiConfig, EntityConfig, FKSource, makeConfig(), namaWajib (+47 more)

### Community 31 - "useAdminBiodataMutation.ts"
Cohesion: 0.67
Nodes (3): extractErrorMessage(), RFC-7807, useAdminBiodataMutation()

### Community 32 - "components/rincian-gaji-panel.tsx"
Cohesion: 0.13
Nodes (19): STATUS_BADGE, STATUS_LABEL, VerifikasiClient(), VerifikasiClientProps, OrganisasiTableGroup(), OrganisasiTableGroupProps, PegawaiOrganisasiTable(), PegawaiOrganisasiTableProps (+11 more)

### Community 33 - "providers.tsx"
Cohesion: 0.27
Nodes (5): inter, metadata, RootLayout(), handleSessionExpired(), Providers()

### Community 34 - "useFkOptions"
Cohesion: 0.24
Nodes (13): FormValues, schema, TambahPegawaiForm(), useJabatanByOrganisasi(), pegawaiKeys, GajiFormValues, schema, toDefaults() (+5 more)

### Community 35 - "duk-page-client.tsx"
Cohesion: 0.20
Nodes (15): COLUMN_NUMBERS, DukPageClient(), OrgChartView, SoPageClient(), SoChartSkeleton(), SoPageSkeleton(), Card(), CardAction() (+7 more)

### Community 36 - "mutasi-form-sheet.tsx"
Cohesion: 0.29
Nodes (9): FormValues, JENIS_SK_BY_MUTASI, MutasiFormSheet(), Props, schema, SectionLabel(), normalizeFk(), useJabatanProfesiCascade() (+1 more)

### Community 37 - "ref_react"
Cohesion: 0.14
Nodes (18): FormulaEditor(), FormulaEditorProps, JENIS_LABEL, OPERATORS, Textarea(), appendKode(), formatFormula(), INITIAL_KOMPONEN_FORM (+10 more)

### Community 38 - "command.tsx"
Cohesion: 0.17
Nodes (21): FKComboboxFilter(), FKComboboxFilterProps, FKCombobox(), FKComboboxProps, Command(), CommandDialog(), CommandEmpty(), CommandGroup() (+13 more)

### Community 39 - "profil.ts"
Cohesion: 0.06
Nodes (77): BiodataPatchRequest, GajiProfilPostRequest, GajiProfilPutRequest, ListResultGajiProfilResponse, PageGajiProfilResponse, PageResultPageGajiProfilResponse, ProfilSearchParams, SingleResultGajiProfilResponse (+69 more)

### Community 40 - "ref_tanstack_react_query"
Cohesion: 0.20
Nodes (7): systemKeys, ListResultPrefRole, PagePrefRole, PageResultPagePrefRole, PrefRoleStoreRequest, PrefRoleUpdateRequest, SingleResultPrefRole

### Community 41 - "users.ts"
Cohesion: 0.13
Nodes (14): DialogHeaderProps, RolePermissionDialogProps, CreateUserDialogProps, PrefPermission, PrefRole, AppwriteUser, AuthPostRequest, PageResultPageUserResponse (+6 more)

### Community 42 - "sanksi/form.tsx"
Cohesion: 0.18
Nodes (14): SanksiForm(), SanksiFormProps, sanksiDefaults(), SanksiFormValues, sanksiSchema, SWITCH_LABELS, SwitchField, MasterSwitch() (+6 more)

### Community 43 - "pengajuan.ts"
Cohesion: 0.10
Nodes (20): CutiJenisPostRequest, CutiJenisPutRequest, CutiJenisResponse, JenisSearchParams, ListResultCutiJenisMiniResponse, PageCutiJenisResponse, PageResultPageCutiJenisResponse, SingleResultCutiJenisResponse (+12 more)

### Community 44 - "tunjangan.ts"
Cohesion: 0.22
Nodes (9): GajiTunjanganPostRequest, GajiTunjanganPutRequest, GajiTunjanganResponse, JenisTunjangan, ListResultMapStringObject, PageGajiTunjanganResponse, PageResultPageGajiTunjanganResponse, SingleResultGajiTunjanganResponse (+1 more)

### Community 45 - "cuti/page.test.tsx"
Cohesion: 0.16
Nodes (11): Page(), KUOTA_PREV_ROW, KUOTA_ROW, MOCK_KUOTA_PAGE_CONTENT, MOCK_KUOTA_PREV_IGNORED, MOCK_PAGE, MOCK_ROWS, mockDefaultFetch() (+3 more)

### Community 46 - "riwayat-layout-client.tsx"
Cohesion: 0.24
Nodes (10): Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, Rail(), RAIL_ITEMS, RailSkeleton() (+2 more)

### Community 47 - "mutasi-client.tsx"
Cohesion: 0.21
Nodes (9): MUTASI_COLUMNS, PairCell(), rp(), SkCell(), val(), DataTableToolbarProps, DebouncedInput(), FilterField (+1 more)

### Community 48 - "detail-dasar-gaji.ts"
Cohesion: 0.17
Nodes (11): DasarGajiMiniResponse, DetailDasarGajiNominal, DetailDasarGajiPostRequest, DetailDasarGajiPutRequest, DetailDasarGajiResponse, DetailDasarGajiSearchParams, ListResultDetailDasarGajiResponse, PageDetailDasarGajiResponse (+3 more)

### Community 49 - "parameter-setting.ts"
Cohesion: 0.22
Nodes (9): parameterSettingConfig, GajiParameterSettingPostRequest, GajiParameterSettingPutRequest, GajiParameterSettingResponse, ListResultGajiParameterSettingResponse, PageGajiParameterSettingResponse, PageResultPageGajiParameterSettingResponse, ParameterSettingSearchParams (+1 more)

### Community 50 - "roles-client.tsx"
Cohesion: 0.43
Nodes (5): RolesClient(), useRoleManagement(), useAllPermissions(), useAllRoles(), ListResultPrefPermission

### Community 51 - "ref_next"
Cohesion: 0.15
Nodes (19): AppLayout(), AlasanBerhentiPage(), GolonganPage(), GradePage(), HariLiburPage(), JabatanPage(), JenisKeahlianPage(), JenisKitasPage() (+11 more)

### Community 52 - "sidebar-utils.ts"
Cohesion: 0.43
Nodes (5): Entity, MASTER_ENTITIES, entityGate(), filterVisibleEntities(), MASTER_GATE

### Community 53 - "kuota-form-sheet.test.tsx"
Cohesion: 0.20
Nodes (8): KuotaFormSheetProps, mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock, CutiKuotaResponse

### Community 54 - "approval-client.tsx"
Cohesion: 0.11
Nodes (18): CrudLike, Editing, SlotQuery, COLUMNS, FIELD_MAP, FieldDef, resolveValue(), STATUS_LABEL (+10 more)

### Community 55 - "kontrak-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 56 - "useCutiKuota.ts"
Cohesion: 0.33
Nodes (3): useCutiKuotaList(), useSaveKuotaMutation(), CutiKuotaPegawaiResponse

### Community 57 - "_shared/index.ts"
Cohesion: 0.11
Nodes (18): KomponenDialogProps, potonganTkkConfig, STATUS_KEPEGAWAIAN_OPTIONS, ListResultStatusPegawaiResponse, StatusPegawaiResponse, PegawaiPatchGaji, GajiKomponenResponse, GajiPotonganTkkPostRequest (+10 more)

### Community 58 - "persetujuan-client.test.tsx"
Cohesion: 0.06
Nodes (32): asPage(), createWrapper(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, mockFetch(), mockSearchParams (+24 more)

### Community 59 - "useProfilApproval.ts"
Cohesion: 0.33
Nodes (4): useProfilApproval(), PageResultPageProfileUpdateQuery, SingleResultProfilUpdateDetailObject, StatusUpdateProfil

### Community 60 - "login-form.tsx"
Cohesion: 0.31
Nodes (7): Data, LoginForm(), LoginPage(), loginRequest(), useLogin(), LoginFormData, loginSchema

### Community 61 - "pengajuan-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTomorrowInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 62 - "data-pegawai-client.tsx"
Cohesion: 0.47
Nodes (4): biodataColumns, DataPegawaiClient(), pegawaiColumns, DataPegawaiPage()

### Community 63 - "terminasi-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 64 - "(app)/page.tsx"
Cohesion: 0.50
Nodes (3): EntityMeta, Home(), MASTER_CATEGORIES

### Community 65 - "useDataPegawai.ts"
Cohesion: 0.50
Nodes (3): FILTER_PARAMS, TABS, useDataPegawai()

### Community 66 - "crud-form.tsx"
Cohesion: 0.08
Nodes (54): CURRENT_YEAR, KuotaImportDialog(), KuotaImportDialogProps, YEAR_OPTIONS, CURRENT_YEAR, KuotaPageClient(), ADR-0040, YEAR_OPTIONS (+46 more)

### Community 69 - "statistik/types.ts"
Cohesion: 0.18
Nodes (16): FilterState, CHART_COLORS, useLaporanStatistik(), getLaporanStatistik(), STATISTIK_OPTIONS, StatistikDataMap, StatistikFetchParams, StatistikOption (+8 more)

### Community 70 - "DataTable"
Cohesion: 0.10
Nodes (47): KEAHLIAN_COLUMNS, KeahlianPage(), KeahlianToolbar(), TINGKAT_LABEL, CutiPage(), KONTRAK_COLUMNS, KontrakPage(), KontrakToolbar() (+39 more)

### Community 71 - "pengajuan-page-client.tsx"
Cohesion: 0.12
Nodes (21): ADR-0043, CutiPengajuanPage(), MOCK_APPROVED_CLAIMED, MOCK_KLAIM, MOCK_PENGAJUAN, mockFetch(), okJson(), renderClient() (+13 more)

### Community 73 - "utils.ts"
Cohesion: 0.07
Nodes (30): FormValues, numField, schema, toNum(), CURRENT_YEAR, FormValues, normalizeFk(), Props (+22 more)

### Community 74 - "kpi.ts"
Cohesion: 0.13
Nodes (19): KpiFormDialogProps, KPI_COLUMNS, KpiFormValues, kpiSchema, SelectedPegawaiInfo, useKpiForm(), UseKpiFormProps, useCreateKpi() (+11 more)

### Community 75 - "PageQuery"
Cohesion: 0.03
Nodes (94): SingleResultString, AlasanBerhentiSearchParams, ListResultAlasanBerhentiListResponse, PageAlasanBerhentiQuery, PageResultPageAlasanBerhentiQuery, SingleResultAlasanBerhentiQuery, GolonganSearchParams, ListResultGolonganListResponse (+86 more)

### Community 105 - "apiErrorMessage"
Cohesion: 0.16
Nodes (20): generateListHari(), hitungHari(), klaimFormSchema(), KlaimFormValues, ASAL, KlaimFormSheet(), KlaimFormSheetProps, besok() (+12 more)

### Community 107 - "TerminasiClient"
Cohesion: 0.50
Nodes (3): TerminasiClient(), queryClient, renderComponent()

## Knowledge Gaps
- **12 isolated node(s):** `ADR-0040`, `ADR-0043`, `ADR-0040`, `ADR-0040`, `ADR-0008` (+7 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 681 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `jenis-sp.ts` to `role-permission-dialog.tsx`, `button.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `pendukung-layout-client.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `components/periode-filter.tsx`, `users-client.tsx`, `dashboard-sections.tsx`, `dropdown-menu.tsx`, `components/rincian-gaji-panel.tsx`, `duk-page-client.tsx`, `mutasi-form-sheet.tsx`, `ref_react`, `command.tsx`, `sanksi/form.tsx`, `riwayat-layout-client.tsx`, `roles-client.tsx`, `approval-client.tsx`, `crud-form.tsx`, `DataTable`, `pengajuan-page-client.tsx`, `utils.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `ADR-0040`, `ADR-0043`, `ADR-0040` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `OrgChart` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Why does `Button()` connect `button.tsx` to `jenis-sp.ts`, `role-permission-dialog.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `users-client.tsx`, `client.ts`, `dnp-page-client.tsx`, `mutasi-page-client.tsx`, `dropdown-menu.tsx`, `statistik-pendidikan2-view.tsx`, `components/rincian-gaji-panel.tsx`, `useFkOptions`, `duk-page-client.tsx`, `mutasi-form-sheet.tsx`, `ref_react`, `command.tsx`, `sanksi/form.tsx`, `mutasi-client.tsx`, `roles-client.tsx`, `ref_next`, `approval-client.tsx`, `login-form.tsx`, `crud-form.tsx`, `DataTable`, `pengajuan-page-client.tsx`, `utils.ts`, `apiErrorMessage`, `TerminasiClient`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `jenis-sp.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1006006006006006 - nodes in this community are weakly interconnected._
- **Why does `PageQuery` connect `PageQuery` to `kepegawaian.ts`, `profil.ts`, `ref_tanstack_react_query`, `ref_tanstack_react_query`, `kpi.ts`, `pengajuan.ts`, `master-entity-types.ts`, `tunjangan.ts`, `users.ts`, `detail-dasar-gaji.ts`, `parameter-setting.ts`, `_shared/index.ts`, `riwayat.ts`, `kuota.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `button.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12852022529441884 - nodes in this community are weakly interconnected._