/**
 * 准入王朝 · 医疗福利版 (MAD2-v1) — 纯逻辑核心引擎 (engine.js)
 * 无 DOM / 无外部 npm 依赖，浏览器 ES Module 与 Node.js 共用。
 * 所有名称、机构、价格、患者数与市场份额均为虚构或游戏化估算，仅用于研究与模拟。
 */

export const MAX_QUARTERS = 12;

export const EVIDENCE_TAGS = Object.freeze({
  OBSERVED: 'Observed',
  DERIVED: 'Derived',
  SIMULATED: 'Simulated',
  ASSUMPTION: 'Assumption',
  UNKNOWN: 'Unknown',
});

export const ALLOWED_LOBS = Object.freeze([
  'Commercial',
  'Medicare Advantage',
  'Managed Medicaid',
  'Traditional Medicare FFS',
]);

export const ALLOWED_ARCHETYPES = Object.freeze([
  'PERSP-01',
  'PERSP-02',
  'PERSP-03',
  'PERSP-04',
  'PERSP-05',
  'PERSP-06',
]);

export const CANONICAL_STATUSES = Object.freeze([
  'preferred_no_st',
  'pa_only',
  'step_bev',
  'step_aflibercept_any',
  'step_aflibercept_all',
  'launch_review',
  'exception_only',
  'coding_review_only',
  'not_dme_indicated',
  'Unknown',
]);

export const STATUS_LABELS = Object.freeze({
  preferred_no_st: '优选无 ST',
  pa_only: '仅需 PA',
  step_bev: '须先用分装贝伐',
  step_aflibercept_any: '须先用优选 aflibercept（任一）',
  step_aflibercept_all: '须先用优选 aflibercept（全部）',
  launch_review: '上市审查期',
  exception_only: '仅限例外',
  coding_review_only: '仅编码审单（零 PA/ST）',
  not_dme_indicated: '不可用（无 DME 适应症）',
  Unknown: 'Unknown（信息不足无法判定）',
});

export const DRUG_CATEGORY_ALIASES = Object.freeze({
  novel_long_acting: 'novel_long_acting',
  compounded_bevacizumab: 'compounded_bevacizumab',
  repackaged_bevacizumab: 'compounded_bevacizumab',
  aflibercept_2mg: 'aflibercept_2mg',
  aflibercept_2mg_reference: 'aflibercept_2mg',
  aflibercept_high_dose: 'aflibercept_high_dose',
  dual_target_antibody: 'dual_target_antibody',
  bispecific_antibody: 'dual_target_antibody',
  aflibercept_biosimilar_a: 'aflibercept_biosimilar_a',
  aflibercept_biosimilar_contracted: 'aflibercept_biosimilar_a',
  aflibercept_biosimilar_b: 'aflibercept_biosimilar_b',
  aflibercept_biosimilar_c: 'aflibercept_biosimilar_c',
  aflibercept_biosimilar_late: 'aflibercept_biosimilar_b',
  ranibizumab: 'ranibizumab',
  ranibizumab_class: 'ranibizumab',
  ranibizumab_biosimilar: 'ranibizumab_biosimilar',
});

/**
 * 游戏内部药品目录（供游戏模拟与将完整药品目录传入 decide() 验证使用）
 */
export const DRUGS = Object.freeze({
  OCULONG_16: {
    id: 'OCULONG_16',
    name: 'OcuLong-16（长视宁 · 虚构新分子）',
    category: 'novel_long_acting',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 2150,
    doses_per_year: 5.2,
  },
  COMPOUNDED_BEV: {
    id: 'COMPOUNDED_BEV',
    name: '分装贝伐珠单抗',
    category: 'compounded_bevacizumab',
    has_dme_indication: false,
    off_label_dme_prerequisite_eligible: true,
    launch_quarter: 1,
    wac: 55,
    doses_per_year: 9.5,
  },
  AFLIBERCEPT_2MG: {
    id: 'AFLIBERCEPT_2MG',
    name: 'aflibercept 2 mg 参照药',
    category: 'aflibercept_2mg',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 1850,
    doses_per_year: 8.5,
  },
  AFLIBERCEPT_HD: {
    id: 'AFLIBERCEPT_HD',
    name: 'aflibercept 高剂量版',
    category: 'aflibercept_high_dose',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 2625,
    doses_per_year: 5.0,
  },
  DUAL_TARGET_AB: {
    id: 'DUAL_TARGET_AB',
    name: '双靶点抗体',
    category: 'dual_target_antibody',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 2190,
    doses_per_year: 5.2,
  },
  AFLIBERCEPT_BIOSIM_A: {
    id: 'AFLIBERCEPT_BIOSIM_A',
    name: 'aflibercept 生物类似药 A',
    category: 'aflibercept_biosimilar_a',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 1490,
    doses_per_year: 8.5,
    ira_eligible: true,
  },
  AFLIBERCEPT_BIOSIM_B: {
    id: 'AFLIBERCEPT_BIOSIM_B',
    name: 'aflibercept 生物类似药 B',
    category: 'aflibercept_biosimilar_b',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 4,
    wac: 1180,
    doses_per_year: 8.5,
    ira_eligible: true,
  },
  AFLIBERCEPT_BIOSIM_C: {
    id: 'AFLIBERCEPT_BIOSIM_C',
    name: 'aflibercept 生物类似药 C',
    category: 'aflibercept_biosimilar_c',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 7,
    wac: 980,
    doses_per_year: 8.5,
    ira_eligible: true,
  },
  RANIBIZUMAB: {
    id: 'RANIBIZUMAB',
    name: 'ranibizumab 参照药',
    category: 'ranibizumab',
    has_dme_indication: true,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 1130,
    doses_per_year: 9.2,
  },
  RANIBIZUMAB_BIOSIM_NODME: {
    id: 'RANIBIZUMAB_BIOSIM_NODME',
    name: 'ranibizumab 生物类似药（无 DME 适应症）',
    category: 'ranibizumab_biosimilar',
    has_dme_indication: false,
    off_label_dme_prerequisite_eligible: false,
    launch_quarter: 1,
    wac: 890,
    doses_per_year: 9.2,
  },
});

export const CONSTANTS = Object.freeze({
  INITIAL_WAC: 2150,
  INITIAL_CASH_RESERVE: 35000000, // $35M 上市初始运营预算储备（游戏化估算）
  MIN_WAC: 1400,
  MAX_WAC: 2700,
  MAX_WAC_CHANGE_PCT: 0.12,
  MEDICARE_STATUTORY_ADDON: 0.06,
  MEDICARE_SEQUESTER_RATE: 0.02, // 2% 作用于 80% 联邦支付份额 => 1.06 * (1 - 0.02*0.8) = 1.04304
  MEDICARE_SEQUESTER_EFFECTIVE: 0.02 * 0.8,
  IRA_BIOSIMILAR_ADDON: 0.08,
  IRA_DURATION_QUARTERS: 20, // 5 年
  MEDICAID_STATUTORY_REBATE: 0.231,
  WHOLESALER_FEE_RATE: 0.015,
  ASP_LAG_QUARTERS: 2,
  ACTIVE_TREATED_PATIENTS_PER_QUARTER: 108000, // 游戏化估算：当季在治 DME 患者眼数盘子
  PLAYER_DOSES_PER_QUARTER: 1.30, // Q12W-Q16W 长效：约 5.2 针/年
  COMPETITOR_AVG_DOSES_PER_QUARTER: 2.02, // 竞品均值：约 8.08 针/年
  JCODE_PERMANENT_QUARTER: 3, // Q1-Q2 临时杂项码 J3590，Q3 获批永久 J-code
  MA_LOOKBACK_DAYS: 365, // 42 CFR §422.136 法定至少 365 天回溯
  BCVA_WAIVER_RATIO: 20 / 50, // BCVA <= 20/50 豁免门槛
  SCORE_WEIGHTS: {
    netRevenue: 0.35,
    marketShare: 0.25,
    clinicProfit: 0.20,
    noStAccess: 0.20,
  },
  SCORE_TARGETS: {
    cumulativeNetRevenue: 700000000, // $700M 12-quarter benchmark (游戏化估算)
    patientShare: 0.32, // 32% Q12 患者份额基准
    clinicProfitPerDose: 160, // $160/针
  },
});

export const PAYER_PROFILES = Object.freeze([
  {
    id: 'PAYER-01',
    name: '星辰全国商保 (虚构)',
    archetype: 'PERSP-01',
    line_of_business: 'Commercial',
    lives_millions: 32,
    dme_patients: 210000,
    commercial_markup: 1.08,
    base_review_quarters: 2,
    description: '成本最小化型：强制先用分装贝伐珠单抗；仅靠返利无法跳过循证要求达到优选无ST（无可达返利门槛时止步于 PA）。',
  },
  {
    id: 'PAYER-02',
    name: '蓝盾社区医疗补助 (虚构)',
    archetype: 'PERSP-02',
    line_of_business: 'Managed Medicaid',
    lives_millions: 18,
    dme_patients: 145000,
    commercial_markup: 0.99,
    base_review_quarters: 2,
    description: '参照药+选定生物类似药签约型：倾向已签约 aflibercept 阵营，未签约新分子须先试优选 aflibercept（任一）。',
  },
  {
    id: 'PAYER-03',
    name: '寰宇企业商业健保 (虚构)',
    archetype: 'PERSP-03',
    line_of_business: 'Commercial',
    lives_millions: 28,
    dme_patients: 185000,
    commercial_markup: 1.075,
    base_review_quarters: 2,
    description: '广覆盖+年剂量上限+上市审查期管控型：审查期后若签约返利或具长效/合理定价可享优选无 ST，限 <=12 针/年/眼。',
  },
  {
    id: 'PAYER-04',
    name: '远景专科商业健康 (虚构)',
    archetype: 'PERSP-04',
    line_of_business: 'Commercial',
    lives_millions: 16,
    dme_patients: 110000,
    commercial_markup: 1.09,
    base_review_quarters: 1,
    description: '长效与解剖学指标驱动型：认可 Q12W–Q16W，签约或有长效证据即可优选无 ST。',
  },
  {
    id: 'PAYER-05',
    name: '金盾银发优享计划 (虚构)',
    archetype: 'PERSP-05',
    line_of_business: 'Medicare Advantage',
    lives_millions: 22,
    dme_patients: 240000,
    commercial_markup: 1.04304,
    base_review_quarters: 1,
    description: 'MA 合规护栏型：严格遵守 42 CFR §422.136，Step Therapy 仅限新启用患者且保留 365 天付费理赔回溯。',
  },
  {
    id: 'PAYER-06',
    name: '联邦传统医保区域管理方 (虚构)',
    archetype: 'PERSP-06',
    line_of_business: 'Traditional Medicare FFS',
    lives_millions: 34,
    dme_patients: 310000,
    commercial_markup: 1.04304,
    base_review_quarters: 0,
    description: '传统 Medicare FFS (MAC)：法定零 PA、零 Step Therapy，仅核验 DME 适应症与 HCPCS/侧别/浪费编码。',
  },
]);

export const GPO_CATALOG = Object.freeze([
  {
    id: 'GPO-1',
    name: '全美视网膜采购联盟 (虚构 GPO-1)',
    base_clinic_share: 0.42,
    rule_type: 'share',
    description: '按诊所内实际份额达标兑现折扣（Q1-Q2 低份额期无法白拿高档折扣）。',
    tiers: [
      { tier: 0, label: '未签约（标准进货）', discount: 0.015, min_share: 0, share_bonus: 0 },
      { tier: 1, label: '基础准入档 (需诊所份额 >= 8%)', discount: 0.06, min_share: 0.08, share_bonus: 0.035 },
      { tier: 2, label: '优选推进档 (需诊所份额 >= 16%)', discount: 0.11, min_share: 0.16, share_bonus: 0.075 },
      { tier: 3, label: '核心排他深折扣档 (需诊所份额 >= 25%)', discount: 0.17, min_share: 0.25, share_bonus: 0.12 },
    ],
  },
  {
    id: 'GPO-2',
    name: '聚星眼科供应链协会 (虚构 GPO-2)',
    base_clinic_share: 0.33,
    rule_type: 'volume',
    description: '按季度实际采购针数达标兑现折扣。',
    tiers: [
      { tier: 0, label: '未签约（标准进货）', discount: 0.015, min_units: 0, share_bonus: 0 },
      { tier: 1, label: '入门量级档 (需季度 >= 2,200 针)', discount: 0.05, min_units: 2200, share_bonus: 0.025 },
      { tier: 2, label: '区域放量档 (需季度 >= 5,000 针)', discount: 0.10, min_units: 5000, share_bonus: 0.06 },
      { tier: 3, label: '全国深折扣档 (需季度 >= 8,500 针)', discount: 0.15, min_units: 8500, share_bonus: 0.10 },
    ],
  },
]);

