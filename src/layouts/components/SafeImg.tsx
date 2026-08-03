import { useState } from "react";

const FALLBACK =
  'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect fill="%23002a4d" width="400" height="280"/><text fill="%2340E0D0" x="200" y="140" text-anchor="middle" font-family="sans-serif" font-size="14">Image not available</text></svg>';

export default function SafeImg({
  src,
  alt,
  className,
  style,
  loading,
}: {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: "lazy" | "eager";
}) {
  const [cur, setCur] = useState(src);
  return (
    <img
      src={cur}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      onError={() => {
        if (cur !== FALLBACK) setCur(FALLBACK);
      }}
    />
  );
}
