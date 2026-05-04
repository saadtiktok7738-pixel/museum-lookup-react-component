import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Find related portraits</h1>
      <p>A research page for exploring related portraits and their origins.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Catalogue data still beats any search result.</small></p>
    </main>
  );
}
