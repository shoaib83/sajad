 // app/page.js (Next.js 15)

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, red, green, blue)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <h1 style={{ fontSize: "60px", fontWeight: "bold" }}>
        Welcome to SHOAIB World
      </h1>

      <p style={{ fontSize: "20px", marginTop: "10px" }}>
        This is a simple Next.js 15 project with 3-color theme.
      </p>

      <div style={{ marginTop: "30px" }}>
        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "none",
            width: "200px",
            marginRight: "10px"
          }}
        />
        <button
          style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            background: "white",
            color: "black",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
}
