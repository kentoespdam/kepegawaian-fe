# Graph Report - kepegawaian-fe  (2026-12-01)

## Corpus Check
- 487 files · ~155,454 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .ico 1, .css 1, (none) 1)

## Summary
- 2311 nodes · 9165 edges · 79 communities (76 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c25ec645`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OrgChart
- jenis-sp.ts
- roles.ts
- button.tsx
- keluarga-client.tsx
- appwriteSession.ts
- kepegawaian.ts
- field-renderers.tsx
- pdf-viewer.test.tsx
- ref_tanstack_react_query
- Skeleton
- master-entity-types.ts
- button.tsx
- sidebar.tsx
- statistik-page-client.tsx
- hasPermission
- section-left-panel.tsx
- kontrak-form-sheet.tsx
- tambahan-client.tsx
- users-client.tsx
- client.ts
- dnp-page-client.tsx
- enum-labels.ts
- dashboard-sections.tsx
- throwIfNotOk
- so-page-client.tsx
- dropdown-menu.tsx
- Button
- riwayat.ts
- kuota.ts
- ref_zod
- pegawai.ts
- components/rincian-gaji-panel.tsx
- providers.tsx
- useFkOptions
- employee.schema.ts
- mutasi-form-sheet.tsx
- ref_react
- command.tsx
- profil.ts
- sanksi.ts
- persetujuan-page-client.tsx
- sanksi/form.tsx
- pengajuan.ts
- tunjangan.ts
- cuti/page.test.tsx
- sheet.tsx
- mutasi-client.tsx
- verifikasi-client.test.tsx
- sp-client.tsx
- tambahan-client.test.tsx
- ref_next
- components/periode-filter.tsx
- kuota-form-sheet.test.tsx
- approval-client.tsx
- kontrak-form-sheet.test.tsx
- master.schema.ts
- _shared/index.ts
- persetujuan-client.test.tsx
- edit-gaji-sheet.test.tsx
- login-form.tsx
- pengajuan-form-sheet.test.tsx
- tambahan.schema.ts
- terminasi-form-sheet.test.tsx
- edit-profil-sheet.test.tsx
- date.ts
- crud-form.tsx
- sk-form-sheet.test.tsx
- ref_testing_library_user_event
- useLaporanStatistik.ts
- kontrak-form-sheet.tsx
- pengajuan-page-client.tsx
- utils.ts
- kpi.ts
- PageQuery
- klaim-form-sheet.tsx
- ref_vitest

## God Nodes (most connected - your core abstractions)
1. `cn()` - 205 edges
2. `Button()` - 193 edges
3. `throwIfNotOk()` - 89 edges
4. `hasPermission()` - 88 edges
5. `verifySession` - 88 edges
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
- `KlaimFormSheetProps` --references--> `CutiPengajuanResponse`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/klaim-form-sheet.tsx → src/types/cuti/pengajuan.ts
- `renderSheet()` --calls--> `PengajuanFormSheet()`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.test.tsx → src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.tsx
- `PengajuanFormSheetProps` --references--> `CutiPengajuanResponse`  [EXTRACTED]
  src/app/(app)/cuti/pengajuan/pengajuan-form-sheet.tsx → src/types/cuti/pengajuan.ts

## Import Cycles
- None detected.

## Communities (79 total, 3 thin omitted)

### Community 0 - "OrgChart"
Cohesion: 0.06
Nodes (4): ChartState, d3-org-chart, NodeObject, OrgChart

### Community 1 - "jenis-sp.ts"
Cohesion: 0.10
Nodes (30): AlertDialogMedia(), AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem() (+22 more)

### Community 2 - "roles.ts"
Cohesion: 0.06
Nodes (45): ActionType, getActionBadgeInfo(), MODULE_REGISTRY, ModuleConfig, PERMISSION_DEFINITIONS, PermissionDefinition, resolveModuleConfig(), resolvePermissionMeta() (+37 more)

### Community 3 - "button.tsx"
Cohesion: 0.12
Nodes (45): SectionCrudSlot(), PdfViewer, SlipGajiPreviewDialog(), SlipGajiPreviewDialogProps, SignerPicker(), FormContainer(), CreateBatchDialog(), CreateBatchDialogProps (+37 more)

### Community 4 - "keluarga-client.tsx"
Cohesion: 0.09
Nodes (40): KARTU_COLUMNS, KartuIdentitasPage(), KartuToolbar(), KEAHLIAN_COLUMNS, KeahlianPage(), KeahlianToolbar(), TINGKAT_LABEL, KELUARGA_COLUMNS (+32 more)

### Community 5 - "appwriteSession.ts"
Cohesion: 0.13
Nodes (23): ADR-0001, ADR-0010, ADR-0041, AccountSession, appwriteRequest(), fetchAccount(), mintCache, mintJWT() (+15 more)

### Community 6 - "kepegawaian.ts"
Cohesion: 0.08
Nodes (34): StatistikPendidikan2ViewProps, StatistikOptionMeta, KenaikanBerkalaResponse, KepegawaianSearchParams, KontrakResponse, ListResultSoResponse, LtaCountResponse, LtaResponse (+26 more)

### Community 7 - "field-renderers.tsx"
Cohesion: 0.15
Nodes (44): KuotaFormSheet(), besok(), FormValues, PengajuanFormSheet(), PengajuanFormSheetProps, schema, selisihHari(), Props (+36 more)

### Community 8 - "pdf-viewer.test.tsx"
Cohesion: 0.18
Nodes (4): MOCK_PDF_BUFFER, mockCreateObjectURL, mockResizeObserver, mockRevokeObjectURL

### Community 9 - "ref_tanstack_react_query"
Cohesion: 0.06
Nodes (35): KomponenTableProps, BatchContext, BatchProvider(), BatchState, useBatchContext(), penggajianKeys, useBatchAction(), useDeleteBatch() (+27 more)

### Community 10 - "Skeleton"
Cohesion: 0.13
Nodes (21): ENABLED_CATEGORIES, Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, PendukungLayout(), Rail() (+13 more)

### Community 11 - "master-entity-types.ts"
Cohesion: 0.04
Nodes (79): MasterEntityName, MasterEntityTypes, AlasanBerhentiListResponse, AlasanBerhentiPostRequest, AlasanBerhentiQuery, GolonganListResponse, GolonganPostRequest, GolonganQuery (+71 more)

### Community 12 - "button.tsx"
Cohesion: 0.17
Nodes (14): ProfesiForm(), ProfesiFormProps, profesiDefaults(), ProfesiFormValues, profesiSchema, InputGroupAddon(), inputGroupAddonVariants, InputGroupButton() (+6 more)

### Community 13 - "sidebar.tsx"
Cohesion: 0.08
Nodes (48): AppShell(), MODULE_ENTITY_MAP, MODULES, SidebarEntityLink(), SidebarModule, SidebarModuleNav(), SidebarSubGroup, VisibleSidebarModule (+40 more)

### Community 14 - "statistik-page-client.tsx"
Cohesion: 0.13
Nodes (25): BULAN_NAMES, FilterState, StandardStatistikSection(), StatistikPageClient(), MARGIN, StatistikBarChart(), StatistikBarChartProps, StatistikPendidikan2View() (+17 more)

### Community 15 - "hasPermission"
Cohesion: 0.15
Nodes (33): CutiKuotaPage(), CutiPengajuanPage(), DataPegawaiPage(), PegawaiRootPage(), PendukungRootPage(), RiwayatRootPage(), TambahPegawaiPage(), TerminasiPage() (+25 more)

### Community 16 - "section-left-panel.tsx"
Cohesion: 0.13
Nodes (24): DashboardClient(), DashboardPage(), Field(), SectionLeftPanel(), SectionRightPanel(), Accordion(), AccordionContent(), AccordionItem() (+16 more)

### Community 17 - "kontrak-form-sheet.tsx"
Cohesion: 0.13
Nodes (22): FormValues, KontrakFormSheet(), normalizeFk(), Props, schema, SectionLabel(), useGolonganOptions(), FormValues (+14 more)

### Community 18 - "tambahan-client.tsx"
Cohesion: 0.16
Nodes (16): PersetujuanClientProps, TambahanClientProps, STATUS_BADGE, STATUS_LABEL, VerifikasiClient(), VerifikasiClientProps, MONTH_OPTIONS, BATCH_COLUMNS (+8 more)

### Community 19 - "users-client.tsx"
Cohesion: 0.25
Nodes (20): PersetujuanClient(), TambahanClient(), makeColumns(), UsersClient(), ConfirmDeleteDialogProps, ReprocessButton(), ReprocessButtonProps, VerifyButton() (+12 more)

### Community 20 - "client.ts"
Cohesion: 0.17
Nodes (11): SanksiManagerProps, SanksiRow, masterKeys, ProfilFormValues, schema, toDefaults(), useEditProfilPegawai(), FullSanksiPayload (+3 more)

### Community 21 - "dnp-page-client.tsx"
Cohesion: 0.14
Nodes (24): DnpGroup, DnpItemWithIndex, DnpPageClient(), formatDnpDate(), formatOrgGroupName(), getOrgSortOrder(), groupDnpByOrganisasi(), COLUMN_NUMBERS (+16 more)

### Community 22 - "enum-labels.ts"
Cohesion: 0.15
Nodes (22): ActionButtons(), Field(), Props, RingkasanPanel(), SectionLabel(), SectionSkeleton(), HUBUNGAN_KELUARGA_INT, hubunganKeluargaInt() (+14 more)

### Community 23 - "dashboard-sections.tsx"
Cohesion: 0.06
Nodes (58): SectionCrudSlotProps, EntityFormModalProps, FormField, SECTIONS, keahlianCrudConfig, keahlianFormFields, keahlianFormSchema, keahlianMutationUrl (+50 more)

### Community 24 - "throwIfNotOk"
Cohesion: 0.05
Nodes (64): CURRENT_YEAR, CUTI_COLUMNS, CutiPage(), KuotaStrip(), STATUS_ICONS, ADR-0040, YEAR_OPTIONS, useCutiKuotaList() (+56 more)

### Community 25 - "so-page-client.tsx"
Cohesion: 0.27
Nodes (8): OrgChartView, SoPageClient(), SoChartSkeleton(), SoPageSkeleton(), laporanKeys, LaporanSoParams, LaporanStatistikParams, useLaporanSo()

### Community 26 - "dropdown-menu.tsx"
Cohesion: 0.11
Nodes (27): downloadFile(), exportHighDefChart(), ExportOptions, OrgChartProps, OrgChartView(), escapeHtml(), OrgChartNode, renderNodeContent() (+19 more)

### Community 27 - "Button"
Cohesion: 0.12
Nodes (14): CrudLike, Editing, SlotQuery, ChangePasswordForm(), Data, PasswordField(), schema, PdfViewer (+6 more)

### Community 28 - "riwayat.ts"
Cohesion: 0.05
Nodes (66): Props, Props, SignerPickerProps, Props, TERMINASI_TABS, CutiApprovalMiniResponse, LampiranSkAcceptRequest, LampiranSkPostRequest (+58 more)

### Community 29 - "kuota.ts"
Cohesion: 0.10
Nodes (18): CutiKuotaImportRequest, CutiKuotaPegawaiResponse, CutiKuotaPostRequest, CutiKuotaPutRequest, KuotaSearchParams, PageCutiKuotaResponse, PageResultCutiKuotaPegawaiResponse, SingleResultCutiKuotaResponse (+10 more)

### Community 30 - "ref_zod"
Cohesion: 0.12
Nodes (32): ADR-0008, alasanBerhentiConfig, EntityConfig, FKSource, makeConfig(), namaWajib, nameCol, nameField (+24 more)

### Community 31 - "pegawai.ts"
Cohesion: 0.09
Nodes (45): extractErrorMessage(), RFC-7807, useAdminBiodataMutation(), BiodataPatchRequest, BiodataResponse, GradeResponse, JenisKitasResponse, KartuIdentitasMiniResponse (+37 more)

### Community 32 - "components/rincian-gaji-panel.tsx"
Cohesion: 0.16
Nodes (13): OrganisasiTableGroup(), OrganisasiTableGroupProps, PegawaiOrganisasiTable(), PegawaiOrganisasiTableProps, MOCK_PEGAWAI, KomponenTable(), PegawaiDetailKomponenPanel, RincianGajiPanel() (+5 more)

### Community 33 - "providers.tsx"
Cohesion: 0.25
Nodes (5): inter, metadata, RootLayout(), handleSessionExpired(), Providers()

### Community 34 - "useFkOptions"
Cohesion: 0.24
Nodes (14): FormValues, schema, TambahPegawaiForm(), useJabatanByOrganisasi(), pegawaiKeys, GajiFormValues, schema, toDefaults() (+6 more)

### Community 35 - "employee.schema.ts"
Cohesion: 0.15
Nodes (12): BiodataFormInput, biodataFormSchema, KeahlianFormInput, keahlianFormSchema, KeluargaFormInput, keluargaFormSchema, PelatihanFormInput, pelatihanFormSchema (+4 more)

### Community 36 - "mutasi-form-sheet.tsx"
Cohesion: 0.16
Nodes (14): FormValues, JENIS_SK_BY_MUTASI, MutasiFormSheet(), Props, schema, SectionLabel(), FormValues, Props (+6 more)

### Community 37 - "ref_react"
Cohesion: 0.17
Nodes (13): CutiPersetujuanPage(), FormulaEditor(), FormulaEditorProps, JENIS_LABEL, OPERATORS, appendKode(), formatFormula(), INITIAL_KOMPONEN_FORM (+5 more)

### Community 38 - "command.tsx"
Cohesion: 0.27
Nodes (14): FKComboboxFilter(), FKComboboxFilterProps, FKCombobox(), FKComboboxProps, Command(), CommandDialog(), CommandEmpty(), CommandGroup() (+6 more)

### Community 39 - "profil.ts"
Cohesion: 0.07
Nodes (54): GajiProfilPostRequest, GajiProfilPutRequest, ListResultGajiProfilResponse, PageGajiProfilResponse, PageResultPageGajiProfilResponse, ProfilSearchParams, SingleResultGajiProfilResponse, KartuIdentitasDetail (+46 more)

### Community 40 - "sanksi.ts"
Cohesion: 0.18
Nodes (10): JenisSpSimple, ListResultSanksiJenisSpList, ListResultSanksiQuery, PageResultPageSanksiQuery, PageSanksiQuery, PatchSanksiJenisSpRequest, SanksiJenisSpList, SanksiPutRequest (+2 more)

### Community 41 - "persetujuan-page-client.tsx"
Cohesion: 0.16
Nodes (20): DetailApprovalDialog(), DetailApprovalDialogProps, DetailTab(), RiwayatTab(), StatusBadge(), CURRENT_YEAR, PersetujuanPageClientProps, RW_OPTIONS (+12 more)

### Community 42 - "sanksi/form.tsx"
Cohesion: 0.27
Nodes (9): SanksiForm(), SanksiFormProps, sanksiDefaults(), SanksiFormValues, sanksiSchema, SWITCH_LABELS, SwitchField, MasterSwitch() (+1 more)

### Community 43 - "pengajuan.ts"
Cohesion: 0.17
Nodes (14): CutiApprovalPostRequest, CutiJenisResponse, CutiPengajuanKlaimPostRequest, CutiPengajuanMiniResponse, CutiPengajuanPostRequest, CutiPengajuanPutRequest, CutiPengajuanResponse, KlaimCuti (+6 more)

### Community 44 - "tunjangan.ts"
Cohesion: 0.19
Nodes (11): JENIS_TUNJANGAN_OPTIONS, tunjanganConfig, GajiTunjanganPostRequest, GajiTunjanganPutRequest, GajiTunjanganResponse, JenisTunjangan, ListResultMapStringObject, PageGajiTunjanganResponse (+3 more)

### Community 45 - "cuti/page.test.tsx"
Cohesion: 0.16
Nodes (11): Page(), KUOTA_PREV_ROW, KUOTA_ROW, MOCK_KUOTA_PAGE_CONTENT, MOCK_KUOTA_PREV_IGNORED, MOCK_PAGE, MOCK_ROWS, mockDefaultFetch() (+3 more)

### Community 46 - "sheet.tsx"
Cohesion: 0.18
Nodes (7): CURRENT_YEAR, FormValues, normalizeFk(), Props, schema, SheetOverlay(), SheetPortal()

### Community 47 - "mutasi-client.tsx"
Cohesion: 0.09
Nodes (20): KONTRAK_COLUMNS, KontrakPage(), KontrakToolbar(), MUTASI_COLUMNS, PairCell(), rp(), SkCell(), val() (+12 more)

### Community 48 - "verifikasi-client.test.tsx"
Cohesion: 0.22
Nodes (9): asPage(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, MOCK_MASTER_INTERLEAVED, MOCK_PROSES, mockFetch() (+1 more)

### Community 49 - "sp-client.tsx"
Cohesion: 0.33
Nodes (7): Page(), FileCell(), isImage(), isPdf(), SP_COLUMNS, SpClient(), SpToolbar()

### Community 50 - "tambahan-client.test.tsx"
Cohesion: 0.25
Nodes (8): asPage(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, MOCK_PROSES, mockFetch(), mockSearchParams

### Community 51 - "ref_next"
Cohesion: 0.09
Nodes (23): biodataColumns, DataPegawaiClient(), pegawaiColumns, AlasanBerhentiPage(), GolonganPage(), GradePage(), HariLiburPage(), JabatanPage() (+15 more)

### Community 52 - "components/periode-filter.tsx"
Cohesion: 0.29
Nodes (3): useKpiList(), usePeriodeFilter(), UsePeriodeFilterOptions

### Community 53 - "kuota-form-sheet.test.tsx"
Cohesion: 0.20
Nodes (8): KuotaFormSheetProps, mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock, CutiKuotaResponse

### Community 54 - "approval-client.tsx"
Cohesion: 0.32
Nodes (7): ApprovalClient(), COLUMNS, FIELD_MAP, FieldDef, resolveValue(), STATUS_LABEL, useProfilApproval()

### Community 55 - "kontrak-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 56 - "master.schema.ts"
Cohesion: 0.33
Nodes (5): namaWajib, ProfesiInput, profesiSchema, SimpleNameInput, simpleNameSchema

### Community 57 - "_shared/index.ts"
Cohesion: 0.14
Nodes (13): KomponenDialogProps, ListResultStatusPegawaiResponse, StatusPegawaiResponse, GajiKomponenResponse, KomponenSearchParams, ListResultGajiKomponenMiniProjection, PageGajiKomponenResponse, PageResultPageGajiKomponenResponse (+5 more)

### Community 58 - "persetujuan-client.test.tsx"
Cohesion: 0.11
Nodes (15): asPage(), createWrapper(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, mockFetch(), mockSearchParams (+7 more)

### Community 59 - "edit-gaji-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_RUMAH_DINAS, mockFetch(), okJson(), renderSheet()

### Community 60 - "login-form.tsx"
Cohesion: 0.31
Nodes (7): Data, LoginForm(), LoginPage(), loginRequest(), useLogin(), LoginFormData, loginSchema

### Community 61 - "pengajuan-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTomorrowInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 62 - "tambahan.schema.ts"
Cohesion: 0.48
Nodes (3): TambahanDialog(), TambahanForm, tambahanSchema

### Community 63 - "terminasi-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 64 - "edit-profil-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_SOFT_FK, mockFetch(), okJson(), renderSheet()

### Community 66 - "crud-form.tsx"
Cohesion: 0.13
Nodes (36): CURRENT_YEAR, KuotaImportDialog(), KuotaImportDialogProps, YEAR_OPTIONS, CURRENT_YEAR, KuotaPageClient(), ADR-0040, YEAR_OPTIONS (+28 more)

### Community 67 - "sk-form-sheet.test.tsx"
Cohesion: 0.47
Nodes (5): fillRequiredFields(), mockFetch(), okJson(), pickTodayInOpenPopover(), renderSheet()

### Community 68 - "ref_testing_library_user_event"
Cohesion: 0.20
Nodes (8): mockFetch(), okJson(), renderClient(), mockFetch(), okJson(), renderClient(), fields, schema

### Community 69 - "useLaporanStatistik.ts"
Cohesion: 0.50
Nodes (4): useLaporanStatistik(), getLaporanStatistik(), StatistikDataMap, StatistikFetchParams

### Community 70 - "kontrak-form-sheet.tsx"
Cohesion: 0.11
Nodes (34): EntityFormModal(), BASE_COLUMNS, formatPeriodeIndo(), parseYearMonth(), ProsesGajiClientProps, STATUS_DOT, KOMPONEN_COLUMNS, KomponenClient() (+26 more)

### Community 71 - "pengajuan-page-client.tsx"
Cohesion: 0.11
Nodes (28): ADR-0043, MOCK_APPROVED_CLAIMED, MOCK_KLAIM, MOCK_PENGAJUAN, mockFetch(), okJson(), renderClient(), CURRENT_YEAR (+20 more)

### Community 73 - "utils.ts"
Cohesion: 0.07
Nodes (28): FormValues, numField, schema, toNum(), FormValues, normalizeFk(), Props, schema (+20 more)

### Community 74 - "kpi.ts"
Cohesion: 0.10
Nodes (25): KpiFormDialogProps, KPI_COLUMNS, KpiFormValues, kpiSchema, SelectedPegawaiInfo, useKpiForm(), UseKpiFormProps, useCreateKpi() (+17 more)

### Community 75 - "PageQuery"
Cohesion: 0.03
Nodes (114): SingleResultString, ApprovalSearchParams, PageCutiApprovalMiniResponse, CutiJenisPostRequest, CutiJenisPutRequest, JenisSearchParams, PageCutiJenisResponse, PageResultPageCutiJenisResponse (+106 more)

### Community 105 - "klaim-form-sheet.tsx"
Cohesion: 0.38
Nodes (8): generateListHari(), hitungHari(), klaimFormSchema(), KlaimFormValues, ASAL, KlaimFormSheet(), KlaimFormSheetProps, useKlaimCutiMutation()

### Community 107 - "ref_vitest"
Cohesion: 0.13
Nodes (4): renderDialog(), queryClient, renderComponent(), mockSearchParams

## Knowledge Gaps
- **12 isolated node(s):** `ADR-0040`, `ADR-0043`, `ADR-0040`, `ADR-0040`, `ADR-0008` (+7 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 678 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Button` to `jenis-sp.ts`, `roles.ts`, `button.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `button.tsx`, `sidebar.tsx`, `statistik-page-client.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `tambahan-client.tsx`, `users-client.tsx`, `dnp-page-client.tsx`, `enum-labels.ts`, `so-page-client.tsx`, `dropdown-menu.tsx`, `riwayat.ts`, `components/rincian-gaji-panel.tsx`, `useFkOptions`, `mutasi-form-sheet.tsx`, `ref_react`, `command.tsx`, `persetujuan-page-client.tsx`, `sanksi/form.tsx`, `sheet.tsx`, `mutasi-client.tsx`, `sp-client.tsx`, `ref_next`, `approval-client.tsx`, `login-form.tsx`, `tambahan.schema.ts`, `crud-form.tsx`, `kontrak-form-sheet.tsx`, `pengajuan-page-client.tsx`, `utils.ts`, `klaim-form-sheet.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `ADR-0040`, `ADR-0043`, `ADR-0040` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `OrgChart` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `jenis-sp.ts` to `roles.ts`, `button.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `Skeleton`, `button.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `kontrak-form-sheet.tsx`, `users-client.tsx`, `dnp-page-client.tsx`, `enum-labels.ts`, `dashboard-sections.tsx`, `throwIfNotOk`, `dropdown-menu.tsx`, `Button`, `components/rincian-gaji-panel.tsx`, `mutasi-form-sheet.tsx`, `command.tsx`, `persetujuan-page-client.tsx`, `sanksi/form.tsx`, `sheet.tsx`, `approval-client.tsx`, `crud-form.tsx`, `kontrak-form-sheet.tsx`, `pengajuan-page-client.tsx`, `utils.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `jenis-sp.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `PageQuery` connect `PageQuery` to `roles.ts`, `kepegawaian.ts`, `profil.ts`, `sanksi.ts`, `ref_tanstack_react_query`, `kpi.ts`, `pengajuan.ts`, `master-entity-types.ts`, `tunjangan.ts`, `_shared/index.ts`, `riwayat.ts`, `kuota.ts`, `pegawai.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `roles.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059673659673659674 - nodes in this community are weakly interconnected._