export const MSO_CATALOG = Object.freeze([
  {
    id: 'MSO-1',
    name: '顶峰视网膜医疗集团 (虚构 PE 背景 MSO-1)',
    base_clinic_share: 0.14,
    pe_backed: true,
    description: '私募控股扩张型集团，需集团内实际份额达标才兑现相应返利与协议首选。',
    tiers: [
      { tier: 0, label: '未签约', rebate: 0.0, min_share: 0, protocol_preferred: false, share_lift: 0 },
      { tier: 1, label: '协议准入档 (需 MSO 内份额 >= 12%)', rebate: 0.06, min_share: 0.12, protocol_preferred: false, share_lift: 0.055 },
      { tier: 2, label: '集团协议首选档 (需 MSO 内份额 >= 20%)', rebate: 0.11, min_share: 0.20, protocol_preferred: true, share_lift: 0.13 },
    ],
  },
  {
    id: 'MSO-2',
    name: '太平洋眼科管理网络 (虚构 MSO-2)',
    base_clinic_share: 0.11,
    pe_backed: false,
    description: '偏重循证的区域眼科联盟，按季度内部实际份额达标兑现返利。',
    tiers: [
      { tier: 0, label: '未签约', rebate: 0.0, min_share: 0, protocol_preferred: false, share_lift: 0 },
      { tier: 1, label: '临床协作档 (需 MSO 内份额 >= 12%)', rebate: 0.05, min_share: 0.12, protocol_preferred: false, share_lift: 0.05 },
      { tier: 2, label: '集团协议首选档 (需 MSO 内份额 >= 20%)', rebate: 0.09, min_share: 0.20, protocol_preferred: true, share_lift: 0.115 },
    ],
  },
  {
    id: 'MSO-3',
    name: '阳光地带眼科联盟 (虚构 PE 背景 MSO-3)',
    base_clinic_share: 0.10,
    pe_backed: true,
    description: '高流转诊所网络，关注单针利差，按季度内部实际份额达标兑现返利。',
    tiers: [
      { tier: 0, label: '未签约', rebate: 0.0, min_share: 0, protocol_preferred: false, share_lift: 0 },
      { tier: 1, label: '区域优选档 (需 MSO 内份额 >= 12%)', rebate: 0.06, min_share: 0.12, protocol_preferred: false, share_lift: 0.05 },
      { tier: 2, label: '集团协议首选档 (需 MSO 内份额 >= 20%)', rebate: 0.10, min_share: 0.20, protocol_preferred: true, share_lift: 0.12 },
    ],
  },
]);

export const PAYER_REBATE_TIERS = Object.freeze([
  { tier: 0, label: '不签医疗福利返利', rebate: 0.0 },
  { tier: 1, label: '温和返利 (6%)', rebate: 0.06 },
  { tier: 2, label: '强力优选返利 (13%)', rebate: 0.13 },
]);

export const HUB_LEVELS = Object.freeze([
  { level: 0, label: '基础热线（无专职支持）', quarterly_cost: 0, pa_retention_bonus: 0, denial_reduction: 0, dso_reduction: 0 },
  { level: 1, label: '标准报销支持中心', quarterly_cost: 1200000, pa_retention_bonus: 0.10, denial_reduction: 0.03, dso_reduction: 7 },
  { level: 2, label: '全流程电子 PA 与理赔护航中心', quarterly_cost: 2400000, pa_retention_bonus: 0.20, denial_reduction: 0.06, dso_reduction: 14 },
  { level: 3, label: '现场驻点账务与申诉专家组', quarterly_cost: 3800000, pa_retention_bonus: 0.28, denial_reduction: 0.08, dso_reduction: 20 },
]);

export const REP_LEVELS = Object.freeze([
  { level: 1, label: '精干医学联络团队 (15人)', quarterly_cost: 1500000, pull_through_bonus: 0.0 },
  { level: 2, label: '重点区域学术推广队 (35人)', quarterly_cost: 3200000, pull_through_bonus: 0.04 },
  { level: 3, label: '全国视网膜商业化团队 (60人)', quarterly_cost: 5200000, pull_through_bonus: 0.08 },
  { level: 4, label: '全渠道饱和覆盖团队 (90人)', quarterly_cost: 7600000, pull_through_bonus: 0.11 },
]);

export const EVIDENCE_CATALOG = Object.freeze([
  {
    id: 'EV_DURABILITY',
    name: 'Q12W–Q16W 长效维持扩展分析',
    cost: 4000000,
    duration_quarters: 1,
    description: '立项扣减现金 $4.0M，1 季后生效：强化长效给药间隔真实持久性，加快 PERSP-03/04 认可。',
  },
  {
    id: 'EV_SUBGROUP',
    name: 'BCVA <= 20/50 亚组优效临床研究',
    cost: 5500000,
    duration_quarters: 1,
    description: '立项扣减现金 $5.5M，1 季后生效：支持向 PERSP-01 申请严重基线视力损伤豁免。',
  },
  {
    id: 'EV_HEAD_TO_HEAD',
    name: '对比 aflibercept 参照药头对头试验',
    cost: 9000000,
    duration_quarters: 2,
    description: '立项扣减现金 $9.0M，2 季后生效：完成后显著提升摆脱“先用分装贝伐/优选 aflibercept”能力。',
  },
  {
    id: 'EV_RWD',
    name: '真实世界安全性与双侧依从性队列',
    cost: 3500000,
    duration_quarters: 1,
    description: '立项扣减现金 $3.5M，1 季后生效：降低临床疑虑并缩短上市审查期。',
  },
]);

export const EVENTS_CATALOG = Object.freeze([
  {
    id: 'EVT_JCODE_MILESTONE',
    title: '永久 J-code 获批与编码切换',
    min_quarter: 3,
    max_quarter: 3,
    priority: 100,
    description: 'CMS 季度 HCPCS 周期正式核发本品永久 J-code（替代上市初期杂项编码 J3590），部分商保系统切换需磨合。',
    choices: [
      { id: 'A', label: '投入 $1.5M 开展全国账务编码切换培训（压低拒付率，提升诊所满意度）', cost: 1500000, effects: { denial_mod: -0.02, satisfaction_delta: 6 } },
      { id: 'B', label: '常规发布编码通告（零额外预算，自然消化切换期）', cost: 0, effects: { denial_mod: 0.0, satisfaction_delta: 2 } },
    ],
  },
  {
    id: 'EVT_BEVACIZUMAB_SHORTAGE',
    title: '503B 无菌分装厂停产导致分装贝伐断供',
    min_quarter: 2,
    max_quarter: 5,
    description: '多家 503B 机构因 USP <797> 检查暂停供货，部分地区分装贝伐珠单抗出现 2 个季度短缺。',
    choices: [
      { id: 'A', label: '启动紧急供应短缺豁免外呼，协助诊所提交 PA 豁免（花费 $2.0M）', cost: 2000000, effects: { bevacizumab_shortage_quarters: 2, satisfaction_delta: 5 } },
      { id: 'B', label: '不额外花钱也无临时补折，仅依靠系统短缺豁免自然承接', cost: 0, effects: { bevacizumab_shortage_quarters: 2, satisfaction_delta: 1 } },
      { id: 'C', label: '提供限时 GPO 补充采购折让 (+3% 1季)，抢占断供替代份额（2季后压低 ASP）', cost: 0, effects: { bevacizumab_shortage_quarters: 2, temp_gpo_discount: 0.03 } },
    ],
  },
  {
    id: 'EVT_MSO_MERGER',
    title: 'PE 背景 MSO 并购扩张',
    min_quarter: 4,
    max_quarter: 7,
    description: 'MSO-1（顶峰视网膜医疗集团）获私募增资并购两家区域眼科集团，市场覆盖权重由 14% 扩张至 20%！',
    choices: [
      { id: 'A', label: '投入 $1.2M 配合新并入诊所完成协议对接', cost: 1200000, effects: { mso_merger_target: 'MSO-1', mso_merger_boost: 0.06, satisfaction_delta: 4 } },
      { id: 'B', label: '保持既有合同架构不动，自然吸收并购后的诊所权重扩张', cost: 0, effects: { mso_merger_target: 'MSO-1', mso_merger_boost: 0.06, satisfaction_delta: 0 } },
      { id: 'C', label: '投入 $0.8M 巩固独立 GPO-2 诊所阵地', cost: 800000, effects: { mso_merger_target: 'MSO-1', mso_merger_boost: 0.06, gpo2_bonus: 0.015, satisfaction_delta: 2 } },
    ],
  },
  {
    id: 'EVT_PAYER_STEP_SHIFT',
    title: '商业 Payer 将 Step 1 从分装贝伐改组为指定 aflibercept',
    min_quarter: 5,
    max_quarter: 8,
    description: '随着生物类似药降价，星辰商保 (PAYER-01) 收紧条款，未豁免品种须先试用优选 aflibercept 阵营。',
    choices: [
      { id: 'A', label: '投入 $2.5M 强化医学证据与 PA 申诉支持包', cost: 2500000, effects: { payer_step_shift: true, pa_override_boost: 0.08, satisfaction_delta: 3 } },
      { id: 'B', label: '维持现行合同与报价结构，不主动变更签约或追加费用', cost: 0, effects: { payer_step_shift: true, satisfaction_delta: 0 } },
    ],
  },
  {
    id: 'EVT_COMPETITOR_SAFETY',
    title: '竞品长效药曝出罕见眼内炎症安全信号',
    min_quarter: 6,
    max_quarter: 9,
    description: '市场传出双靶点抗体真实世界玻璃体炎病例报告，视网膜专家重新评估安全与长效平衡。',
    choices: [
      { id: 'A', label: '投入 $1.8M 发布本品上市后安全监测教育，放大临床信任', cost: 1800000, effects: { competitor_safety_hit: 0.032, satisfaction_delta: 5 } },
      { id: 'B', label: '常规医学沟通（零额外预算）', cost: 0, effects: { competitor_safety_hit: 0.02, satisfaction_delta: 1 } },
    ],
  },
  {
    id: 'EVT_GUIDELINE_UPDATE',
    title: '眼科学会更新 DME 临床实践指南',
    min_quarter: 7,
    max_quarter: 10,
    description: '新版指南明确建议对 BCVA <= 20/50 患者优先考虑长效抗 VEGF 疗法以减少注射负担。',
    choices: [
      { id: 'A', label: '资助 $1.5M 指南宣贯与 PA 模板更新工具包（提高临床例外豁免率）', cost: 1500000, effects: { pa_override_boost: 0.09 } },
      { id: 'B', label: '仅靠现有团队宣贯（零额外预算）', cost: 0, effects: { pa_override_boost: 0.02 } },
    ],
  },
  {
    id: 'EVT_ASP_EROSION_BACKLASH',
    title: 'ASP 下滑叠加生物类似药降价引发诊所利润抱怨',
    min_quarter: 8,
    max_quarter: 11,
    description: '两季 ASP 滞后叠加 aflibercept 生物类似药价格战，诊所反映高价药进销差价承压。',
    choices: [
      { id: 'A', label: '向 GPO 提供 1 季临时进货补贴 (+4% 折扣，短期救诊所但 2 季后拉低 ASP)', cost: 0, effects: { temp_gpo_discount: 0.04, satisfaction_delta: 6 } },
      { id: 'B', label: '保持价格纪律不发补贴，靠现有机制消化诊所反馈', cost: 0, effects: { satisfaction_delta: -4 } },
      { id: 'C', label: '投入 $1.8M 优化账务现金流与拒付申诉支持', cost: 1800000, effects: { denial_mod: -0.015, satisfaction_delta: 3 } },
    ],
  },
  {
    id: 'EVT_MAC_AUDIT_SCRUTINY',
    title: 'MAC 发起眼内注射侧别与 JW/JZ 浪费修饰符合规抽查',
    min_quarter: 9,
    max_quarter: 11,
    description: '传统 Medicare FFS 区域管理方加强 CPT 67028 与 RT/LT/50、JW/JZ 编码核验。',
    choices: [
      { id: 'A', label: '投入 $1.0M 发布单支预充装与 JW/JZ 合规核对清单', cost: 1000000, effects: { denial_mod: -0.01, satisfaction_delta: 4 } },
      { id: 'B', label: '常规发布编码提示文档（零额外预算）', cost: 0, effects: { satisfaction_delta: -1 } },
    ],
  },
]);

