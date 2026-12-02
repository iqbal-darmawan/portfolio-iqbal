// "ID" monogram rendered with plain JSX for next/og ImageResponse (icons & OG image).
export const brandGradient = "linear-gradient(135deg, #CB6040 0%, #FD8B51 55%, #257180 100%)";

export function BrandMark({ size }: { size: number }) {
  const u = size / 64; // design grid is 64×64, same as src/app/icon.svg
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 16 * u,
        background: brandGradient,
        display: "flex",
        position: "relative",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" style={{ position: "absolute", top: 0, left: 0 }}>
        <rect x="13" y="16" width="8" height="32" rx="2" fill="#fff" />
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M26 16h10c9.4 0 16 6.6 16 16s-6.6 16-16 16H26zm8 7v18h2c5 0 8.5-3.6 8.5-9S41 23 36 23z"
        />
      </svg>
    </div>
  );
}
