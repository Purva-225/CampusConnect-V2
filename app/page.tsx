import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.5rem", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#22c55e" }}>CampusConnect v2</h1>
      <p style={{ color: "#888" }}>AI-Powered Placement Companion</p>
      <Show when="signed-out">
        <div style={{ display: "flex", gap: "1rem" }}>
          <SignInButton mode="modal">
            <button style={{ padding: "0.6rem 1.4rem", borderRadius: "8px", background: "#22c55e", color: "#fff", border: "none", cursor: "pointer", fontSize: "1rem" }}>Sign In</button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button style={{ padding: "0.6rem 1.4rem", borderRadius: "8px", background: "transparent", color: "#22c55e", border: "1px solid #22c55e", cursor: "pointer", fontSize: "1rem" }}>Sign Up</button>
          </SignUpButton>
        </div>
      </Show>
      <Show when="signed-in">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span>You&apos;re logged in! 🎉</span>
          <UserButton />
        </div>
      </Show>
    </main>
  );
}