export function nextRandom(state) {
  let t = (state.rngState += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

function round4(n) {
  return Math.round(n * 10000) / 10000;
}

function normalizeTriBool(val) {
  if (val === true || val === false) return val;
  if (val === null || val === undefined || val === '') return null;
  const s = String(val).trim().toLowerCase();
  if (s === 'true' || s === '1' || s === 'yes') return true;
  if (s === 'false' || s === '0' || s === 'no') return false;
  if (s === 'unknown') return 'Unknown';
  return 'Invalid';
}

function parseBcvaSnellen(raw) {
  if (raw === null || raw === undefined || String(raw).trim() === '') return null;
  const s = String(raw).trim();
  if (s.toLowerCase() === 'unknown') return 'Unknown';
  const m = s.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (!m) return 'Unknown';
  const num = Number(m[1]);
  const den = Number(m[2]);
  if (!Number.isFinite(num) || !Number.isFinite(den) || num <= 0 || den <= 0) return 'Unknown';
  return { raw: s, num, den, ratio: num / den };
}

function parseDaysAgo(raw) {
  if (raw === null || raw === undefined || String(raw).trim() === '') return null;
  const s = String(raw).trim();
  if (s.toLowerCase() === 'unknown') return 'Unknown';
  const n = Number(s);
  if (!Number.isFinite(n) || n < 0) return 'Unknown';
  return n;
}

function normalizeShortage(raw) {
  if (raw === null || raw === undefined || String(raw).trim() === '') return null;
  if (raw === true) return 'compounded_bevacizumab';
  if (raw === false) return 'none';
  const s = String(raw).trim().toLowerCase();
  if (s === 'unknown') return 'Unknown';
  if (s === 'none' || s === 'false' || s === '0') return 'none';
  return DRUG_CATEGORY_ALIASES[s] || s;
}

function unknownDecision(reason) {
  return {
    status: 'Unknown',
    pa: 'Unknown',
    st: 'Unknown',
    prerequisites: [],
    logic: reason,
    exceptions: [],
    confidence: 'Unknown',
    evidence_tag: EVIDENCE_TAGS.UNKNOWN,
  };
}

/**
 * 单独导出的 Payer 决策函数 (MAD2-v1 标准版)
 * @param {object} payer - { archetype, line_of_business }
 * @param {object} drug - { category|drug_category, has_dme_indication, off_label_dme_prerequisite_eligible?, wac? }
 * @param {number} quarter - >= 1
 * @param {object} context - { contracted, same_drug_days_ago, history_complete, bcva_snellen, prerequisite_shortage, ... }
 * @returns {{ status: string, pa: boolean|string, st: boolean|string, prerequisites: string[], logic: string, exceptions: string[], confidence: number|string, evidence_tag: string }}
 */
export function decide(payer, drug, quarter, context = {}) {
  const ctx = context || {};
  const archetype = payer && payer.archetype;
  const lob = payer && payer.line_of_business;
  const rawCat = drug && (drug.category || drug.drug_category);
  const drugCat = DRUG_CATEGORY_ALIASES[String(rawCat || '').trim()] || null;
  const hasDme = normalizeTriBool(drug && drug.has_dme_indication);
  const contractedRaw = ctx.contracted === undefined ? false : normalizeTriBool(ctx.contracted);
  const q = Number(quarter);

  // 基础参数缺失、未知或非法 -> 输出 Unknown
  if (
    !payer ||
    !drug ||
    !ALLOWED_ARCHETYPES.includes(archetype) ||
    !ALLOWED_LOBS.includes(lob) ||
    !drugCat ||
    hasDme === null ||
    hasDme === 'Unknown' ||
    hasDme === 'Invalid' ||
    contractedRaw === 'Invalid' ||
    !Number.isInteger(q) ||
    q < 1
  ) {
    return unknownDecision('输入原型、业务线、药品类别、DME 适应症或季度缺失/超出范围，保留 Unknown。');
  }

  // PERSP-06 与 Traditional Medicare FFS 严格双向绑定
  if (archetype === 'PERSP-06' && lob !== 'Traditional Medicare FFS') {
    return unknownDecision('PERSP-06 仅适用于 Traditional Medicare FFS (MAC)，与传入业务线矛盾，保留 Unknown。');
  }
  if (lob === 'Traditional Medicare FFS' && archetype !== 'PERSP-06') {
    return unknownDecision('Traditional Medicare FFS 仅对应 MAC 原型 PERSP-06，与其他原型矛盾，保留 Unknown。');
  }

  // 问题一 & 问题二分离：
  // 1) 无获批 DME 适应症，除非为内部药品目录/显式允许的超说明书分装贝伐前置对比药，否则一律 not_dme_indicated
  const allowOffLabelBev =
    drugCat === 'compounded_bevacizumab' &&
    (drug.off_label_dme_prerequisite_eligible === true || ctx.allow_off_label_compounded_bev === true);

  if (hasDme === false && !allowOffLabelBev) {
    return {
      status: 'not_dme_indicated',
      pa: false,
      st: false,
      prerequisites: [],
      logic: '硬规则拦截：候选药无 FDA 获批 DME 适应症（禁止将湿性 AMD 或肿瘤适应症条款外推至 DME）。',
      exceptions: [],
      confidence: 0.98,
      evidence_tag: EVIDENCE_TAGS.DERIVED,
    };
  }

  // 分装贝伐作为“超说明书前置治疗”传入内部药品目录时的独立判定路径
  if (hasDme === false && allowOffLabelBev) {
    if (lob === 'Traditional Medicare FFS') {
      return {
        status: 'coding_review_only',
        pa: false,
        st: false,
        prerequisites: [],
        logic: '传统 Medicare FFS (MAC)：无 FDA DME 标签，但分装贝伐属药典/文献支持的眼科超说明书前置对照（与肿瘤适应症条款区隔），零 PA/零 ST，仅做编码与理赔审核。',
        exceptions: [],
        confidence: 0.92,
        evidence_tag: EVIDENCE_TAGS.DERIVED,
      };
    }
    return {
      status: 'preferred_no_st',
      pa: false,
      st: false,
      prerequisites: [],
      logic: `${archetype} (${lob})：虽无 FDA DME 适应症，但依据眼科临床指南与 P&T 超说明书前置政策，分装贝伐珠单抗可作为 Step-1 前置治疗（不等同于获批 DME 适应症）。`,
      exceptions: [],
      confidence: 0.9,
      evidence_tag: EVIDENCE_TAGS.DERIVED,
    };
  }

  // 硬规则 1：Traditional Medicare FFS (MAC) 零 PA / 零 ST，仅编码审单
  if (lob === 'Traditional Medicare FFS') {
    return {
      status: 'coding_review_only',
      pa: false,
      st: false,
      prerequisites: [],
      logic: '传统 Medicare FFS (MAC) 规则：零 PA、零 Step Therapy；仅核验 DME 适应症及 CPT 67028、RT/LT/50、JW/JZ 编码合规性，按 ASP+6%（含 2% 联邦扣减）支付。',
      exceptions: [],
      confidence: 0.96,
      evidence_tag: EVIDENCE_TAGS.DERIVED,
    };
  }

  // 若未明确是否签约且合同结果会影响该场景结论，稍后判定是否需要 Unknown
  const contractedUnknown = contractedRaw === 'Unknown';
  const contracted = contractedRaw === true;

  const evDur = Boolean(ctx.evidence_durability);
  const evSub = Boolean(ctx.evidence_subgroup);
  const evH2H = Boolean(ctx.evidence_head_to_head);
  const evRwd = Boolean(ctx.evidence_rwd);
  const bevShortageFlag = Boolean(ctx.bevacizumab_shortage);
  const stepShift = Boolean(ctx.payer_step_shift);
  const wac = Number.isFinite(drug.wac) ? drug.wac : CONSTANTS.INITIAL_WAC;
  const isMa = lob === 'Medicare Advantage';
  const maExceptions = isMa
    ? [
        'MA 365天连续性回溯豁免（42 CFR §422.136，需合法付费理赔记录，不含免费样本）',
        '对优选药物不耐受或临床禁忌',
        'MAC LCD 覆盖底线优先条款',
      ]
    : [];

  // 内部构建“计划层基础裁决”（不依赖患者可选 4 列）
  function resolvePlanLevel(assumedContracted) {
    if (drugCat === 'compounded_bevacizumab') {
      return {
        status: 'preferred_no_st',
        pa: false,
        st: false,
        prerequisites: [],
        logic: `${archetype} (${lob})：低成本分装贝伐作为 DME 认可一线前置选择，无 PA、无 ST。`,
        exceptions: [],
        confidence: 0.92,
        evidence_tag: EVIDENCE_TAGS.DERIVED,
      };
    }

    if (
      drugCat === 'aflibercept_2mg' ||
      drugCat === 'aflibercept_high_dose' ||
      drugCat === 'aflibercept_biosimilar_a'
    ) {
      if (archetype === 'PERSP-01') {
        return {
          status: 'step_bev',
          pa: true,
          st: true,
          prerequisites: ['compounded_bevacizumab'],
          logic: `${archetype} (${lob})：成本最小化路径，默认须先试用分装贝伐；BCVA <= 20/50 或供应短缺可豁免，上限 <=12 针/年/眼。`,
          exceptions: ['BCVA <= 20/50', '显著视网膜增厚', '分装无菌供应短缺', ...maExceptions],
          confidence: 0.88,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'preferred_no_st',
        pa: archetype === 'PERSP-03' || archetype === 'PERSP-04',
        st: false,
        prerequisites: [],
        logic: `${archetype} (${lob})：属于优选 aflibercept 阵营，无需前置 Step；年度续用需视力/OCT 疗效记录，上限 <=12 针/年/眼。`,
        exceptions: [],
        confidence: 0.88,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (drugCat === 'aflibercept_biosimilar_b' || drugCat === 'aflibercept_biosimilar_c') {
      if (q <= 2 && (archetype === 'PERSP-01' || archetype === 'PERSP-02' || archetype === 'PERSP-03')) {
        return {
          status: 'launch_review',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `${archetype} (${lob})：新上市后期生物类似药处于 Review at Launch 上市审查期。`,
          exceptions: ['既往已用患者延续例外'],
          confidence: 0.85,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (assumedContracted) {
        return {
          status: 'pa_only',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `${archetype} (${lob})：签约降价后给予单药 PA 通道；续用需病历记录临床改善。`,
          exceptions: [],
          confidence: 0.78,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (archetype === 'PERSP-03') {
        return {
          status: 'step_aflibercept_all',
          pa: true,
          st: true,
          prerequisites: ['aflibercept_2mg', 'aflibercept_high_dose', 'aflibercept_biosimilar_a', 'compounded_bevacizumab'],
          logic: 'PERSP-03 (Commercial)：未签约后期生物类似药须试败全部优选药物，且受 <=12 针/年/眼限制。',
          exceptions: ['对全部优选药物存在禁忌症'],
          confidence: 0.86,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'exception_only',
        pa: true,
        st: true,
        prerequisites: ['aflibercept_2mg', 'aflibercept_biosimilar_a'],
        logic: `${archetype} (${lob})：未签约后期生物类似药列入 Targeted Non-Preferred / 仅限例外。`,
        exceptions: ['对优选 aflibercept 治疗失败或禁忌', ...maExceptions],
        confidence: 0.86,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (drugCat === 'dual_target_antibody' || drugCat === 'ranibizumab' || drugCat === 'ranibizumab_biosimilar') {
      if (archetype === 'PERSP-03') {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: 'PERSP-03 (Commercial)：已纳入广覆盖优选清单，需 PA 核验诊断及 <=12 针/年/眼上限。',
          exceptions: [],
          confidence: 0.86,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (archetype === 'PERSP-01') {
        return {
          status: 'step_bev',
          pa: true,
          st: true,
          prerequisites: ['compounded_bevacizumab'],
          logic: `${archetype} (${lob})：须先用分装贝伐，BCVA <= 20/50 或供应短缺可豁免，<=12 针/年/眼。`,
          exceptions: ['BCVA <= 20/50', '显著视网膜增厚', '分装无菌供应短缺', ...maExceptions],
          confidence: 0.86,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (assumedContracted) {
        return {
          status: 'pa_only',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `${archetype} (${lob})：凭医疗福利返利免除 Step Therapy，保留 PA 审核。`,
          exceptions: [],
          confidence: 0.78,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'step_aflibercept_any',
        pa: true,
        st: true,
        prerequisites: ['aflibercept_2mg', 'aflibercept_high_dose', 'aflibercept_biosimilar_a'],
        logic: `${archetype} (${lob})：非签约竞品须先用优选 aflibercept 任一品种；<=12 针/年/眼。`,
        exceptions: ['既往优选药物失败或禁忌', ...maExceptions],
        confidence: 0.85,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    // 玩家虚构新分子: novel_long_acting
    let reviewQuarters = (archetype === 'PERSP-01' || archetype === 'PERSP-02' || archetype === 'PERSP-03') ? 2 : 1;
    if (assumedContracted || evRwd || (archetype === 'PERSP-04' && evDur)) {
      reviewQuarters = Math.max(0, reviewQuarters - 1);
    }
    if (q <= reviewQuarters) {
      return {
        status: 'launch_review',
        pa: true,
        st: false,
        prerequisites: [],
        logic: `${archetype} (${lob})：新分子处于上市审查期 (Review at Launch，持续至 Q${reviewQuarters})，等待 P&T 准入决议，仅接受个案医学例外。`,
        exceptions: ['医学例外审批（既往临床试验延续或严重禁忌）', ...maExceptions],
        confidence: 0.80,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (archetype === 'PERSP-01') {
      const ex = ['BCVA <= 20/50', '显著视网膜增厚 (OCT)', '分装贝伐无菌安全/供应短缺', ...maExceptions];
      // 注意：PERSP-01 仅靠返利不能直接跨过证据门槛变成 preferred_no_st！无证据时最多升至 pa_only
      if (assumedContracted && evH2H && evSub) {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `PERSP-01 (${lob})：凭返利+头对头与 BCVA 亚组双证据取得优选无 ST（仍需 PA 核验 <=12 针/年/眼上限）。`,
          exceptions: ex,
          confidence: 0.78,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (assumedContracted || (evH2H && evSub && wac <= 2150)) {
        return {
          status: 'pa_only',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `PERSP-01 (${lob})：签约返利或双临床证据豁免了前置 Step，降为仅需 PA（注：未达双核心证据前，单纯返利无法跨过成本最小化门槛升级为优选无 ST）。`,
          exceptions: ex,
          confidence: 0.78,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (stepShift) {
        return {
          status: 'step_aflibercept_any',
          pa: true,
          st: true,
          prerequisites: ['aflibercept_2mg', 'aflibercept_biosimilar_a'],
          logic: `PERSP-01 (${lob})：条款切换后要求先用优选 aflibercept（任一），满足 BCVA <= 20/50 可豁免；<=12 针/年/眼。`,
          exceptions: ex,
          confidence: 0.80,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'step_bev',
        pa: true,
        st: true,
        prerequisites: ['compounded_bevacizumab'],
        logic: `PERSP-01 (${lob})：默认强制先试分装贝伐 >=3 针；BCVA <= 20/50、显著视网膜增厚或供应短缺可豁免；<=12 针/年/眼。`,
        exceptions: ex,
        confidence: 0.88,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (archetype === 'PERSP-02') {
      const ex = ['既往优选 aflibercept 失败或禁忌', ...maExceptions];
      if (assumedContracted) {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `PERSP-02 (${lob})：已签署医疗福利返利协议，纳入优选队列（无 ST，需 PA 核验诊断及年度续用，<=12 针/年/眼）。`,
          exceptions: ex,
          confidence: 0.80,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (evH2H && wac <= 2050) {
        return {
          status: 'pa_only',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `PERSP-02 (${lob})：头对头证据结合具竞争力定价获得仅需 PA 待遇，免除 aflibercept Step；<=12 针/年/眼。`,
          exceptions: ex,
          confidence: 0.76,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'step_aflibercept_any',
        pa: true,
        st: true,
        prerequisites: ['aflibercept_2mg', 'aflibercept_high_dose', 'aflibercept_biosimilar_a'],
        logic: `PERSP-02 (${lob})：未签约品种须先试用优选 aflibercept 任一产品；<=12 针/年/眼。`,
        exceptions: ex,
        confidence: 0.88,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (archetype === 'PERSP-03') {
      if (assumedContracted || evDur || wac <= 2200) {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: 'PERSP-03 (Commercial)：审查期后纳入广覆盖优选清单，免 Step Therapy，保留 PA 核验 <=12 针/年/眼及年度临床应答续用。',
          exceptions: ['双侧同步注射与复发缩短间隔需附 OCT 记录'],
          confidence: 0.86,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'step_aflibercept_all',
        pa: true,
        st: true,
        prerequisites: ['compounded_bevacizumab', 'aflibercept_2mg', 'aflibercept_high_dose', 'dual_target_antibody', 'aflibercept_biosimilar_a'],
        logic: 'PERSP-03 (Commercial)：高定价且无长效证据或合约支撑，归入非优选队列，须先试败全部优选品种。',
        exceptions: ['对全部优选品种存在明确禁忌症'],
        confidence: 0.82,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (archetype === 'PERSP-04') {
      const ex = ['BCVA <= 20/50 优先救援', 'OCT 积液复发允许 >=21 天弹性再注', ...maExceptions];
      if (assumedContracted || evDur || evSub) {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: `PERSP-04 (${lob})：长效 Q12W–Q16W 与亚组定位契合临床委员会偏好，授予优选无 ST（仅 PA 留存基线 BCVA 与 OCT CST）。`,
          exceptions: ex,
          confidence: 0.86,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'pa_only',
        pa: true,
        st: false,
        prerequisites: [],
        logic: `PERSP-04 (${lob})：认可长效机制，免除前置 Step，仅需 PA 审核基线 BCVA 与 OCT 病历及续用应答。`,
        exceptions: ex,
        confidence: 0.85,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    if (archetype === 'PERSP-05') {
      if (assumedContracted && evH2H) {
        return {
          status: 'preferred_no_st',
          pa: true,
          st: false,
          prerequisites: [],
          logic: 'PERSP-05 (Medicare Advantage)：签约返利+头对头证据达成优选无 ST，保留 PA 及 MAC LCD 诊断核验。',
          exceptions: maExceptions,
          confidence: 0.80,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      if (assumedContracted || (evH2H && wac <= 2050)) {
        return {
          status: 'pa_only',
          pa: true,
          st: false,
          prerequisites: [],
          logic: 'PERSP-05 (Medicare Advantage)：豁免 Step Therapy，仅需 PA；保障 365 天付费理赔回溯与 LCD 一致性。',
          exceptions: maExceptions,
          confidence: 0.80,
          evidence_tag: EVIDENCE_TAGS.SIMULATED,
        };
      }
      return {
        status: 'step_aflibercept_any',
        pa: true,
        st: true,
        prerequisites: ['aflibercept_2mg', 'aflibercept_biosimilar_a'],
        logic: 'PERSP-05 (Medicare Advantage)：MA 新启治疗患者须先试用优选 aflibercept（任一）；严格执行 365 天合法付费理赔回溯（不含免费样本）与 LCD 优先规则。',
        exceptions: maExceptions,
        confidence: 0.88,
        evidence_tag: EVIDENCE_TAGS.SIMULATED,
      };
    }

    return unknownDecision('未匹配的原型决策路径。');
  }

  // 若 contracted=Unknown，比对 true/false 两种结果，若结果不同则保留 Unknown
  if (contractedUnknown) {
    const rFalse = resolvePlanLevel(false);
    const rTrue = resolvePlanLevel(true);
    if (rFalse.status !== rTrue.status || rFalse.pa !== rTrue.pa || rFalse.st !== rTrue.st) {
      return unknownDecision('contracted 为 Unknown 且是否签约会直接改变准入限制结论，按规则保留 Unknown。');
    }
  }

  const base = resolvePlanLevel(contracted);

  // 检查可选病例/供应字段（仅当传入时影响个体化裁决与 Unknown 传播）
  const daysAgo = parseDaysAgo(ctx.same_drug_days_ago);
  const histComplete = normalizeTriBool(ctx.history_complete);
  const bcva = parseBcvaSnellen(ctx.bcva_snellen);
  const shortage = normalizeShortage(ctx.prerequisite_shortage);
  const hasExplicitUnknown = (v) => v === 'Unknown';

  // 若计划层已有 ST，评估患者个体豁免与 MA 回溯
  let out = { ...base, prerequisites: [...base.prerequisites], exceptions: [...base.exceptions] };

  // 1) 游戏内全局分装贝伐短缺标记（如突发事件激活）
  if (bevShortageFlag && out.status === 'step_bev') {
    out.status = 'pa_only';
    out.st = false;
    out.prerequisites = [];
    out.logic += ' [系统事件：当前处于 503B 分装贝伐断供期，前置 Step 豁免为仅需 PA。]';
  }

  // 2) MA 365 天回溯逻辑 (42 CFR §422.136)
  if (isMa && out.st === true) {
    if (hasExplicitUnknown(daysAgo)) {
      return unknownDecision('MA 病例中 same_drug_days_ago 为 Unknown，无法判断属新启患者抑或 365 天内既往续用患者，保留 Unknown。');
    }
    if (daysAgo !== null) {
      if (daysAgo <= CONSTANTS.MA_LOOKBACK_DAYS) {
        if (histComplete === 'Unknown' || histComplete === null) {
          return unknownDecision(`MA 病例同药既往使用 ${daysAgo} 天（<=365 天窗口），但 history_complete 缺失或为 Unknown，无法核验合法付费理赔（不含免费样本），保留 Unknown。`);
        }
        if (histComplete === true) {
          out.status = 'pa_only';
          out.st = false;
          out.prerequisites = [];
          out.confidence = 0.92;
          out.evidence_tag = EVIDENCE_TAGS.DERIVED;
          out.logic += ` [MA 365天回溯豁免触发：同药距今 ${daysAgo} 天 <= 365 天且付费理赔记录完整，依据 42 CFR §422.136 免除 Step Therapy，仅留连续性 PA 核验。]`;
          return out;
        }
        if (histComplete === false) {
          out.logic += ` [MA 回溯边界未触发：虽距今 ${daysAgo} 天 <= 365 天，但 history_complete=false（视同免费样本或未获批给药无付费理赔），按新启治疗仍需执行 ST。]`;
        }
      } else {
        out.logic += ` [MA 新启患者判定：同药距今 ${daysAgo} 天 > 365 天回溯窗口，适用 Step Therapy。]`;
      }
    }
  }

  // 3) 供应短缺字段 (prerequisite_shortage)
  if (out.st === true && shortage !== null) {
    if (shortage === 'Unknown') {
      if (out.status === 'step_bev' || out.status === 'step_aflibercept_all') {
        return unknownDecision('prerequisite_shortage 为 Unknown 且前置药断供会豁免当前 Step Therapy，保留 Unknown。');
      }
    } else if (shortage !== 'none') {
      if (out.status === 'step_bev' && shortage === 'compounded_bevacizumab') {
        out.status = 'pa_only';
        out.st = false;
        out.prerequisites = [];
        out.confidence = 0.90;
        out.logic += ' [供应短缺豁免：compounded_bevacizumab 断供，免除分装贝伐前置，转为仅需 PA。]';
        return out;
      }
      if (
        out.status === 'step_aflibercept_all' &&
        (out.prerequisites.includes(shortage) || shortage === 'aflibercept_2mg' || shortage === 'aflibercept_biosimilar_a')
      ) {
        out.status = 'pa_only';
        out.st = false;
        out.prerequisites = [];
        out.confidence = 0.85;
        out.logic += ` [供应短缺豁免：全部试败要求中前置药 (${shortage}) 断供，豁免为仅需 PA。]`;
        return out;
      }
      if (out.status === 'step_aflibercept_any' && shortage === 'aflibercept_all') {
        out.status = 'pa_only';
        out.st = false;
        out.prerequisites = [];
        out.confidence = 0.85;
        out.logic += ' [供应短缺豁免：所有优选 aflibercept 均断供，豁免为仅需 PA。]';
        return out;
      }
    }
  }

  // 4) BCVA 临床豁免字段 (bcva_snellen <= 20/50 豁免 step_bev)
  if (out.status === 'step_bev' && bcva !== null) {
    if (bcva === 'Unknown') {
      return unknownDecision('bcva_snellen 为 Unknown，而 BCVA <= 20/50 将豁免分装贝伐 Step Therapy，无法确定是否免 ST，保留 Unknown。');
    }
    if (bcva.ratio <= CONSTANTS.BCVA_WAIVER_RATIO + 1e-9) {
      out.status = 'pa_only';
      out.st = false;
      out.prerequisites = [];
      out.confidence = 0.90;
      out.logic += ` [临床亚组豁免：BCVA=${bcva.raw} (<=20/50)，符合豁免分装贝伐条件，转为仅需 PA。]`;
      return out;
    }
    out.logic += ` [未达 BCVA 豁免：BCVA=${bcva.raw} (>20/50)，继续要求先用分装贝伐。]`;
  }

  return out;
}

/**
 * 计算当季生效 ASP (2 季度滞后：Q(t) 取自 Q(t-2) 上报净销售价；Q1-Q2 使用上市初始 WAC 代理)
 */
export function getEffectiveAsp(state, quarter = state.quarter) {
  const q = Number(quarter);
  if (q <= CONSTANTS.ASP_LAG_QUARTERS) {
    return { asp: state.launchInitialAsp, sourceQuarter: null, isWacProxy: true };
  }
  const sourceQ = q - CONSTANTS.ASP_LAG_QUARTERS;
  const hist = state.netPriceHistory[sourceQ - 1];
  if (Number.isFinite(hist)) {
    return { asp: hist, sourceQuarter: sourceQ, isWacProxy: false };
  }
  return { asp: state.launchInitialAsp, sourceQuarter: null, isWacProxy: true };
}

/**
 * 竞品当季 ASP（生物类似药浪潮压低价格）
 */
export function getCompetitorAsps(quarter) {
  const q = Number(quarter);
  let refAsp = 1487;
  if (q >= 4 && q < 7) {
    refAsp = 1487 * (1 - 0.045 * (q - 3));
  } else if (q >= 7) {
    refAsp = 1487 * (1 - 0.135 - 0.055 * (q - 6));
  }
  refAsp = Math.max(820, round2(refAsp));

  const bioA = Math.min(refAsp - 20, round2(1380 * Math.pow(0.96, Math.max(0, q - 1))));
  const bioB = q >= 4 ? Math.min(refAsp - 60, round2(1120 * Math.pow(0.955, q - 4))) : null;
  const bioC = q >= 7 ? Math.min(refAsp - 90, round2(930 * Math.pow(0.95, q - 7))) : null;

  return {
    COMPOUNDED_BEV: 55,
    AFLIBERCEPT_2MG: refAsp,
    AFLIBERCEPT_HD: round2(2389 * Math.pow(0.985, Math.max(0, q - 3))),
    DUAL_TARGET_AB: round2(1943 * Math.pow(0.988, Math.max(0, q - 3))),
    AFLIBERCEPT_BIOSIM_A: bioA,
    AFLIBERCEPT_BIOSIM_B: bioB,
    AFLIBERCEPT_BIOSIM_C: bioC,
    RANIBIZUMAB: round2(980 * Math.pow(0.975, q - 1)),
  };
}

/**
 * 计算生物类似药 Medicare Part B 报销额 (IRA §11403)
 * 检查三要素：
 *  1) 生物类似药已产生 ASP (aspEstablished) 且参照药 ASP 可得
 *  2) biosimAsp <= referenceAsp
 *  3) 处于首次按 ASP 支付起 5 年 (20 季) 期限内
 *  否则按标准 +6% 参照药 ASP 支付，统一对 80% 联邦支付部分扣减 2% sequestration。
 */
export function calcBiosimilarMedicareReimbursement(biosimAsp, referenceAsp, quartersSinceFirstAspPayment, aspEstablished = true) {
  if (!Number.isFinite(biosimAsp) || !Number.isFinite(referenceAsp)) {
    return null;
  }
  const qualifiesIra =
    aspEstablished === true &&
    biosimAsp <= referenceAsp &&
    quartersSinceFirstAspPayment >= 0 &&
    quartersSinceFirstAspPayment < CONSTANTS.IRA_DURATION_QUARTERS;

  const addonRate = qualifiesIra ? CONSTANTS.IRA_BIOSIMILAR_ADDON : CONSTANTS.MEDICARE_STATUTORY_ADDON;
  const statutoryAllowed = biosimAsp + addonRate * referenceAsp;
  return {
    qualifiesIra8Pct: qualifiesIra,
    addonRate,
    statutoryAllowed: round2(statutoryAllowed),
    netReimbursementAfterSequester: round2(statutoryAllowed * (1 - CONSTANTS.MEDICARE_SEQUESTER_EFFECTIVE)),
  };
}

export function createGame(seed = 20261201, options = {}) {
  const numericSeed = Number.isFinite(Number(seed)) ? (Number(seed) >>> 0) : 20261201;
  const initialWac = Number.isFinite(options.initialWac)
    ? clamp(options.initialWac, CONSTANTS.MIN_WAC, CONSTANTS.MAX_WAC)
    : CONSTANTS.INITIAL_WAC;

  return {
    version: '2.0.0',
    seed: numericSeed,
    rngState: numericSeed || 1,
    quarter: 1,
    finished: false,
    wac: initialWac,
    launchInitialAsp: initialWac,
    includePayerRebateInAsp: options.includePayerRebateInAsp !== undefined ? Boolean(options.includePayerRebateInAsp) : true,
    cashBalance: options.initialCash !== undefined ? Number(options.initialCash) : CONSTANTS.INITIAL_CASH_RESERVE,
    gpoContracts: { 'GPO-1': 0, 'GPO-2': 0 },
    msoContracts: { 'MSO-1': 0, 'MSO-2': 0, 'MSO-3': 0 },
    msoWeights: { 'MSO-1': 0.14, 'MSO-2': 0.11, 'MSO-3': 0.10 },
    payerRebates: { 'PAYER-01': 0, 'PAYER-02': 0, 'PAYER-03': 0, 'PAYER-04': 0, 'PAYER-05': 0 },
    hubLevel: options.hubLevel !== undefined ? Number(options.hubLevel) : 1,
    repLevel: options.repLevel !== undefined ? Number(options.repLevel) : 2,
    evidence: {
      EV_DURABILITY: { status: 'none', startedQuarter: null, effectiveQuarter: null, remainingQuarters: 0 },
      EV_SUBGROUP: { status: 'none', startedQuarter: null, effectiveQuarter: null, remainingQuarters: 0 },
      EV_HEAD_TO_HEAD: { status: 'none', startedQuarter: null, effectiveQuarter: null, remainingQuarters: 0 },
      EV_RWD: { status: 'none', startedQuarter: null, effectiveQuarter: null, remainingQuarters: 0 },
    },
    clinicSatisfaction: 62,
    bevacizumabShortageQuarters: 0,
    payerStepShift: false,
    competitorSafetyHit: 0,
    paOverrideBoost: 0,
    tempGpoDiscount: 0,
    tempDenialMod: 0,
    netPriceHistory: [],
    history: [],
    triggeredEvents: [],
    pendingEvent: null,
    cumulativeGrossRevenue: 0,
    cumulativeDiscounts: 0,
    cumulativeNetRevenue: 0,
    cumulativeOperatingSpend: 0,
    cumulativeEvidenceSpend: 0,
    cumulativeEventSpend: 0,
    cumulativeDoses: 0,
    lastActionLog: ['游戏初始化完成：Q1 上市准备就绪。'],
  };
}

export function cloneState(state) {
  return JSON.parse(JSON.stringify(state));
}

export function serializeSave(state) {
  return JSON.stringify(state, null, 2);
}

export function deserializeSave(text) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    throw new Error(`存档 JSON 解析失败: ${err.message}`);
  }
  if (!parsed || typeof parsed !== 'object' || !Number.isInteger(parsed.seed) || !Number.isInteger(parsed.quarter)) {
    throw new Error('存档格式无效：缺少 seed 或 quarter 字段。');
  }
  if (!parsed.gpoContracts || !parsed.msoContracts || !parsed.payerRebates) {
    throw new Error('存档格式无效：缺少合同状态。');
  }
  return parsed;
}

export function buildPayerContext(state, payerId) {
  const payer = PAYER_PROFILES.find((p) => p.id === payerId);
  const rebateTier = payer && payer.line_of_business !== 'Traditional Medicare FFS'
    ? (state.payerRebates[payerId] || 0)
    : 0;
  return {
    contracted: rebateTier >= 1,
    rebate_tier: rebateTier,
    evidence_durability: state.evidence.EV_DURABILITY.status === 'done',
    evidence_subgroup: state.evidence.EV_SUBGROUP.status === 'done',
    evidence_head_to_head: state.evidence.EV_HEAD_TO_HEAD.status === 'done',
    evidence_rwd: state.evidence.EV_RWD.status === 'done',
    bevacizumab_shortage: state.bevacizumabShortageQuarters > 0,
    payer_step_shift: state.payerStepShift,
    jcode_active: state.quarter >= CONSTANTS.JCODE_PERMANENT_QUARTER,
    is_simulation: true,
  };
}

export function evaluateAllPayers(state, quarter = state.quarter) {
  const playerDrug = { ...DRUGS.OCULONG_16, wac: state.wac };
  return PAYER_PROFILES.map((payer) => {
    const decision = decide(payer, playerDrug, quarter, buildPayerContext(state, payer.id));
    return {
      payer_id: payer.id,
      payer_name: payer.name,
      archetype: payer.archetype,
      line_of_business: payer.line_of_business,
      dme_patients: payer.dme_patients,
      ...decision,
    };
  });
}

/**
 * 计算计划限制状态下的准入系数与无 ST 覆盖率（含续用回溯与临床豁免）
 */
function getStatusAccessAndNoSt(decision, state, hubLevel, paOverrideBoost) {
  const hubBonus = HUB_LEVELS[hubLevel]?.pa_retention_bonus || 0;
  const overrideExtra = paOverrideBoost || 0;
  const isMa = decision.line_of_business === 'Medicare Advantage';
  // MA 续用回溯比例：随着上市季度推移，既往已在用患者（365天内有付费理赔）逐季累积（Q1 为 0，Q12 约占需求患者的 28%）
  const maExistingShare = isMa ? clamp((state.quarter - 1) * 0.025, 0, 0.28) : 0;
  // 临床 BCVA <= 20/50 豁免约占 DME 患者 32%（仅在允许临床豁免的 step_bev 下计入有效免 ST）
  const bevWaiverRatio = decision.status === 'step_bev'
    ? clamp(0.24 + (state.evidence.EV_SUBGROUP.status === 'done' ? 0.14 : 0) + overrideExtra * 0.6, 0, 0.45)
    : 0;

  switch (decision.status) {
    case 'coding_review_only':
      return { access: 1.0, noStFraction: 1.0 };
    case 'preferred_no_st':
      return { access: decision.pa ? clamp(0.92 + hubBonus * 0.25, 0, 1) : 1.0, noStFraction: 1.0 };
    case 'pa_only':
      return { access: clamp(0.76 + hubBonus * 0.55 + overrideExtra * 0.3, 0, 0.96), noStFraction: 1.0 };
    case 'step_bev':
      return {
        access: clamp(0.28 + hubBonus * 0.50 + bevWaiverRatio * 0.45, 0, 0.68),
        noStFraction: clamp(bevWaiverRatio + (1 - bevWaiverRatio) * maExistingShare, 0, 1),
      };
    case 'step_aflibercept_any':
      return {
        access: clamp(0.32 + hubBonus * 0.48 + overrideExtra * 0.6 + maExistingShare * 0.35, 0, 0.72),
        noStFraction: maExistingShare,
      };
    case 'step_aflibercept_all':
      return {
        access: clamp(0.08 + hubBonus * 0.20, 0, 0.25),
        noStFraction: maExistingShare * 0.5,
      };
    case 'launch_review':
      return {
        access: clamp(0.06 + hubBonus * 0.15, 0, 0.18),
        noStFraction: 0.0,
      };
    case 'exception_only':
      return {
        access: clamp(0.09 + hubBonus * 0.20, 0, 0.24),
        noStFraction: maExistingShare * 0.5,
      };
    default:
      return { access: 0, noStFraction: 0 };
  }
}

/**
 * 根据渠道内的实际患者份额/针数，评估 GPO 与 MSO 实际达标档位
 */
function resolveGpoTierAttainment(gpo, contractedTier, segmentPatientShare, segmentUnits) {
  const metricVal = gpo.rule_type === 'share' ? segmentPatientShare : segmentUnits;
  let achievedTier = 0;
  for (let t = contractedTier; t >= 0; t--) {
    const tierObj = gpo.tiers[t];
    const req = gpo.rule_type === 'share' ? tierObj.min_share : tierObj.min_units;
    if (metricVal >= req) {
      achievedTier = t;
      break;
    }
  }
  return {
    gpoId: gpo.id,
    contractedTier,
    achievedTier,
    qualified: achievedTier === contractedTier,
    metricValue: gpo.rule_type === 'share' ? round4(segmentPatientShare) : Math.round(segmentUnits),
    requiredValue: gpo.rule_type === 'share' ? gpo.tiers[contractedTier].min_share : gpo.tiers[contractedTier].min_units,
    effectiveDiscount: gpo.tiers[achievedTier].discount,
  };
}

function resolveMsoTierAttainment(mso, contractedTier, msoSegmentShare) {
  let achievedTier = 0;
  for (let t = contractedTier; t >= 0; t--) {
    if (msoSegmentShare >= mso.tiers[t].min_share) {
      achievedTier = t;
      break;
    }
  }
  return {
    msoId: mso.id,
    contractedTier,
    achievedTier,
    qualified: achievedTier === contractedTier,
    metricValue: round4(msoSegmentShare),
    requiredValue: mso.tiers[contractedTier].min_share,
    effectiveRebate: mso.tiers[achievedTier].rebate,
    protocolPreferred: mso.tiers[achievedTier].protocol_preferred,
  };
}

/**
 * 预估指定配置下的单季度模拟（不修改 state，用于沙盘预估与正式结算）
 */
export function previewQuarter(state, overrides = {}, noiseFactor = 1.0) {
  const sim = {
    ...state,
    wac: overrides.wac ?? state.wac,
    gpoContracts: { ...state.gpoContracts, ...(overrides.gpoContracts || {}) },
    msoContracts: { ...state.msoContracts, ...(overrides.msoContracts || {}) },
    payerRebates: { ...state.payerRebates, ...(overrides.payerRebates || {}) },
    hubLevel: overrides.hubLevel ?? state.hubLevel,
    repLevel: overrides.repLevel ?? state.repLevel,
  };

  const q = sim.quarter;
  const aspInfo = getEffectiveAsp(sim, q);
  const effectiveAsp = aspInfo.asp;
  const compAsps = getCompetitorAsps(q);
  const jcodeActive = q >= CONSTANTS.JCODE_PERMANENT_QUARTER;

  const baseDenial = jcodeActive ? 0.045 : 0.165;
  const hubInfo = HUB_LEVELS[sim.hubLevel] || HUB_LEVELS[0];
  const denialRate = clamp(baseDenial - hubInfo.denial_reduction + (sim.tempDenialMod || 0), 0.015, 0.25);
  const dsoDays = Math.round(clamp((jcodeActive ? 28 : 56) - hubInfo.dso_reduction, 14, 70));

  // 评估各 Payer 决策
  const payerDecisions = evaluateAllPayers(sim, q);
  let totalDmePatients = 0;
  let noStPatients = 0;
  let weightedReimbursement = 0;
  let weightedAccess = 0;
  let weightedPayerRebateRate = 0;

  for (const pd of payerDecisions) {
    const profile = PAYER_PROFILES.find((p) => p.id === pd.payer_id);
    const { access, noStFraction } = getStatusAccessAndNoSt(pd, sim, sim.hubLevel, sim.paOverrideBoost);
    const reimbursement = round2(effectiveAsp * profile.commercial_markup);
    const rebateTierIdx = profile.line_of_business !== 'Traditional Medicare FFS'
      ? (sim.payerRebates[pd.payer_id] || 0)
      : 0;
    const payerRebateRate = (PAYER_REBATE_TIERS[rebateTierIdx] || PAYER_REBATE_TIERS[0]).rebate;

    totalDmePatients += profile.dme_patients;
    noStPatients += profile.dme_patients * noStFraction;
    weightedReimbursement += profile.dme_patients * reimbursement;
    weightedAccess += profile.dme_patients * access;
    weightedPayerRebateRate += profile.dme_patients * payerRebateRate;
  }

  const avgReimbursement = round2(weightedReimbursement / totalDmePatients);
  const avgAccessFactor = weightedAccess / totalDmePatients;
  const noStPatientRatio = noStPatients / totalDmePatients;
  const avgPayerRebateRate = weightedPayerRebateRate / totalDmePatients;

  // 计算不依赖终局折扣的“基准渠道潜能”，以此判定 GPO / MSO 实际份额是否达到签约门槛（消除循环依赖）
  const repBonus = (REP_LEVELS[sim.repLevel - 1] || REP_LEVELS[0]).pull_through_bonus;
  const evidencePull =
    (sim.evidence.EV_DURABILITY.status === 'done' ? 0.025 : 0) +
    (sim.evidence.EV_SUBGROUP.status === 'done' ? 0.022 : 0) +
    (sim.evidence.EV_HEAD_TO_HEAD.status === 'done' ? 0.045 : 0) +
    (sim.evidence.EV_RWD.status === 'done' ? 0.015 : 0);
  const biosimWaveDrag = q >= 7 ? 0.055 : q >= 4 ? 0.03 : 0;
  const safetyTailwind = sim.competitorSafetyHit || 0;
  const jcodePenalty = jcodeActive ? 1.0 : 0.72;
  const baseSatisfactionMod = clamp(0.45 + (sim.clinicSatisfaction / 100) * 0.65, 0.3, 1.12);

  // 先用保守基线折扣预估无额外合同下的各渠道触达份额，结合签约合同推力判定是否达标
  const basePatientCore = clamp(
    (0.145 * avgAccessFactor + repBonus * 0.55 + evidencePull + safetyTailwind - biosimWaveDrag * 0.7) *
      baseSatisfactionMod *
      jcodePenalty *
      noiseFactor,
    0.02,
    0.45
  );

  // 1) MSO 达标评估：每家 MSO 内部签约带来额外推力，检验内部份额是否跨过 min_share
  let msoWeightedRebate = 0;
  let msoPreferredCoverage = 0;
  let msoShareLift = 0;
  const msoAttainment = {};
  for (const mso of MSO_CATALOG) {
    const contractedTier = sim.msoContracts[mso.id] || 0;
    const contractedTierObj = mso.tiers[contractedTier] || mso.tiers[0];
    // 在该 MSO 诊所内部：签约意愿带来的份额潜能（若未签约则为 basePatientCore）
    const msoInternalShare = clamp(
      basePatientCore + contractedTierObj.share_lift * 0.95 + (mso.id === 'MSO-2' && sim.evidence.EV_DURABILITY.status === 'done' ? 0.025 : 0),
      0.01,
      0.60
    );
    const att = resolveMsoTierAttainment(mso, contractedTier, msoInternalShare);
    msoAttainment[mso.id] = att;

    const achievedObj = mso.tiers[att.achievedTier];
    const weight = sim.msoWeights[mso.id] ?? mso.base_clinic_share;
    msoWeightedRebate += weight * att.effectiveRebate;
    if (att.protocolPreferred) {
      msoPreferredCoverage += weight;
    }
    msoShareLift += weight * achievedObj.share_lift;
  }

  // 2) GPO 达标评估（基于实际诊所份额 / 实际针数）
  const tempGpo = sim.tempGpoDiscount || 0;
  const gpo1 = GPO_CATALOG[0];
  const gpo2 = GPO_CATALOG[1];
  const gpo1Contracted = sim.gpoContracts['GPO-1'] || 0;
  const gpo2Contracted = sim.gpoContracts['GPO-2'] || 0;

  const gpo1SegmentShare = clamp(
    basePatientCore + gpo1.tiers[gpo1Contracted].share_bonus * 0.85 + msoShareLift * 0.7,
    0.01,
    0.60
  );
  const gpo1Att = resolveGpoTierAttainment(gpo1, gpo1Contracted, gpo1SegmentShare, 0);

  const gpo2SegmentShare = clamp(
    basePatientCore + gpo2.tiers[gpo2Contracted].share_bonus * 0.85 + msoShareLift * 0.3,
    0.01,
    0.60
  );
  const gpo2ApproxUnits = CONSTANTS.ACTIVE_TREATED_PATIENTS_PER_QUARTER * gpo2.base_clinic_share * gpo2SegmentShare * CONSTANTS.PLAYER_DOSES_PER_QUARTER;
  const gpo2Att = resolveGpoTierAttainment(gpo2, gpo2Contracted, gpo2SegmentShare, gpo2ApproxUnits);

  const gpoAttainment = { 'GPO-1': gpo1Att, 'GPO-2': gpo2Att };

  const gpo1Weight = gpo1.base_clinic_share;
  const gpo2Weight = gpo2.base_clinic_share;
  const indWeight = Math.max(0, 1 - gpo1Weight - gpo2Weight);
  const avgGpoDiscount =
    gpo1Weight * (gpo1Att.effectiveDiscount + tempGpo) +
    gpo2Weight * (gpo2Att.effectiveDiscount + tempGpo) +
    indWeight * 0.01;

  // 诊所加权采购成本与每针利润
  const effectivePurchaseDiscount = clamp(avgGpoDiscount + msoWeightedRebate, 0, 0.45);
  const avgAcquisitionCost = round2(sim.wac * (1 - effectivePurchaseDiscount));
  const avgClinicProfit = round2(avgReimbursement - avgAcquisitionCost);

  const payerBreakdown = payerDecisions.map((pd) => {
    const profile = PAYER_PROFILES.find((p) => p.id === pd.payer_id);
    const { access, noStFraction } = getStatusAccessAndNoSt(pd, sim, sim.hubLevel, sim.paOverrideBoost);
    const reimbursement = round2(effectiveAsp * profile.commercial_markup);
    const clinicProfit = round2(reimbursement - avgAcquisitionCost);
    const rebateTierIdx = profile.line_of_business !== 'Traditional Medicare FFS'
      ? (sim.payerRebates[pd.payer_id] || 0)
      : 0;
    const payerRebateRate = (PAYER_REBATE_TIERS[rebateTierIdx] || PAYER_REBATE_TIERS[0]).rebate;

    return {
      ...pd,
      reimbursement,
      acquisition_cost: avgAcquisitionCost,
      clinic_profit: clinicProfit,
      access_factor: round2(access),
      no_st_fraction: round4(noStFraction),
      payer_rebate_rate: payerRebateRate,
    };
  });

  // 诊所满意度动态
  let marginSignal = 0;
  if (avgClinicProfit >= 140) {
    marginSignal = 18 + Math.min(10, (avgClinicProfit - 140) / 14);
  } else if (avgClinicProfit >= 55) {
    marginSignal = ((avgClinicProfit - 55) / 85) * 18;
  } else if (avgClinicProfit >= 0) {
    marginSignal = -14 * (1 - avgClinicProfit / 55);
  } else {
    marginSignal = -30 + Math.max(-25, avgClinicProfit / 8);
  }

  const frictionPenalty = denialRate * 95 + Math.max(0, dsoDays - 25) * 0.35;
  const rwdBonus = sim.evidence.EV_RWD.status === 'done' ? 6 : 0;
  const durabilityBonus = sim.evidence.EV_DURABILITY.status === 'done' ? 5 : 0;
  const targetSatisfaction = clamp(56 + marginSignal - frictionPenalty + rwdBonus + durabilityBonus + msoPreferredCoverage * 14, 8, 98);
  const projectedSatisfaction = round2(clamp(sim.clinicSatisfaction * 0.45 + targetSatisfaction * 0.55, 5, 99));

  // 终局实际患者份额（基于实际达标 GPO/MSO 档位 + 诊所利润弹性 + 满意度）
  const profitPull = avgClinicProfit <= -20
    ? 0.16
    : avgClinicProfit < 40
      ? 0.42 + (avgClinicProfit + 20) * 0.004
      : clamp(0.66 + (avgClinicProfit - 40) / 240, 0.66, 1.32);

  const gpoSharePull =
    gpo1Weight * gpo1.tiers[gpo1Att.achievedTier].share_bonus +
    gpo2Weight * gpo2.tiers[gpo2Att.achievedTier].share_bonus;
  const satisfactionFactor = clamp(0.35 + (projectedSatisfaction / 100) * 0.78, 0.25, 1.15);

  const rawPatientShare =
    (0.125 * avgAccessFactor + gpoSharePull * 0.70 + msoShareLift * 0.90 + repBonus * 0.65 + evidencePull + safetyTailwind - biosimWaveDrag) *
    profitPull *
    satisfactionFactor *
    jcodePenalty *
    noiseFactor;

  const patientShare = round4(clamp(rawPatientShare, 0.01, 0.52));
  const playerUnits = Math.round(CONSTANTS.ACTIVE_TREATED_PATIENTS_PER_QUARTER * patientShare * CONSTANTS.PLAYER_DOSES_PER_QUARTER);
  const competitorUnits = Math.round(CONSTANTS.ACTIVE_TREATED_PATIENTS_PER_QUARTER * (1 - patientShare) * CONSTANTS.COMPETITOR_AVG_DOSES_PER_QUARTER);
  const totalMarketUnits = playerUnits + competitorUnits;
  const unitShare = round4(totalMarketUnits > 0 ? playerUnits / totalMarketUnits : 0);

  // 财务核算（毛收入 - 全部折让 = 厂家净收入；另有运营与研究投入单独列示）
  const grossRevenue = round2(playerUnits * sim.wac);
  const gpoDiscountsAmt = round2(playerUnits * sim.wac * avgGpoDiscount);
  const msoRebatesAmt = round2(playerUnits * sim.wac * msoWeightedRebate);
  const payerRebatesAmt = round2(playerUnits * sim.wac * avgPayerRebateRate);
  const medicaidShare = PAYER_PROFILES.find((p) => p.id === 'PAYER-02').dme_patients / totalDmePatients;
  const statutoryRebatesAmt = round2(playerUnits * medicaidShare * sim.wac * CONSTANTS.MEDICAID_STATUTORY_REBATE);
  const wholesalerFeeAmt = round2(playerUnits * sim.wac * CONSTANTS.WHOLESALER_FEE_RATE);

  const totalDeductions = round2(gpoDiscountsAmt + msoRebatesAmt + payerRebatesAmt + statutoryRebatesAmt + wholesalerFeeAmt);
  const netRevenue = round2(grossRevenue - totalDeductions);

  const repCost = (REP_LEVELS[sim.repLevel - 1] || REP_LEVELS[0]).quarterly_cost;
  const operatingSpend = round2(hubInfo.quarterly_cost + repCost);

  // 上报给 CMS 的净销售价 (2 季后进入 ASP)
  const aspConcessionRate = clamp(
    avgGpoDiscount + msoWeightedRebate + (sim.includePayerRebateInAsp ? avgPayerRebateRate : 0),
    0,
    0.55
  );
  const reportedNetPrice = round2(sim.wac * (1 - aspConcessionRate));

  return {
    quarter: q,
    wac: sim.wac,
    effectiveAsp,
    aspSourceQuarter: aspInfo.sourceQuarter,
    isWacProxyAsp: aspInfo.isWacProxy,
    reportedNetPrice,
    aspConcessionBreakdown: {
      gpoDiscountRate: round4(avgGpoDiscount),
      msoRebateRate: round4(msoWeightedRebate),
      payerRebateIncludedInAsp: sim.includePayerRebateInAsp,
      payerRebateRate: round4(avgPayerRebateRate),
      totalConcessionRate: round4(aspConcessionRate),
    },
    jcodeActive,
    denialRate: round2(denialRate),
    dsoDays,
    avgAcquisitionCost,
    avgReimbursement,
    avgClinicProfit,
    projectedSatisfaction,
    noStPatientRatio: round4(noStPatientRatio),
    patientShare,
    unitShare,
    marketShare: unitShare, // 向后兼容别名
    unitsSold: playerUnits,
    totalMarketUnits,
    grossRevenue,
    deductions: {
      gpoDiscounts: gpoDiscountsAmt,
      msoRebates: msoRebatesAmt,
      payerRebates: payerRebatesAmt,
      statutoryRebates: statutoryRebatesAmt,
      wholesalerFee: wholesalerFeeAmt,
      total: totalDeductions,
    },
    netRevenue,
    operatingSpend,
    commercialSpend: operatingSpend,
    operatingContribution: round2(netRevenue - operatingSpend),
    gpoAttainment,
    msoAttainment,
    payerBreakdown,
    competitorAsps: compAsps,
    iraBiosimilarSample: calcBiosimilarMedicareReimbursement(
      compAsps.AFLIBERCEPT_BIOSIM_A,
      compAsps.AFLIBERCEPT_2MG,
      q - 1,
      q >= 3
    ),
  };
}

/**
 * 合同预估：对比“维持现状” vs “现在签/调整”，前瞻本季至随后两季（期末截断至 Q12），
 * 两种情景共用完全相同的随机路径与事件假设，且绝对不修改原存档。
 */
export function previewContractHorizon(state, candidateOverrides = {}) {
  const startQ = state.quarter;
  const horizonEnd = Math.min(MAX_QUARTERS, startQ + 2);
  const numSteps = horizonEnd - startQ + 1;

  // 预先抽取共用随机路径，保证两条分支经历完全一致的随机扰动
  const rngCopy = { rngState: state.rngState };
  const sharedNoises = [];
  for (let i = 0; i < numSteps; i++) {
    sharedNoises.push(0.97 + nextRandom(rngCopy) * 0.06);
  }

  function rolloutBranch(applyOverrides) {
    const sim = cloneState(state);
    if (applyOverrides) {
      if (candidateOverrides.wac !== undefined) sim.wac = candidateOverrides.wac;
      if (candidateOverrides.gpoContracts) sim.gpoContracts = { ...sim.gpoContracts, ...candidateOverrides.gpoContracts };
      if (candidateOverrides.msoContracts) sim.msoContracts = { ...sim.msoContracts, ...candidateOverrides.msoContracts };
      if (candidateOverrides.payerRebates) sim.payerRebates = { ...sim.payerRebates, ...candidateOverrides.payerRebates };
      if (candidateOverrides.hubLevel !== undefined) sim.hubLevel = candidateOverrides.hubLevel;
      if (candidateOverrides.repLevel !== undefined) sim.repLevel = candidateOverrides.repLevel;
    }

    const quarters = [];
    for (let idx = 0; idx < numSteps; idx++) {
      // 共用事件假设：若当季有待决事件，均按中性选项 (B 或末尾无额外花钱选项) 推进推演
      if (sim.pendingEvent) {
        const neutralChoice = sim.pendingEvent.choices.find((c) => c.id === 'B') || sim.pendingEvent.choices[0];
        applyAction(sim, { type: 'RESOLVE_EVENT', choiceId: neutralChoice.id });
      }
      const res = previewQuarter(sim, {}, sharedNoises[idx]);
      quarters.push({
        quarter: res.quarter,
        effectiveAsp: res.effectiveAsp,
        isWacProxyAsp: res.isWacProxyAsp,
        reportedNetPrice: res.reportedNetPrice,
        avgClinicProfit: res.avgClinicProfit,
        netRevenue: res.netRevenue,
        operatingSpend: res.operatingSpend,
        patientShare: res.patientShare,
        unitShare: res.unitShare,
        noStPatientRatio: res.noStPatientRatio,
        gpoAttainment: res.gpoAttainment,
        msoAttainment: res.msoAttainment,
      });

      // 推进模拟副本到下一季
      sim.netPriceHistory.push(res.reportedNetPrice);
      sim.clinicSatisfaction = res.projectedSatisfaction;
      sim.tempGpoDiscount = 0;
      if (sim.bevacizumabShortageQuarters > 0) sim.bevacizumabShortageQuarters -= 1;
      for (const key of Object.keys(sim.evidence)) {
        const item = sim.evidence[key];
        if (item.status === 'in_progress') {
          item.remainingQuarters -= 1;
          if (item.remainingQuarters <= 0) {
            item.status = 'done';
            item.remainingQuarters = 0;
          }
        }
      }
      if (sim.quarter < MAX_QUARTERS) {
        sim.quarter += 1;
        const alreadyIds = new Set(sim.triggeredEvents.map((e) => e.eventId));
        const candidates = EVENTS_CATALOG.filter(
          (e) => !alreadyIds.has(e.id) && sim.quarter >= e.min_quarter && sim.quarter <= e.max_quarter
        );
        if (candidates.length > 0) {
          const priorityEvent = candidates.find((e) => e.priority >= 100);
          if (priorityEvent) sim.pendingEvent = priorityEvent;
          else if (sim.triggeredEvents.length < 6 || sharedNoises[idx] > 0.99) sim.pendingEvent = candidates[0];
        }
      }
    }
    return quarters;
  }

  const baseline = rolloutBranch(false);
  const proposed = rolloutBranch(true);

  const comparison = baseline.map((b, i) => {
    const p = proposed[i];
    return {
      quarter: b.quarter,
      baselineAsp: b.effectiveAsp,
      proposedAsp: p.effectiveAsp,
      deltaAsp: round2(p.effectiveAsp - b.effectiveAsp),
      baselineClinicMargin: b.avgClinicProfit,
      proposedClinicMargin: p.avgClinicProfit,
      deltaClinicMargin: round2(p.avgClinicProfit - b.avgClinicProfit),
      baselineNetRevenue: b.netRevenue,
      proposedNetRevenue: p.netRevenue,
      deltaNetRevenue: round2(p.netRevenue - b.netRevenue),
      proposedGpoAttainment: p.gpoAttainment,
      proposedMsoAttainment: p.msoAttainment,
    };
  });

  return {
    startQuarter: startQ,
    endQuarter: horizonEnd,
    truncatedAtQ12: startQ + 2 > MAX_QUARTERS,
    baseline,
    proposed,
    comparison,
  };
}

export function applyAction(state, action) {
  if (!state || state.finished) {
    return { ok: false, error: '游戏已结束，无法继续操作。' };
  }
  if (!action || !action.type) {
    return { ok: false, error: '无效操作：缺少 action.type。' };
  }
  if (state.pendingEvent && action.type !== 'RESOLVE_EVENT') {
    return { ok: false, error: `当前季度存在未处理的突发事件 (${state.pendingEvent.title})，请先做出抉择。` };
  }

  switch (action.type) {
    case 'SET_WAC': {
      if ((state.quarter - 1) % 4 !== 0) {
        return { ok: false, error: `非法操作：仅每年 Q1（第 1、5、9 季）允许调整 WAC，当前为 Q${state.quarter}。` };
      }
      const nextWac = Number(action.wac);
      if (!Number.isFinite(nextWac) || nextWac < CONSTANTS.MIN_WAC || nextWac > CONSTANTS.MAX_WAC) {
        return { ok: false, error: `非法 WAC：必须在 $${CONSTANTS.MIN_WAC} 至 $${CONSTANTS.MAX_WAC} 之间。` };
      }
      if (state.quarter > 1 && Math.abs(nextWac - state.wac) / state.wac > CONSTANTS.MAX_WAC_CHANGE_PCT + 1e-9) {
        return { ok: false, error: `非法调价幅度：单年 WAC 调整幅度不可超过 ±${CONSTANTS.MAX_WAC_CHANGE_PCT * 100}%。` };
      }
      const prev = state.wac;
      state.wac = round2(nextWac);
      if (state.quarter === 1) state.launchInitialAsp = state.wac;
      state.lastActionLog.push(`Q${state.quarter}: 调整 WAC 从 $${prev} -> $${state.wac}`);
      return { ok: true };
    }

    case 'SIGN_GPO': {
      const gpo = GPO_CATALOG.find((g) => g.id === action.gpoId);
      const tier = Number(action.tier);
      if (!gpo || !Number.isInteger(tier) || tier < 0 || tier >= gpo.tiers.length) {
        return { ok: false, error: `非法 GPO 合同参数：${action.gpoId} / tier=${action.tier}` };
      }
      state.gpoContracts[gpo.id] = tier;
      state.lastActionLog.push(`Q${state.quarter}: ${gpo.name} 签约目标档位设为 [${gpo.tiers[tier].label}]`);
      return { ok: true };
    }

    case 'SIGN_MSO': {
      const mso = MSO_CATALOG.find((m) => m.id === action.msoId);
      const tier = Number(action.tier);
      if (!mso || !Number.isInteger(tier) || tier < 0 || tier >= mso.tiers.length) {
        return { ok: false, error: `非法 MSO 合同参数：${action.msoId} / tier=${action.tier}` };
      }
      state.msoContracts[mso.id] = tier;
      state.lastActionLog.push(`Q${state.quarter}: ${mso.name} 签约目标档位设为 [${mso.tiers[tier].label}]`);
      return { ok: true };
    }

    case 'SIGN_PAYER_REBATE': {
      const payer = PAYER_PROFILES.find((p) => p.id === action.payerId);
      const tier = Number(action.tier);
      if (!payer) return { ok: false, error: `未知 Payer: ${action.payerId}` };
      if (payer.line_of_business === 'Traditional Medicare FFS') {
        return { ok: false, error: '非法操作：传统 Medicare FFS (MAC) 法定不允许签署商业返利合同。' };
      }
      if (!Number.isInteger(tier) || tier < 0 || tier >= PAYER_REBATE_TIERS.length) {
        return { ok: false, error: `非法 Payer 返利档位: ${action.tier}` };
      }
      state.payerRebates[payer.id] = tier;
      state.lastActionLog.push(`Q${state.quarter}: ${payer.name} 医疗福利返利设为 [${PAYER_REBATE_TIERS[tier].label}]`);
      return { ok: true };
    }

    case 'SET_HUB': {
      const lvl = Number(action.level);
      if (!Number.isInteger(lvl) || lvl < 0 || lvl >= HUB_LEVELS.length) {
        return { ok: false, error: `非法报销支持中心等级: ${action.level}` };
      }
      state.hubLevel = lvl;
      state.lastActionLog.push(`Q${state.quarter}: 报销支持中心设为 [${HUB_LEVELS[lvl].label}]`);
      return { ok: true };
    }

    case 'SET_REPS': {
      const lvl = Number(action.level);
      if (!Number.isInteger(lvl) || lvl < 1 || lvl > REP_LEVELS.length) {
        return { ok: false, error: `非法医药代表规模等级: ${action.level}` };
      }
      state.repLevel = lvl;
      state.lastActionLog.push(`Q${state.quarter}: 医药代表规模设为 [${REP_LEVELS[lvl - 1].label}]`);
      return { ok: true };
    }

    case 'INVEST_EVIDENCE': {
      const ev = EVIDENCE_CATALOG.find((e) => e.id === action.evidenceId);
      if (!ev) return { ok: false, error: `未知临床证据项目: ${action.evidenceId}` };
      const cur = state.evidence[ev.id];
      if (cur.status !== 'none') {
        return { ok: false, error: `证据项目 [${ev.name}] 已启动或已完成，不可重复立项。` };
      }
      if (state.cashBalance < ev.cost) {
        return { ok: false, error: `资源不足：当前可用资金 $${(state.cashBalance / 1e6).toFixed(2)}M 小于研究立项所需 $${(ev.cost / 1e6).toFixed(2)}M。` };
      }
      state.cashBalance = round2(state.cashBalance - ev.cost);
      state.cumulativeEvidenceSpend = round2(state.cumulativeEvidenceSpend + ev.cost);
      state.evidence[ev.id] = {
        status: 'in_progress',
        startedQuarter: state.quarter,
        effectiveQuarter: state.quarter + ev.duration_quarters,
        remainingQuarters: ev.duration_quarters,
      };
      state.lastActionLog.push(`Q${state.quarter}: 立项研究 [${ev.name}]（扣减现金 $${(ev.cost / 1e6).toFixed(1)}M，将于 Q${state.quarter + ev.duration_quarters} 生效）`);
      return { ok: true };
    }

    case 'RESOLVE_EVENT': {
      if (!state.pendingEvent) return { ok: false, error: '当前没有待处理的事件。' };
      const evt = state.pendingEvent;
      const choice = evt.choices.find((c) => c.id === action.choiceId);
      if (!choice) return { ok: false, error: `非法事件选项: ${action.choiceId}` };
      if (choice.cost && state.cashBalance < choice.cost) {
        return { ok: false, error: `资源不足：选择 [${choice.id}] 需支出 $${(choice.cost / 1e6).toFixed(2)}M，当前可用资金 $${(state.cashBalance / 1e6).toFixed(2)}M。` };
      }
      if (choice.cost) {
        state.cashBalance = round2(state.cashBalance - choice.cost);
        state.cumulativeEventSpend = round2(state.cumulativeEventSpend + choice.cost);
      }
      const fx = choice.effects || {};
      if (fx.bevacizumab_shortage_quarters) {
        state.bevacizumabShortageQuarters = Math.max(state.bevacizumabShortageQuarters, fx.bevacizumab_shortage_quarters);
      }
      if (fx.mso_merger_target && fx.mso_merger_boost) {
        state.msoWeights[fx.mso_merger_target] = round2((state.msoWeights[fx.mso_merger_target] || 0.14) + fx.mso_merger_boost);
      }
      if (fx.payer_step_shift) state.payerStepShift = true;
      if (fx.competitor_safety_hit) state.competitorSafetyHit = round2(state.competitorSafetyHit + fx.competitor_safety_hit);
      if (fx.pa_override_boost) state.paOverrideBoost = round2(state.paOverrideBoost + fx.pa_override_boost);
      if (fx.temp_gpo_discount) state.tempGpoDiscount = round2(state.tempGpoDiscount + fx.temp_gpo_discount);
      if (fx.gpo2_bonus) state.tempGpoDiscount = round2(state.tempGpoDiscount + fx.gpo2_bonus * 0.5);
      if (fx.denial_mod) state.tempDenialMod = round2(state.tempDenialMod + fx.denial_mod);
      if (fx.satisfaction_delta) state.clinicSatisfaction = clamp(state.clinicSatisfaction + fx.satisfaction_delta, 5, 99);

      state.triggeredEvents.push({
        quarter: state.quarter,
        eventId: evt.id,
        title: evt.title,
        choiceId: choice.id,
        choiceLabel: choice.label,
      });
      state.pendingEvent = null;
      state.lastActionLog.push(`Q${state.quarter}: 处理事件 [${evt.title}] -> 选择 ${choice.id}`);
      return { ok: true };
    }

    default:
      return { ok: false, error: `未知操作类型: ${action.type}` };
  }
}

export function stepQuarter(state) {
  if (state.finished) return { ok: false, error: '游戏已满 12 季度并结算，无法继续推进。' };
  if (state.pendingEvent) return { ok: false, error: `请先处理本季度事件 [${state.pendingEvent.title}] 后再推进季度。` };

  const noise = 0.97 + nextRandom(state) * 0.06;
  const result = previewQuarter(state, {}, noise);

  state.netPriceHistory.push(result.reportedNetPrice);
  state.cumulativeGrossRevenue = round2(state.cumulativeGrossRevenue + result.grossRevenue);
  state.cumulativeDiscounts = round2(state.cumulativeDiscounts + result.deductions.total);
  state.cumulativeNetRevenue = round2(state.cumulativeNetRevenue + result.netRevenue);
  state.cumulativeOperatingSpend = round2(state.cumulativeOperatingSpend + result.operatingSpend);
  state.cashBalance = round2(state.cashBalance + result.netRevenue - result.operatingSpend);
  state.cumulativeDoses += result.unitsSold;
  state.clinicSatisfaction = result.projectedSatisfaction;
  state.history.push(result);

  state.tempGpoDiscount = 0;
  if (state.bevacizumabShortageQuarters > 0) state.bevacizumabShortageQuarters -= 1;

  for (const key of Object.keys(state.evidence)) {
    const item = state.evidence[key];
    if (item.status === 'in_progress') {
      item.remainingQuarters -= 1;
      if (item.remainingQuarters <= 0) {
        item.status = 'done';
        item.remainingQuarters = 0;
        const meta = EVIDENCE_CATALOG.find((e) => e.id === key);
        state.lastActionLog.push(`Q${state.quarter} 结题生效: [${meta ? meta.name : key}]`);
      }
    }
  }

  if (state.quarter >= MAX_QUARTERS) {
    state.finished = true;
    state.lastActionLog.push('已完成全部 12 个季度，生成终局准入战报与综合评分。');
    return { ok: true, quarterResult: result, finished: true };
  }

  state.quarter += 1;
  const alreadyIds = new Set(state.triggeredEvents.map((e) => e.eventId));
  const candidates = EVENTS_CATALOG.filter(
    (e) => !alreadyIds.has(e.id) && state.quarter >= e.min_quarter && state.quarter <= e.max_quarter
  );
  if (candidates.length > 0) {
    const priorityEvent = candidates.find((e) => e.priority >= 100);
    if (priorityEvent) {
      state.pendingEvent = priorityEvent;
    } else if (state.triggeredEvents.length < 6 || nextRandom(state) < 0.75) {
      const idx = Math.floor(nextRandom(state) * candidates.length);
      state.pendingEvent = candidates[idx];
    }
  }

  return { ok: true, quarterResult: result, finished: false, nextEvent: state.pendingEvent };
}

/**
 * 综合评分计算（严格按全周期实际针数加权诊所利润、Q3-Q12 公布 ASP 等权均值、Q12 患者/针数份额与无 ST 患者比例）
 */
export function calculateScore(state) {
  const hist = state.history || [];
  if (hist.length === 0) {
    return {
      totalScore: 0,
      cumulativeNetRevenue: 0,
      cumulativeOperatingSpend: 0,
      cumulativeEvidenceSpend: state.cumulativeEvidenceSpend || 0,
      cumulativeEventSpend: state.cumulativeEventSpend || 0,
      meanAspUsd: null,
      wacProxyQuarters: [],
      weightedClinicMarginUsd: 0,
      q12PatientSharePct: 0,
      q12UnitSharePct: 0,
      q12NoStPct: 0,
      clinicSatisfaction: state.clinicSatisfaction,
      breakdown: { netRevenueScore: 0, marketShareScore: 0, clinicScore: 0, noStScore: 0 },
    };
  }

  const publishedAspQuarters = hist.filter((h) => !h.isWacProxyAsp);
  const wacProxyQuarters = hist.filter((h) => h.isWacProxyAsp).map((h) => h.quarter);
  const meanAspUsd = publishedAspQuarters.length > 0
    ? round2(publishedAspQuarters.reduce((s, h) => s + h.effectiveAsp, 0) / publishedAspQuarters.length)
    : round2(state.launchInitialAsp);

  const totalUnits = hist.reduce((s, h) => s + h.unitsSold, 0);
  const weightedClinicMarginUsd = totalUnits > 0
    ? round2(hist.reduce((s, h) => s + h.avgClinicProfit * h.unitsSold, 0) / totalUnits)
    : 0;

  const lastQ = hist[hist.length - 1];
  const q12PatientSharePct = round2(lastQ.patientShare * 100);
  const q12UnitSharePct = round2(lastQ.unitShare * 100);
  const q12NoStPct = round2(lastQ.noStPatientRatio * 100);

  const netRevenueScore = clamp((state.cumulativeNetRevenue / CONSTANTS.SCORE_TARGETS.cumulativeNetRevenue) * 100, 0, 100);
  const marketShareScore = clamp((lastQ.patientShare / CONSTANTS.SCORE_TARGETS.patientShare) * 100, 0, 100);
  const profitPart = clamp((Math.max(0, weightedClinicMarginUsd) / CONSTANTS.SCORE_TARGETS.clinicProfitPerDose) * 100, 0, 100);
  const clinicScore = 0.5 * profitPart + 0.5 * state.clinicSatisfaction;
  const noStScore = clamp(q12NoStPct, 0, 100);

  const w = CONSTANTS.SCORE_WEIGHTS;
  const totalScore =
    w.netRevenue * netRevenueScore +
    w.marketShare * marketShareScore +
    w.clinicProfit * clinicScore +
    w.noStAccess * noStScore;

  return {
    totalScore: round2(totalScore),
    cumulativeNetRevenue: round2(state.cumulativeNetRevenue),
    cumulativeGrossRevenue: round2(state.cumulativeGrossRevenue),
    cumulativeDiscounts: round2(state.cumulativeDiscounts),
    cumulativeOperatingSpend: round2(state.cumulativeOperatingSpend),
    cumulativeEvidenceSpend: round2(state.cumulativeEvidenceSpend),
    cumulativeEventSpend: round2(state.cumulativeEventSpend),
    meanAspUsd,
    wacProxyQuarters,
    weightedClinicMarginUsd,
    q12PatientSharePct,
    q12UnitSharePct,
    q12NoStPct,
    clinicSatisfaction: round2(state.clinicSatisfaction),
    eventsResolved: state.triggeredEvents.length,
    breakdown: {
      netRevenueScore: round2(netRevenueScore),
      marketShareScore: round2(marketShareScore),
      clinicScore: round2(clinicScore),
      noStScore: round2(noStScore),
    },
  };
}

/**
 * 四大标准对比策略（同一口径：仅改变合同，冻结 WAC=$2150、Hub=1、Reps=2、无主动证据投资，事件采用同一零额外合同共同规则）
 */
export const STRATEGY_PRESETS = Object.freeze({
  none: {
    id: 'none',
    name: '1. 不签任何合同 (none)',
    description: '冻结非合同变量，不签任何 GPO / MSO / Payer 合同。',
  },
  gpo: {
    id: 'gpo',
    name: '2. 仅全部可签 GPO 深档 (gpo)',
    description: '冻结非合同变量，仅将 GPO-1 与 GPO-2 签至深折扣档（按实际达标兑现）。',
  },
  mixed: {
    id: 'mixed',
    name: '3. 中档 GPO + 可签 MSO 份额合同 (mixed)',
    description: '冻结非合同变量，GPO-1/2 签中档（Tier 2），MSO-1/2/3 签集团协议首选档（按实际达标兑现）。',
  },
  payer: {
    id: 'payer',
    name: '4. 仅 Commercial Payer 返利 (payer)',
    description: '冻结非合同变量，向 Commercial Payer 提供最高可签返利档位，不做 GPO 与 MSO 合同。',
  },
});

/**
 * 共同事件处理规则（独立于策略，不额外追加合同且优先使用零额外成本中性选项，若资金不足亦不报错）
 */
export function selectCommonEventChoice(evt, cashBalance) {
  const zeroCostB = evt.choices.find((c) => c.id === 'B' && (c.cost || 0) === 0);
  if (zeroCostB) return zeroCostB.id;
  const zeroCostAny = evt.choices.find((c) => (c.cost || 0) === 0);
  if (zeroCostAny) return zeroCostAny.id;
  const affordable = evt.choices.find((c) => (c.cost || 0) <= cashBalance);
  return (affordable || evt.choices[evt.choices.length - 1]).id;
}

export function runStrategy(strategyId, seed = 2026, options = {}) {
  if (!STRATEGY_PRESETS[strategyId]) {
    throw new Error(`未知策略代码: ${strategyId}（可选: none, gpo, mixed, payer）`);
  }
  // 同一版本内冻结初始 WAC=$2150、Hub=1、Reps=2、无主动证据投资
  const state = createGame(seed, {
    initialWac: CONSTANTS.INITIAL_WAC,
    hubLevel: 1,
    repLevel: 2,
    includePayerRebateInAsp: options.includePayerRebateInAsp,
  });

  const actionTrace = [];

  // Q1 统一下达合同（尝试签约，实际兑现取决于季度表现）
  if (strategyId === 'gpo') {
    applyAction(state, { type: 'SIGN_GPO', gpoId: 'GPO-1', tier: 3 });
    applyAction(state, { type: 'SIGN_GPO', gpoId: 'GPO-2', tier: 3 });
    actionTrace.push({ quarter: 1, action: 'SIGN_GPO GPO-1=Tier3, GPO-2=Tier3' });
  } else if (strategyId === 'mixed') {
    applyAction(state, { type: 'SIGN_GPO', gpoId: 'GPO-1', tier: 2 });
    applyAction(state, { type: 'SIGN_GPO', gpoId: 'GPO-2', tier: 2 });
    applyAction(state, { type: 'SIGN_MSO', msoId: 'MSO-1', tier: 2 });
    applyAction(state, { type: 'SIGN_MSO', msoId: 'MSO-2', tier: 2 });
    applyAction(state, { type: 'SIGN_MSO', msoId: 'MSO-3', tier: 2 });
    actionTrace.push({ quarter: 1, action: 'SIGN_GPO GPO-1/2=Tier2; SIGN_MSO MSO-1/2/3=Tier2' });
  } else if (strategyId === 'payer') {
    // 仅向 Commercial Payer 提供达到优选门槛（或最高可签）的返利：PAYER-01, PAYER-03, PAYER-04
    applyAction(state, { type: 'SIGN_PAYER_REBATE', payerId: 'PAYER-01', tier: 2 });
    applyAction(state, { type: 'SIGN_PAYER_REBATE', payerId: 'PAYER-03', tier: 2 });
    applyAction(state, { type: 'SIGN_PAYER_REBATE', payerId: 'PAYER-04', tier: 2 });
    actionTrace.push({ quarter: 1, action: 'SIGN_PAYER_REBATE Commercial PAYER-01/03/04=Tier2 (13%)' });
  } else {
    actionTrace.push({ quarter: 1, action: 'NONE (保持零合同)' });
  }

  for (let q = 1; q <= MAX_QUARTERS; q++) {
    if (state.pendingEvent) {
      const evt = state.pendingEvent;
      const choiceId = selectCommonEventChoice(evt, state.cashBalance);
      const res = applyAction(state, { type: 'RESOLVE_EVENT', choiceId });
      if (!res.ok) throw new Error(res.error);
      actionTrace.push({ quarter: q, action: `EVENT ${evt.id} -> ${choiceId}` });
    }
    const stepRes = stepQuarter(state);
    if (!stepRes.ok) throw new Error(stepRes.error);
    const qr = stepRes.quarterResult;
    actionTrace.push({
      quarter: q,
      action: `STEP Q${q}`,
      gpoAttained: `${qr.gpoAttainment['GPO-1'].achievedTier}/${qr.gpoAttainment['GPO-1'].contractedTier}, ${qr.gpoAttainment['GPO-2'].achievedTier}/${qr.gpoAttainment['GPO-2'].contractedTier}`,
      msoAttained: `MSO1:${qr.msoAttainment['MSO-1'].achievedTier}/${qr.msoAttainment['MSO-1'].contractedTier}`,
      asp: qr.effectiveAsp,
      clinicMargin: qr.avgClinicProfit,
      netRev: qr.netRevenue,
    });
  }

  return {
    strategyId,
    strategyName: STRATEGY_PRESETS[strategyId].name,
    seed,
    score: calculateScore(state),
    actionTrace,
    state,
  };
}
