import Image from "next/image";

function isNextImageHost(src) {
  try {
    const { hostname } = new URL(src);
    return (
      hostname === "res.cloudinary.com" ||
      hostname === "images.unsplash.com"
    );
  } catch {
    return false;
  }
}

export default function StoreImage({
  src,
  alt,
  className = "",
  sizes,
  priority = false,
  fill = false,
}) {
  if (!src) return null;

  if (isNextImageHost(src)) {
    return (
      <Image
        src={src}
        alt={alt || ""}
        fill={fill}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }

  // Any other URL (pasted links, unknown CDNs) — render a plain img tag.
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src}
      alt={alt || ""}
      className={fill ? `absolute inset-0 h-full w-full ${className}` : className}
    />
  );
}
