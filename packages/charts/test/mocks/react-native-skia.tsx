import type { ReactNode } from "react";

type AnyProps = Record<string, unknown>;

export function Canvas({ children, style, ...rest }: AnyProps & { children?: ReactNode }) {
  return (
    <div data-skia="canvas" data-pointer-events={rest.pointerEvents as string | undefined} style={style as object}>
      {children}
    </div>
  );
}

export function Group({ children, clip, opacity }: AnyProps & { children?: ReactNode }) {
  return (
    <div data-skia="group" data-clip={clip ? JSON.stringify(clip) : undefined} data-opacity={opacity as number | undefined}>
      {children}
    </div>
  );
}

export function Rect(props: AnyProps) {
  return (
    <div
      data-skia="rect"
      data-fill={props.color as string | undefined}
      data-style={props.style as string | undefined}
      data-width={props.width as number | undefined}
      data-height={props.height as number | undefined}
    />
  );
}

export function Path(props: AnyProps) {
  return (
    <div
      data-skia="path"
      data-path={props.path as string | undefined}
      data-fill={props.color as string | undefined}
      data-style={props.style as string | undefined}
      data-stroke-width={props.strokeWidth as number | undefined}
    />
  );
}

export function Circle(props: AnyProps) {
  return <div data-skia="circle" data-fill={props.color as string | undefined} data-style={props.style as string | undefined} />;
}

export function Line(props: AnyProps) {
  return <div data-skia="line" data-fill={props.color as string | undefined} />;
}

export function Text({ text, x, y, color, font }: AnyProps) {
  return (
    <span data-skia="text" data-x={x as number} data-y={y as number} data-fill={color as string | undefined} data-font={JSON.stringify(font)}>
      {text as string}
    </span>
  );
}

export function matchFont(input: { fontFamily?: string; fontSize?: number; fontWeight?: string }) {
  return {
    input,
    measureText: (text: string) => ({
      width: text.length * (input.fontSize ?? 11) * 0.6,
    }),
  };
}

export function rect(x: number, y: number, width: number, height: number) {
  return { x, y, width, height };
}

export const Skia = { gpu: { isAvailable: true } };
