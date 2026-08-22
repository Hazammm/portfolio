export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <h1
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(2rem, 6vw, 3.5rem)",
          margin: 0,
          color: "#111827",
        }}
      >
        Hazam Liaqat
      </h1>
      <p
        style={{
          marginTop: "16px",
          fontSize: "1.1rem",
          color: "#374151",
          maxWidth: "480px",
        }}
      >
        ML Engineer — building custom ML models that work on real, messy
        data and can actually be deployed.
      </p>
      <div
        style={{
          marginTop: "32px",
          width: "48px",
          height: "4px",
          backgroundColor: "#2563EB",
          borderRadius: "2px",
        }}
      />
      <p style={{ marginTop: "24px", fontSize: "0.85rem", color: "#9CA3AF" }}>
        Portfolio coming soon.
      </p>
    </main>
  );
}
