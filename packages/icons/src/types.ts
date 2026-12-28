import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & {
  /** Pixel size for both width and height. @default 24 */
  size?: number | string;
};

export type IconComponent = ForwardRefExoticComponent<
  IconProps & RefAttributes<SVGSVGElement>
>;
