const variants = import.meta.glob("../images/*.webp", {
  eager: true,
  import: "default",
});

const sources = new Map();
for (const [file, url] of Object.entries(variants)) {
  const match = file.match(/\/([^/]+)-(\d+)\.webp$/);
  if (!match) continue;
  const [, name, width] = match;
  if (!sources.has(name)) sources.set(name, []);
  sources.get(name).push(`${url} ${width}w`);
}

export default function ProjectImage({ src, alt, sizes, ...props }) {
  const name = src.split("/").pop().replace(/\.[^.]+$/, "");
  const srcSet = sources.get(name)?.join(", ");

  return (
    <img
      {...props}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      src={src}
      alt={alt}
      decoding="async"
    />
  );
}
