export type DemoStep = "select" | "checklist" | "photo" | "review" | "report"

type CheckItemBase = {
  id: string
  label: string
  comment?: string
}

export type CheckItemCheck = CheckItemBase & {
  type: "check"
  value: boolean | null
}

export type CheckItemNumber = CheckItemBase & {
  type: "number"
  value: number | null
  min?: number
  max?: number
}

export type CheckItemOkNg = CheckItemBase & {
  type: "okng"
  value: "ok" | "ng" | null
}

export type CheckItem = CheckItemCheck | CheckItemNumber | CheckItemOkNg

export type InspectionTemplate = {
  id: string
  name: string
  description: string
  icon: string
  items: CheckItem[]
}
