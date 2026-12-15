import type { WritingItem } from "@/lib/types";

const GH = "https://github.com/Janga786";

/** Public reports and records. None of these is peer reviewed. */
export const writing: WritingItem[] = [
  {
    slug: "arm-session-records",
    title: "Inspection arm: session records",
    typeLabel: "Run records",
    summary:
      "Session records, per-run tables and analysis for the arm's hardware sessions, including the 21 Nov 2026 session behind the 2.0 mm and 4.8 mm figures. The raw 200 Hz logs are kept privately.",
    status: "Public records",
    link: `${GH}/rebot-crack-vision/tree/main/evidence/operator`,
    dateLabel: "2026",
  },
  {
    slug: "k1-navila-final-results",
    title: "K1 navigation: full 1,077-episode benchmark results",
    typeLabel: "Benchmark report",
    summary:
      "The simulation result with its full denominator, navigation metrics, a breakdown of failures and notes on where each number comes from.",
    status: "Public report",
    link: `${GH}/k1-navila-research/blob/main/FINAL_RESULTS_full1077.md`,
    dateLabel: "2026",
  },
  {
    slug: "k1-ablation-preregistration",
    title: "K1 navigation: ablation preregistration",
    typeLabel: "Preregistration",
    summary:
      "The analysis plan for the 2,400-episode ablation, committed before launch, with the amendment that replaced the paired test.",
    status: "Public record",
    link: `${GH}/k1-navila-research/blob/main/receipts/PRE_REGISTRATION.md`,
    dateLabel: "2026",
  },
  {
    slug: "k1-ablation-analysis",
    title: "K1 navigation: ablation analysis",
    typeLabel: "Analysis",
    summary:
      "Generated from the per-episode records: every contrast with its interval, the smallest difference the design could detect, and the camera-height trend test.",
    status: "Public analysis",
    link: `${GH}/k1-navila-research/blob/main/receipts/analysis/ANALYSIS.md`,
    dateLabel: "2026",
  },
  {
    slug: "k1-robustness-notes",
    title: "K1 navigation: robustness notes",
    typeLabel: "Analysis",
    summary:
      "How far two identically configured runs agree, the unequal time-outs between conditions, and reaching the goal against stopping at it.",
    status: "Public analysis",
    link: `${GH}/k1-navila-research/blob/main/receipts/analysis/ROBUSTNESS.md`,
    dateLabel: "2026",
  },
  {
    slug: "k1-evidence-ledger",
    title: "K1 navigation: evidence ledger",
    typeLabel: "Evidence audit",
    summary:
      "A claim-by-claim check of the K1 project: which values the committed data supports, which rest on documents only, and which raw logs are missing.",
    status: "Public audit",
    link: `${GH}/k1-navila-research/blob/main/EVIDENCE.md`,
    dateLabel: "2026",
  },
  {
    slug: "xembench-phase-b",
    title: "xembench: baseline campaign report",
    typeLabel: "Report",
    summary: "Methods and results for the 6,550-episode baseline evaluation across two simulated robot bodies.",
    status: "Public report",
    link: `${GH}/xembench/blob/master/reports/phase_b_campaign_report.md`,
    dateLabel: "2026",
  },
  {
    slug: "kuka-kinematics",
    title: "KUKA KR 6 kinematics: derivations and checks",
    typeLabel: "Documentation",
    summary:
      "Derivations, validation tables and figures for forward and inverse kinematics, the Jacobian, trajectories and the URDF cross-check.",
    status: "Public documentation",
    link: `${GH}/kuka-kr6-kinematics#readme`,
    dateLabel: "2026",
  },
  {
    slug: "lidar-motion-pipeline",
    title: "Point-cloud size and rotation pipeline",
    typeLabel: "Documentation",
    summary: "How the pipeline measures size, estimates orientation with PCA, gates motion and recovers rotation with ICP.",
    status: "Public documentation",
    link: `${GH}/lidar-pointcloud-motion-pipeline#readme`,
    dateLabel: "2024",
  },
  {
    slug: "baxter-troubleshooting",
    title: "Baxter troubleshooting guide",
    typeLabel: "Field guide",
    summary:
      "Fixes for boot, networking, SDK and hardware problems on Baxter, written while reviving two Rethink robots with no vendor support.",
    status: "Public guide",
    link: `${GH}/Baxter-Troubleshooting`,
    dateLabel: "2025",
  },
];
