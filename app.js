const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");
const input = document.getElementById("username");

// Fungsi render data user
function renderUser(data) {
  return `
    <img src="${data.avatar_url}" alt="Avatar">
    <h2>${data.name || "Nama tidak tersedia"}</h2>
    <p><strong>Username:</strong> ${data.login}</p>
    <p><strong>Public Repos:</strong> ${data.public_repos}</p>
    <p><strong>Followers:</strong> ${
      data.followers
    } | <strong>Following:</strong> ${data.following}</p>
    <a href="${data.html_url}" target="_blank">Kunjungi Profil</a>
  `;
}

// Fungsi handle pencarian
async function searchUser() {
  const username = input.value.trim();
  if (!username) {
    result.innerHTML = "<p>⚠️ Masukkan username terlebih dahulu.</p>";
    return;
  }

  result.innerHTML = "<p>⏳ Loading...</p>";

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error("❌ User tidak ditemukan");

    const data = await response.json();
    result.innerHTML = renderUser(data);
  } catch (err) {
    result.innerHTML = `<p style="color:red;">${err.message}</p>`;
  }
}

// Event klik tombol
searchBtn.addEventListener("click", searchUser);

// Event tekan Enter di input
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchUser();
  }
});
