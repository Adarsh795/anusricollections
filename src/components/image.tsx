import type { ComponentProps } from "react";
export type ImageProps = Omit<
  ComponentProps<"img">,
  "src" | "alt" | "preload"
> & { src: string; alt: string; fill?: boolean; preload?: boolean };
export default function Image({
  src,
  alt,
  fill,
  preload,
  style,
  srcSet,
  loading,
  width = 800,
  height = 1000,
  ...props
}: ImageProps) {
  const variants =
    src.startsWith("/") && src.endsWith(".png")
      ? [480, 960, 1440]
          .map(
            (w) =>
              "/responsive" + encodeURI(src) + "." + w + ".webp " + w + "w",
          )
          .join(", ")
      : undefined;
  return (
    <img
      {...props}
      src={src}
      srcSet={srcSet ?? variants}
      alt={alt}
      width={width}
      height={height}
      loading={preload ? "eager" : (loading ?? "lazy")}
      decoding="async"
      fetchPriority={preload ? "high" : "auto"}
      style={
        fill
          ? {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              ...style,
            }
          : style
      }
      onError={({ currentTarget: img }) => {
        if (img.srcset) {
          img.removeAttribute("srcset");
          img.src = src;
        } else if (!img.src.endsWith("/product-image-unavailable.svg"))
          img.src = "/product-image-unavailable.svg";
      }}
    />
  );
}
