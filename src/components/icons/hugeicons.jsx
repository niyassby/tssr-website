import { HugeiconsIcon } from "@hugeicons/react";
import * as icons from "@hugeicons/core-free-icons";

// Drop-in replacements for the deprecated `hugeicons-react` components (same names, same props:
// size, color, strokeWidth, className, …), built on the official @hugeicons/react package.
const make = (icon, name) => {
  const Icon = (props) => <HugeiconsIcon icon={icon} {...props} />;
  Icon.displayName = name;
  return Icon;
};

export const Call02Icon = make(icons.Call02Icon, "Call02Icon");
export const CancelCircleIcon = make(icons.CancelCircleIcon, "CancelCircleIcon");
export const Certificate01Icon = make(icons.Certificate01Icon, "Certificate01Icon");
export const CheckmarkCircle02Icon = make(icons.CheckmarkCircle02Icon, "CheckmarkCircle02Icon");
export const Clock01Icon = make(icons.Clock01Icon, "Clock01Icon");
export const DiplomaIcon = make(icons.DiplomaIcon, "DiplomaIcon");
export const Download04Icon = make(icons.Download04Icon, "Download04Icon");
export const GlobalIcon = make(icons.GlobalIcon, "GlobalIcon");
export const GoogleDocIcon = make(icons.GoogleDocIcon, "GoogleDocIcon");
export const HoldLocked01Icon = make(icons.HoldLocked01Icon, "HoldLocked01Icon");
export const Location01Icon = make(icons.Location01Icon, "Location01Icon");
export const Mail01Icon = make(icons.Mail01Icon, "Mail01Icon");
export const Menu02Icon = make(icons.Menu02Icon, "Menu02Icon");
export const Mortarboard01Icon = make(icons.Mortarboard01Icon, "Mortarboard01Icon");
export const Notification01Icon = make(icons.Notification01Icon, "Notification01Icon");
export const Rocket01Icon = make(icons.Rocket01Icon, "Rocket01Icon");
export const VisionIcon = make(icons.VisionIcon, "VisionIcon");
