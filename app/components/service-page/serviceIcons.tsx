import type { IconType } from "react-icons"
import { FaPersonRunning, FaUserDoctor } from "react-icons/fa6"
import { GiArmBandage, GiArmSling, GiBiceps, GiFootprint, GiKneeCap, GiLeg } from "react-icons/gi"
import { LuCalendarCheck, LuClipboardCheck, LuPill, LuTarget } from "react-icons/lu"

// Icons used in the round "iconSteps" blocks. Pages refer to them by name so the page data stays plain.
export const SERVICE_ICONS = {
  calendar: LuCalendarCheck,
  doctor: FaUserDoctor,
  plan: LuClipboardCheck,
  medicine: LuPill,
  target: LuTarget,
  knee: GiKneeCap,
  muscle: GiBiceps,
  runner: FaPersonRunning,
  foot: GiFootprint,
  leg: GiLeg,
  elbow: GiArmBandage,
  shoulder: GiArmSling,
} satisfies Record<string, IconType>

export type ServiceIconName = keyof typeof SERVICE_ICONS
