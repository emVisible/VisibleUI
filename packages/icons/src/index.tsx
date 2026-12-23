import { forwardRef } from "react";
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";
import {
  Accessibility as LucideAccessibility,
  ArrowRight as LucideArrowRight,
  BookOpen as LucideBookOpen,
  Box as LucideBox,
  Braces as LucideBraces,
  Check as LucideCheck,
  ChevronDown as LucideChevronDown,
  ChevronLeft as LucideChevronLeft,
  ChevronRight as LucideChevronRight,
  ChevronUp as LucideChevronUp,
  CircleAlert as LucideCircleAlert,
  CircleCheck as LucideCircleCheck,
  CircleDot as LucideCircleDot,
  CircleHelp as LucideCircleHelp,
  CircleX as LucideCircleX,
  Code as LucideCode,
  Command as LucideCommand,
  Component as LucideComponent,
  Contrast as LucideContrast,
  Copy as LucideCopy,
  Droplet as LucideDroplet,
  Ellipsis as LucideEllipsis,
  EllipsisVertical as LucideEllipsisVertical,
  ExternalLink as LucideExternalLink,
  Eye as LucideEye,
  EyeOff as LucideEyeOff,
  Feather as LucideFeather,
  FileText as LucideFileText,
  Focus as LucideFocus,
  Info as LucideInfo,
  Keyboard as LucideKeyboard,
  Layers as LucideLayers,
  LayoutGrid as LucideLayoutGrid,
  Lightbulb as LucideLightbulb,
  LoaderCircle as LucideLoaderCircle,
  Menu as LucideMenu,
  Minus as LucideMinus,
  Monitor as LucideMonitor,
  Moon as LucideMoon,
  MousePointer2 as LucideMousePointer2,
  Palette as LucidePalette,
  PanelLeft as LucidePanelLeft,
  PanelLeftOpen as LucidePanelLeftOpen,
  Pencil as LucidePencil,
  Plus as LucidePlus,
  RotateCcw as LucideRotateCcw,
  Ruler as LucideRuler,
  Search as LucideSearch,
  Settings as LucideSettings,
  SlidersHorizontal as LucideSlidersHorizontal,
  Smartphone as LucideSmartphone,
  Sparkles as LucideSparkles,
  Square as LucideSquare,
  Sun as LucideSun,
  Terminal as LucideTerminal,
  Trash2 as LucideTrash2,
  TriangleAlert as LucideTriangleAlert,
  Type as LucideType,
  X as LucideX,
} from "lucide-react";

/**
 * @visible-ui/icons
 *
 * Curated icons on a 24px grid (1.75–2px stroke, currentColor) plus the
 * VisibleUI brand mark. Icons are decorative by default (aria-hidden);
 * pass `aria-label` to expose them to assistive technology.
 */

export type IconProps = SVGProps<SVGSVGElement> & {
  /** Pixel size for both width and height. @default 24 */
  size?: number | string;
};

export interface VisibleMarkProps extends IconProps {
  /** Fill for the i-dot; defaults to currentColor. Use the accent token for the two-tone mark. */
  dotColor?: string;
}

export type IconComponent = ForwardRefExoticComponent<
  IconProps & RefAttributes<SVGSVGElement>
>;

const asIcon = (icon: unknown) => icon as IconComponent;

export const Accessibility = asIcon(LucideAccessibility);
export const ArrowRight = asIcon(LucideArrowRight);
export const BookOpen = asIcon(LucideBookOpen);
export const Box = asIcon(LucideBox);
export const Braces = asIcon(LucideBraces);
export const Check = asIcon(LucideCheck);
export const ChevronDown = asIcon(LucideChevronDown);
export const ChevronLeft = asIcon(LucideChevronLeft);
export const ChevronRight = asIcon(LucideChevronRight);
export const ChevronUp = asIcon(LucideChevronUp);
export const CircleAlert = asIcon(LucideCircleAlert);
export const CircleCheck = asIcon(LucideCircleCheck);
export const CircleDot = asIcon(LucideCircleDot);
export const CircleHelp = asIcon(LucideCircleHelp);
export const CircleX = asIcon(LucideCircleX);
export const Code = asIcon(LucideCode);
export const Command = asIcon(LucideCommand);
export const Component = asIcon(LucideComponent);
export const Contrast = asIcon(LucideContrast);
export const Copy = asIcon(LucideCopy);
export const Droplet = asIcon(LucideDroplet);
export const Ellipsis = asIcon(LucideEllipsis);
export const EllipsisVertical = asIcon(LucideEllipsisVertical);
export const ExternalLink = asIcon(LucideExternalLink);
export const Eye = asIcon(LucideEye);
export const EyeOff = asIcon(LucideEyeOff);
export const Feather = asIcon(LucideFeather);
export const FileText = asIcon(LucideFileText);
export const Focus = asIcon(LucideFocus);
export const Info = asIcon(LucideInfo);
export const Keyboard = asIcon(LucideKeyboard);
export const Layers = asIcon(LucideLayers);
export const LayoutGrid = asIcon(LucideLayoutGrid);
export const Lightbulb = asIcon(LucideLightbulb);
export const LoaderCircle = asIcon(LucideLoaderCircle);
export const Menu = asIcon(LucideMenu);
export const Minus = asIcon(LucideMinus);
export const Monitor = asIcon(LucideMonitor);
export const Moon = asIcon(LucideMoon);
export const MousePointer2 = asIcon(LucideMousePointer2);
export const Palette = asIcon(LucidePalette);
export const PanelLeft = asIcon(LucidePanelLeft);
export const PanelLeftOpen = asIcon(LucidePanelLeftOpen);
export const Pencil = asIcon(LucidePencil);
export const Plus = asIcon(LucidePlus);
export const RotateCcw = asIcon(LucideRotateCcw);
export const Ruler = asIcon(LucideRuler);
export const Search = asIcon(LucideSearch);
export const Settings = asIcon(LucideSettings);
export const SlidersHorizontal = asIcon(LucideSlidersHorizontal);
export const Smartphone = asIcon(LucideSmartphone);
export const Sparkles = asIcon(LucideSparkles);
export const Square = asIcon(LucideSquare);
export const Sun = asIcon(LucideSun);
export const Terminal = asIcon(LucideTerminal);
export const Trash2 = asIcon(LucideTrash2);
export const TriangleAlert = asIcon(LucideTriangleAlert);
export const Type = asIcon(LucideType);
export const X = asIcon(LucideX);

/**
 * VisibleUI brand mark — "Vi": a sharp geometric V whose right arm carries the
 * dot of an i above it. Read as the first two letters of "Visible", with the
 * floating dot as the one visible point of light (optionally tinted with
 * `dotColor`). A pure glyph (no container), inherits `currentColor`;
 * decorative by default like the other icons.
 *
 * Geometry (24px grid): V `M4.4 6.5 11.7 19.6 19 6.5` at 2.5 stroke (butt ends,
 * miter join) + dot at (19, 3.2) r 1.55.
 */
export const VisibleMark = forwardRef<SVGSVGElement, VisibleMarkProps>(function VisibleMark(
  { size = 24, width, height, strokeWidth = 2.5, dotColor, ...props },
  ref
) {
  const w = width ?? size;
  const h = height ?? size;
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={w}
      height={h}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden={props["aria-label"] || props["aria-labelledby"] ? undefined : true}
      {...props}
    >
      <path d="M4.4 6.5 11.7 19.6 19 6.5" />
      <circle cx="19" cy="3.2" r="1.55" fill={dotColor ?? "currentColor"} stroke="none" />
    </svg>
  );
});
