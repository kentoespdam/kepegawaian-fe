# Graph Report - kepegawaian-fe  (2026-12-18)

## Corpus Check
- 512 files · ~163,520 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: .ico 1, .css 1, (none) 1)

## Summary
- 2421 nodes · 9667 edges · 80 communities (75 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d3f297d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- OrgChart
- jenis-sp.ts
- roles-client.tsx
- Button
- keluarga-client.tsx
- appwriteSession.ts
- kepegawaian.ts
- field-renderers.tsx
- ref_tanstack_react_query
- ref_tanstack_react_query
- pendukung-layout-client.tsx
- potongan-tkk.ts
- employee.schema.ts
- sidebar.tsx
- statistik-page-client.tsx
- hasPermission
- section-left-panel.tsx
- SheetContent
- components/periode-filter.tsx
- tambahan-client.tsx
- client.ts
- dnp-page-client.tsx
- useDashboardSections.tsx
- keahlian.config.ts
- throwIfNotOk
- kenaikan-berkala/page-client.tsx
- dropdown-menu.tsx
- auth/index.ts
- riwayat.ts
- useUserList.ts
- ref_zod
- getPegawaiSession
- pegawai-organisasi-table.tsx
- providers.tsx
- useFkOptions
- jenis.ts
- mutasi-form-sheet.tsx
- ref_react
- command.tsx
- profil.ts
- enum-labels.ts
- tambahan-client.test.tsx
- mutasi-page-client.tsx
- persetujuan-page-client.tsx
- dashboard-sections.tsx
- cuti/page.test.tsx
- change-password-form.tsx
- section-crud-slot.tsx
- PageQuery
- master.schema.ts
- page-client.tsx
- ref_next
- permissions.test.ts
- kuota-form-sheet.test.tsx
- tambahan.schema.ts
- kontrak-form-sheet.test.tsx
- utils.ts
- _shared/index.ts
- ref_testing_library_user_event
- login-form.tsx
- pengajuan-form-sheet.test.tsx
- terminasi-form-sheet.test.tsx
- kontrak-page-client.tsx
- pdf-viewer.test.tsx
- data-pegawai-toolbar.tsx
- mutasi-client.tsx
- proses-gaji-client.tsx
- pengajuan-page-client.tsx
- kuota-form-sheet.tsx
- kpi.ts
- master-entity-types.ts
- edit-gaji-sheet.test.tsx
- edit-profil-sheet.test.tsx
- sk-form-sheet.test.tsx
- daftar-pensiun/page-client.tsx
- usePegawaiDashboard.ts
- apiErrorMessage

## God Nodes (most connected - your core abstractions)
1. `cn()` - 205 edges
2. `Button()` - 203 edges
3. `hasPermission()` - 116 edges
4. `verifySession` - 102 edges
5. `throwIfNotOk()` - 89 edges
6. `PageQuery` - 87 edges
7. `forbidden()` - 80 edges
8. `toApiParams()` - 72 edges
9. `getAccountSession` - 70 edges
10. `Permission` - 65 edges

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

## Communities (80 total, 5 thin omitted)

### Community 0 - "OrgChart"
Cohesion: 0.06
Nodes (4): ChartState, d3-org-chart, NodeObject, OrgChart

### Community 1 - "jenis-sp.ts"
Cohesion: 0.11
Nodes (27): AlertDialogMedia(), AvatarBadge(), AvatarGroup(), AvatarGroupCount(), AvatarImage(), Breadcrumb(), BreadcrumbEllipsis(), BreadcrumbItem() (+19 more)

### Community 2 - "roles-client.tsx"
Cohesion: 0.06
Nodes (41): StatusBadge(), ActionType, getActionBadgeInfo(), MODULE_REGISTRY, ModuleConfig, PERMISSION_DEFINITIONS, PermissionDefinition, resolveModuleConfig() (+33 more)

### Community 3 - "Button"
Cohesion: 0.12
Nodes (59): CURRENT_YEAR, KuotaImportDialog(), KuotaImportDialogProps, YEAR_OPTIONS, CURRENT_YEAR, KuotaPageClient(), ADR-0040, YEAR_OPTIONS (+51 more)

### Community 4 - "keluarga-client.tsx"
Cohesion: 0.08
Nodes (35): KARTU_COLUMNS, KartuIdentitasPage(), KartuToolbar(), KEAHLIAN_COLUMNS, KeahlianPage(), KeahlianToolbar(), TINGKAT_LABEL, KELUARGA_COLUMNS (+27 more)

### Community 5 - "appwriteSession.ts"
Cohesion: 0.15
Nodes (20): ADR-0001, ADR-0010, appwriteRequest(), fetchAccount(), mintCache, mintJWT(), readSession(), resolveToken() (+12 more)

### Community 6 - "kepegawaian.ts"
Cohesion: 0.07
Nodes (27): ExportReportOptions, DaftarPensiunCountResponse, KepegawaianSearchParams, ListResultSoResponse, LtaCountResponse, ReportJobResponse, SingleResultDaftarPensiunCountResponse, SingleResultListDaftarPensiunResponse (+19 more)

### Community 7 - "field-renderers.tsx"
Cohesion: 0.13
Nodes (35): Props, SheetEditProfil(), KartuIdentitasFormSheet(), FormValues, KeluargaFormSheet(), normalizeFk(), Props, schema (+27 more)

### Community 8 - "ref_tanstack_react_query"
Cohesion: 0.06
Nodes (13): renderDialog(), queryClient, renderComponent(), MOCK_PROSES, BatchContext, BatchProvider(), BatchState, useBatchContext() (+5 more)

### Community 9 - "ref_tanstack_react_query"
Cohesion: 0.07
Nodes (30): KomponenTableProps, PegawaiDetailKomponenPanel, RincianGajiPanelProps, penggajianKeys, useDeleteBatch(), useReprocessBatch(), batchKeys, useBatchMasterProses() (+22 more)

### Community 10 - "pendukung-layout-client.tsx"
Cohesion: 0.12
Nodes (21): ENABLED_CATEGORIES, Header(), HeaderError(), HeaderSkeleton(), ITEM_ICONS, PAGE_TITLES, PendukungLayout(), Rail() (+13 more)

### Community 11 - "potongan-tkk.ts"
Cohesion: 0.23
Nodes (11): potonganTkkConfig, STATUS_KEPEGAWAIAN_OPTIONS, PegawaiPatchGaji, GajiPotonganTkkPostRequest, GajiPotonganTkkPutRequest, GajiPotonganTkkResponse, PageGajiPotonganTkkResponse, PageResultPageGajiPotonganTkkResponse (+3 more)

### Community 12 - "employee.schema.ts"
Cohesion: 0.15
Nodes (12): BiodataFormInput, biodataFormSchema, KeahlianFormInput, keahlianFormSchema, KeluargaFormInput, keluargaFormSchema, PelatihanFormInput, pelatihanFormSchema (+4 more)

### Community 13 - "sidebar.tsx"
Cohesion: 0.08
Nodes (48): AppShell(), MODULE_ENTITY_MAP, MODULES, SidebarEntityLink(), SidebarModule, SidebarModuleLink(), SidebarModuleNav(), SidebarSubGroup (+40 more)

### Community 14 - "statistik-page-client.tsx"
Cohesion: 0.10
Nodes (38): BULAN_NAMES, FilterState, StandardStatistikSection(), StatistikPageClient(), MARGIN, StatistikBarChart(), StatistikBarChartProps, StatistikPendidikan2View() (+30 more)

### Community 15 - "hasPermission"
Cohesion: 0.11
Nodes (37): CutiKuotaPage(), CutiPersetujuanPage(), DataPegawaiPage(), PegawaiRootPage(), PendukungRootPage(), RiwayatRootPage(), TambahPegawaiPage(), TerminasiPage() (+29 more)

### Community 16 - "section-left-panel.tsx"
Cohesion: 0.15
Nodes (22): DashboardClient(), DashboardPage(), Field(), SectionLeftPanel(), SectionRightPanel(), Accordion(), AccordionContent(), AccordionItem() (+14 more)

### Community 17 - "SheetContent"
Cohesion: 0.12
Nodes (38): KuotaFormSheet(), biodataColumns, DataPegawaiClient(), pegawaiColumns, Props, SheetEditGaji(), CURRENT_YEAR, FormValues (+30 more)

### Community 18 - "components/periode-filter.tsx"
Cohesion: 0.32
Nodes (8): getYearOptions(), MONTH_OPTIONS, PeriodeFilter(), PeriodeFilterProps, PeriodeSelect(), PeriodeSelectProps, usePeriodeFilter(), UsePeriodeFilterOptions

### Community 19 - "tambahan-client.tsx"
Cohesion: 0.14
Nodes (38): PersetujuanClient(), PersetujuanClientProps, TambahanClient(), TambahanClientProps, STATUS_BADGE, STATUS_LABEL, VerifikasiClient(), VerifikasiClientProps (+30 more)

### Community 20 - "client.ts"
Cohesion: 0.11
Nodes (19): SanksiForm(), SanksiFormProps, sanksiDefaults(), SanksiFormValues, sanksiSchema, SWITCH_LABELS, SwitchField, MasterSwitch() (+11 more)

### Community 21 - "dnp-page-client.tsx"
Cohesion: 0.14
Nodes (25): DnpGroup, DnpItemWithIndex, DnpPageClient(), formatDnpDate(), formatOrgGroupName(), getOrgSortOrder(), groupDnpByOrganisasi(), COLUMN_NUMBERS (+17 more)

### Community 22 - "useDashboardSections.tsx"
Cohesion: 0.21
Nodes (15): DashboardQuery, useDashboardSections(), UseDashboardSectionsReturn, useSelfKeahlianMutation(), useSelfKeluargaMutation(), useSelfPelatihanMutation(), useSelfPendidikanMutation(), useSelfPengalamanKerjaMutation() (+7 more)

### Community 23 - "keahlian.config.ts"
Cohesion: 0.11
Nodes (30): EntityFormModalProps, FormField, keahlianCrudConfig, keahlianFormFields, keahlianFormSchema, keahlianMutationUrl, TINGKAT_KEMAMPUAN_OPTIONS, keluargaCrudConfig (+22 more)

### Community 24 - "throwIfNotOk"
Cohesion: 0.07
Nodes (45): CURRENT_YEAR, CUTI_COLUMNS, CutiPage(), KuotaStrip(), STATUS_ICONS, TahunToolbar(), ADR-0040, YEAR_OPTIONS (+37 more)

### Community 25 - "kenaikan-berkala/page-client.tsx"
Cohesion: 0.12
Nodes (22): COLUMN_NUMBERS, formatBirthInfo(), formatOptionalDate(), formatPeriodSubtitle(), isJenisSk(), isPeriodFilter(), JENIS_SK_OPTIONS, KenaikanBerkalaPageClient() (+14 more)

### Community 26 - "dropdown-menu.tsx"
Cohesion: 0.11
Nodes (27): downloadFile(), exportHighDefChart(), ExportOptions, OrgChartProps, OrgChartView(), escapeHtml(), OrgChartNode, renderNodeContent() (+19 more)

### Community 27 - "auth/index.ts"
Cohesion: 0.24
Nodes (7): EntityMeta, Home(), MASTER_CATEGORIES, AccountSession, ADR-0050, MeResponse, SingleResultMeResponse

### Community 28 - "riwayat.ts"
Cohesion: 0.02
Nodes (125): Props, Props, SignerPickerProps, Props, CutiApprovalMiniResponse, CutiApprovalPostRequest, CutiPengajuanKlaimPostRequest, CutiPengajuanMiniResponse (+117 more)

### Community 29 - "useUserList.ts"
Cohesion: 0.40
Nodes (3): useUserList(), PageResultPageUserResponse, UserPatchStatusRequest

### Community 30 - "ref_zod"
Cohesion: 0.10
Nodes (36): ADR-0008, alasanBerhentiConfig, EntityConfig, FKSource, makeConfig(), namaWajib, nameCol, nameField (+28 more)

### Community 31 - "getPegawaiSession"
Cohesion: 0.24
Nodes (7): TambahanPage(), VerifikasiPage(), ApprovalProfilPage(), getPegawaiSession, mapHttpReason(), FAKE_USER, { mockCookies, mockVerifySession, mockReadSession, mockResolveToken }

### Community 32 - "pegawai-organisasi-table.tsx"
Cohesion: 0.27
Nodes (7): OrganisasiTableGroup(), OrganisasiTableGroupProps, PegawaiOrganisasiTableProps, MOCK_PEGAWAI, KomponenTable(), fmtRupiah(), GajiBatchMasterResponse

### Community 33 - "providers.tsx"
Cohesion: 0.27
Nodes (5): inter, metadata, RootLayout(), handleSessionExpired(), Providers()

### Community 34 - "useFkOptions"
Cohesion: 0.19
Nodes (15): FormValues, schema, useJabatanByOrganisasi(), pegawaiKeys, FILTER_PARAMS, TABS, GajiFormValues, schema (+7 more)

### Community 35 - "jenis.ts"
Cohesion: 0.22
Nodes (9): CutiJenisPostRequest, CutiJenisPutRequest, CutiJenisResponse, JenisSearchParams, ListResultCutiJenisMiniResponse, PageCutiJenisResponse, PageResultPageCutiJenisResponse, SingleResultCutiJenisResponse (+1 more)

### Community 36 - "mutasi-form-sheet.tsx"
Cohesion: 0.16
Nodes (16): FormValues, JENIS_SK_BY_MUTASI, MutasiFormSheet(), Props, schema, SectionLabel(), riwayatKeys, normalizeFk() (+8 more)

### Community 37 - "ref_react"
Cohesion: 0.15
Nodes (17): FormulaEditor(), FormulaEditorProps, JENIS_LABEL, OPERATORS, appendKode(), formatFormula(), INITIAL_KOMPONEN_FORM, KodeItem (+9 more)

### Community 38 - "command.tsx"
Cohesion: 0.12
Nodes (28): ProfesiForm(), ProfesiFormProps, profesiDefaults(), ProfesiFormValues, profesiSchema, FKComboboxFilter(), FKComboboxFilterProps, FKCombobox() (+20 more)

### Community 39 - "profil.ts"
Cohesion: 0.06
Nodes (94): extractErrorMessage(), RFC-7807, useAdminBiodataMutation(), BiodataPatchRequest, GajiProfilPostRequest, GajiProfilPutRequest, ListResultGajiProfilResponse, PageGajiProfilResponse (+86 more)

### Community 40 - "enum-labels.ts"
Cohesion: 0.15
Nodes (22): ActionButtons(), Field(), Props, RingkasanPanel(), SectionLabel(), SectionSkeleton(), HUBUNGAN_KELUARGA_INT, hubunganKeluargaInt() (+14 more)

### Community 41 - "tambahan-client.test.tsx"
Cohesion: 0.25
Nodes (8): asPage(), CURRENT_MONTH, CURRENT_YEAR, MOCK_BATCH, MOCK_MASTER, MOCK_PROSES, mockFetch(), mockSearchParams

### Community 42 - "mutasi-page-client.tsx"
Cohesion: 0.39
Nodes (7): formatDate(), getJenisLabel(), MUTASI_TYPES, MutasiPageClient(), ReportTable(), useLaporanMutasi(), MutasiResponse

### Community 43 - "persetujuan-page-client.tsx"
Cohesion: 0.15
Nodes (25): StatusBadge(), DetailApprovalDialog(), DetailApprovalDialogProps, DetailTab(), RiwayatTab(), StatusBadge(), CURRENT_YEAR, PersetujuanPageClient() (+17 more)

### Community 44 - "dashboard-sections.tsx"
Cohesion: 0.29
Nodes (11): SECTIONS, boolStr(), formatPeriode(), hubunganKeluarga(), jenisMutasi(), jenisSk(), rp(), SectionFetchResult (+3 more)

### Community 45 - "cuti/page.test.tsx"
Cohesion: 0.16
Nodes (11): Page(), KUOTA_PREV_ROW, KUOTA_ROW, MOCK_KUOTA_PAGE_CONTENT, MOCK_KUOTA_PREV_IGNORED, MOCK_PAGE, MOCK_ROWS, mockDefaultFetch() (+3 more)

### Community 46 - "change-password-form.tsx"
Cohesion: 0.39
Nodes (6): ChangePasswordForm(), Data, PasswordField(), schema, ProfilPage(), useChangePassword()

### Community 47 - "section-crud-slot.tsx"
Cohesion: 0.38
Nodes (5): CrudLike, Editing, SectionCrudSlotProps, SlotQuery, SectionConf

### Community 48 - "PageQuery"
Cohesion: 0.02
Nodes (139): ProfilSearchParams, SingleResultString, ApprovalSearchParams, PageCutiApprovalMiniResponse, PageResultPageCutiApprovalMiniResponse, CutiKuotaImportRequest, CutiKuotaPostRequest, CutiKuotaPutRequest (+131 more)

### Community 49 - "master.schema.ts"
Cohesion: 0.33
Nodes (5): namaWajib, ProfesiInput, profesiSchema, SimpleNameInput, simpleNameSchema

### Community 50 - "page-client.tsx"
Cohesion: 0.19
Nodes (13): FILTERS, formatDate(), isLtaFilter(), LepasTanggunganAnakPageClient(), LtaRows(), reportMonth(), mockQuery(), buttonVariants (+5 more)

### Community 51 - "ref_next"
Cohesion: 0.16
Nodes (19): AppLayout(), AlasanBerhentiPage(), GolonganPage(), GradePage(), HariLiburPage(), JabatanPage(), JenisKeahlianPage(), JenisKitasPage() (+11 more)

### Community 52 - "permissions.test.ts"
Cohesion: 0.50
Nodes (3): BE_PERMISSION_CATALOG, ADR-0050, ADR-0063

### Community 53 - "kuota-form-sheet.test.tsx"
Cohesion: 0.20
Nodes (8): KuotaFormSheetProps, mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock, CutiKuotaResponse

### Community 55 - "kontrak-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 56 - "utils.ts"
Cohesion: 0.09
Nodes (21): FormValues, normalizeFk(), Props, schema, FormValues, normalizeFk(), Props, schema (+13 more)

### Community 57 - "_shared/index.ts"
Cohesion: 0.14
Nodes (13): KomponenDialogProps, ListResultStatusPegawaiResponse, StatusPegawaiResponse, GajiKomponenResponse, KomponenSearchParams, ListResultGajiKomponenMiniProjection, PageGajiKomponenResponse, PageResultPageGajiKomponenResponse (+5 more)

### Community 58 - "ref_testing_library_user_event"
Cohesion: 0.05
Nodes (36): mockFetch(), okJson(), renderClient(), MOCK_PAGE, MOCK_ROWS, mockDefaultFetch(), okJson(), createWrapper() (+28 more)

### Community 60 - "login-form.tsx"
Cohesion: 0.31
Nodes (7): Data, LoginForm(), LoginPage(), loginRequest(), useLogin(), LoginFormData, loginSchema

### Community 61 - "pengajuan-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTomorrowInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 63 - "terminasi-form-sheet.test.tsx"
Cohesion: 0.24
Nodes (6): mockFetch(), okJson(), pickDateByLabel(), pickTodayInOpenPopover(), renderSheet(), ResizeObserverMock

### Community 64 - "kontrak-page-client.tsx"
Cohesion: 0.27
Nodes (11): ContractRows(), FILTERS, formatKontrakDate(), KontrakPageClient(), remainingTerm(), SKELETON_ROWS, mockQuery(), refetch (+3 more)

### Community 65 - "pdf-viewer.test.tsx"
Cohesion: 0.12
Nodes (9): PdfViewer, SlipGajiPreviewDialog(), SlipGajiPreviewDialogProps, PdfViewer(), PdfViewerProps, MOCK_PDF_BUFFER, mockCreateObjectURL, mockResizeObserver (+1 more)

### Community 66 - "data-pegawai-toolbar.tsx"
Cohesion: 0.23
Nodes (12): Chip(), DataPegawaiToolbar(), DataPegawaiToolbarProps, FilterDef, labelMap(), POPOVER_FILTERS, Popover(), PopoverContent() (+4 more)

### Community 68 - "mutasi-client.tsx"
Cohesion: 0.11
Nodes (22): MutasiLampiranCard(), MUTASI_COLUMNS, MutasiPage(), PairCell(), rp(), SkCell(), val(), SkLampiranCard() (+14 more)

### Community 70 - "proses-gaji-client.tsx"
Cohesion: 0.10
Nodes (49): KONTRAK_COLUMNS, KontrakPage(), KontrakToolbar(), TerminasiClient(), EntityFormModal(), KpiClient(), BASE_COLUMNS, formatPeriodeIndo() (+41 more)

### Community 71 - "pengajuan-page-client.tsx"
Cohesion: 0.12
Nodes (21): ADR-0043, CutiPengajuanPage(), MOCK_APPROVED_CLAIMED, MOCK_KLAIM, MOCK_PENGAJUAN, mockFetch(), okJson(), renderClient() (+13 more)

### Community 73 - "kuota-form-sheet.tsx"
Cohesion: 0.20
Nodes (8): FormValues, numField, schema, toNum(), cutiKeys, TerminasiFormValues, terminasiSchema, ListResultPegawaiListResponse

### Community 74 - "kpi.ts"
Cohesion: 0.19
Nodes (12): KpiFormDialogProps, KPI_COLUMNS, KpiFormValues, kpiSchema, SelectedPegawaiInfo, useKpiForm(), UseKpiFormProps, useCreateKpi() (+4 more)

### Community 75 - "master-entity-types.ts"
Cohesion: 0.06
Nodes (56): MasterEntityName, MasterEntityTypes, AlasanBerhentiListResponse, AlasanBerhentiPostRequest, AlasanBerhentiQuery, GolonganPostRequest, GolonganQuery, GradeListResponse (+48 more)

### Community 80 - "edit-gaji-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_RUMAH_DINAS, mockFetch(), okJson(), renderSheet()

### Community 81 - "edit-profil-sheet.test.tsx"
Cohesion: 0.33
Nodes (5): MOCK_DETAIL, MOCK_DETAIL_NO_SOFT_FK, mockFetch(), okJson(), renderSheet()

### Community 82 - "sk-form-sheet.test.tsx"
Cohesion: 0.47
Nodes (5): fillRequiredFields(), mockFetch(), okJson(), pickTodayInOpenPopover(), renderSheet()

### Community 83 - "daftar-pensiun/page-client.tsx"
Cohesion: 0.15
Nodes (17): cleanText(), COLUMN_NUMBERS, DaftarPensiunPageClient(), DaftarPensiunRows(), FILTERS, formatPendidikanLine(), formatTempatTanggalLahir(), isDaftarPensiunFilter() (+9 more)

### Community 105 - "apiErrorMessage"
Cohesion: 0.19
Nodes (18): generateListHari(), hitungHari(), klaimFormSchema(), KlaimFormValues, ASAL, KlaimFormSheet(), KlaimFormSheetProps, besok() (+10 more)

## Knowledge Gaps
- **23 isolated node(s):** `ADR-0040`, `ADR-0043`, `ADR-0040`, `ADR-0040`, `ADR-0008` (+18 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 701 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Button` to `jenis-sp.ts`, `roles-client.tsx`, `keluarga-client.tsx`, `field-renderers.tsx`, `ref_tanstack_react_query`, `sidebar.tsx`, `statistik-page-client.tsx`, `section-left-panel.tsx`, `SheetContent`, `tambahan-client.tsx`, `client.ts`, `dnp-page-client.tsx`, `kenaikan-berkala/page-client.tsx`, `dropdown-menu.tsx`, `pegawai-organisasi-table.tsx`, `useFkOptions`, `mutasi-form-sheet.tsx`, `ref_react`, `command.tsx`, `enum-labels.ts`, `mutasi-page-client.tsx`, `persetujuan-page-client.tsx`, `change-password-form.tsx`, `section-crud-slot.tsx`, `page-client.tsx`, `ref_next`, `utils.ts`, `login-form.tsx`, `kontrak-page-client.tsx`, `pdf-viewer.test.tsx`, `data-pegawai-toolbar.tsx`, `mutasi-client.tsx`, `proses-gaji-client.tsx`, `pengajuan-page-client.tsx`, `kuota-form-sheet.tsx`, `daftar-pensiun/page-client.tsx`, `apiErrorMessage`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **What connects `ADR-0040`, `ADR-0043`, `ADR-0040` to the rest of the system?**
  _23 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `OrgChart` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `jenis-sp.ts` to `roles-client.tsx`, `Button`, `keluarga-client.tsx`, `field-renderers.tsx`, `ref_tanstack_react_query`, `pendukung-layout-client.tsx`, `sidebar.tsx`, `section-left-panel.tsx`, `SheetContent`, `components/periode-filter.tsx`, `tambahan-client.tsx`, `client.ts`, `dnp-page-client.tsx`, `throwIfNotOk`, `dropdown-menu.tsx`, `pegawai-organisasi-table.tsx`, `mutasi-form-sheet.tsx`, `command.tsx`, `enum-labels.ts`, `persetujuan-page-client.tsx`, `dashboard-sections.tsx`, `page-client.tsx`, `utils.ts`, `pdf-viewer.test.tsx`, `data-pegawai-toolbar.tsx`, `proses-gaji-client.tsx`, `pengajuan-page-client.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `jenis-sp.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11182795698924732 - nodes in this community are weakly interconnected._
- **Why does `PageQuery` connect `PageQuery` to `roles-client.tsx`, `jenis.ts`, `kepegawaian.ts`, `profil.ts`, `ref_tanstack_react_query`, `master-entity-types.ts`, `potongan-tkk.ts`, `_shared/index.ts`, `riwayat.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `roles-client.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06440677966101695 - nodes in this community are weakly interconnected._