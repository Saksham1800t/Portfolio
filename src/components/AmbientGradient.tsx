export function AmbientGradient() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span
        className="ambient-blob"
        style={{
          width: "58vw",
          height: "58vw",
          top: "-16%",
          left: "-12%",
          background: "oklch(0.5 0.2 27 / 65%)",
          animation: "drift-a 17s ease-in-out infinite",
        }}
      />
      <span
        className="ambient-blob"
        style={{
          width: "48vw",
          height: "48vw",
          bottom: "-20%",
          right: "-10%",
          background: "oklch(0.32 0.17 22 / 60%)",
          animation: "drift-b 21s ease-in-out infinite",
        }}
      />
      <span
        className="ambient-blob"
        style={{
          width: "38vw",
          height: "38vw",
          top: "28%",
          left: "32%",
          background: "oklch(0.22 0.1 18 / 55%)",
          animation: "drift-c 25s ease-in-out infinite",
        }}
      />
      <div className="curtain-texture" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 20%, transparent 30%, var(--background) 95%)",
        }}
      />
    </div>
  );
}
