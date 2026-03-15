import type { InspectionTemplate } from "./types"

export const templates: InspectionTemplate[] = [
  {
    id: "daily",
    name: "日常点検",
    description: "設備の日常点検チェックリスト",
    icon: "🔧",
    items: [
      { id: "d1", label: "異音・異臭の確認", type: "okng", value: null },
      { id: "d2", label: "油圧計の値 (MPa)", type: "number", value: null, min: 0.5, max: 1.5 },
      { id: "d3", label: "安全カバーの確認", type: "check", value: null },
      { id: "d4", label: "始業前清掃の実施", type: "check", value: null },
      { id: "d5", label: "潤滑油の残量", type: "okng", value: null },
    ],
  },
  {
    id: "5s",
    name: "5S点検",
    description: "整理・整頓・清掃・清潔・躾の確認",
    icon: "✨",
    items: [
      { id: "s1", label: "不要物の有無", type: "okng", value: null },
      { id: "s2", label: "工具の定位置管理", type: "okng", value: null },
      { id: "s3", label: "床面の清掃状態", type: "okng", value: null },
      { id: "s4", label: "掲示物の最新化", type: "check", value: null },
      { id: "s5", label: "作業者の身だしなみ", type: "okng", value: null },
    ],
  },
  {
    id: "equipment",
    name: "設備点検",
    description: "月次設備点検チェックリスト",
    icon: "⚙️",
    items: [
      { id: "e1", label: "モーター温度 (℃)", type: "number", value: null, min: 20, max: 80 },
      { id: "e2", label: "ベルトの張り具合", type: "okng", value: null },
      { id: "e3", label: "配線の損傷確認", type: "okng", value: null },
      { id: "e4", label: "非常停止ボタンの動作", type: "check", value: null },
      { id: "e5", label: "振動レベル (mm/s)", type: "number", value: null, min: 0, max: 10 },
      { id: "e6", label: "フィルター清掃", type: "check", value: null },
    ],
  },
]
