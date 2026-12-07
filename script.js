document.addEventListener("DOMContentLoaded", () => {
  // Checklist keamanan pada halaman Perlindungan
  const checks = [...document.querySelectorAll("#securityChecklist input")];
  const progress = document.getElementById("checkProgress");
  const count = document.getElementById("checkCount");
  function updateChecklist() {
    if (!progress || !count) return;
    const done = checks.filter(item => item.checked).length;
    const percent = Math.round((done / checks.length) * 100);
    progress.style.width = percent + "%";
    progress.textContent = percent + "%";
    count.textContent = `${done} dari ${checks.length} kebiasaan dilakukan`;
  }
  checks.forEach(item => item.addEventListener("change", updateChecklist));
  updateChecklist();

  // Pemeriksa kekuatan kata sandi sederhana
  const password = document.getElementById("passwordInput");
  const bar = document.getElementById("passwordBar");
  const level = document.getElementById("passwordLevel");
  const scoreText = document.getElementById("passwordScore");
  const tips = document.querySelectorAll("#passwordTips li");
  function checkPassword(value) {
    if (!password || !bar || !level || !scoreText) return;
    const rules = [
      value.length >= 12,
      /[a-z]/.test(value) && /[A-Z]/.test(value),
      /[0-9]/.test(value),
      /[^A-Za-z0-9]/.test(value),
      value.length > 0 && !/(password|qwerty|123456|admin)/i.test(value)
    ];
    const score = rules.filter(Boolean).length;
    rules.forEach((ok, i) => tips[i]?.classList.toggle("done", ok));
    bar.style.width = (score * 20) + "%";
    scoreText.textContent = `${score}/5 kriteria`;
    const labels = ["Belum diperiksa", "Sangat lemah", "Lemah", "Cukup", "Kuat", "Sangat kuat"];
    level.textContent = value ? labels[score] : labels[0];
  }
  password?.addEventListener("input", e => checkPassword(e.target.value));
  document.getElementById("togglePassword")?.addEventListener("click", () => {
    const isPassword = password.type === "password";
    password.type = isPassword ? "text" : "password";
    document.querySelector("#togglePassword i").className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
  });

  // Formulir demo: validasi dilakukan di browser, tanpa pengiriman ke server
  document.getElementById("contactForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const alert = document.getElementById("formAlert");
    alert.innerHTML = `<div class="alert alert-success mb-0">Terima kasih, ${escapeHtml(name)}! Pesan demo berhasil divalidasi.</div>`;
    event.target.reset();
  });
});
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
