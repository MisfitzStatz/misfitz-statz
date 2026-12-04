export default function DiscordPage() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100svh",
        overflow: "hidden",
        backgroundColor: "#0b0f19",
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <section
        aria-labelledby="maintenance-title"
        style={{
          position: "relative",
          display: "flex",
          minHeight: "max(620px, 100svh)",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          padding: "5rem 1.5rem",
          backgroundColor: "#0b0f19",
          backgroundImage:
            'linear-gradient(180deg, rgb(3 8 17 / 42%) 0%, rgb(3 8 17 / 58%) 55%, rgb(3 8 17 / 72%) 100%), url("/zeros_home.png")',
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 1,
            width: "min(100%, 920px)",
            textAlign: "center",
            textShadow: "0 2px 18px rgb(0 0 0 / 70%)",
          }}
        >
          <h1
            id="maintenance-title"
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "clamp(2.4rem, 7vw, 5.8rem)",
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
            }}
          >
             Bots are unavailable
          </h1>

          <p
            style={{
              margin: "1.25rem 0 0",
              color: "#7cff00",
              fontSize: "clamp(1.05rem, 3.5vw, 2.2rem)",
              fontWeight: 800,
              letterSpacing: "0.08em",
              lineHeight: 1.2,
              textTransform: "uppercase",
            }}
          >
            Bots haven been shutted down temporarrily.
          </p>

          <p
            style={{
              margin: "0 auto",
              maxWidth: "620px",
              color: "#e5e7eb",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              lineHeight: 1.7,
            }}
          >
            At the current state MisfitzStatz Bots has been disabled and shutted down to focus on website improvements
            <br />
            <br />
            Bots will be back in spring 2027.
          </p>
        </div>
      </section>
    </main>
  );
}
