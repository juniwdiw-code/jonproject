/* ============ EDIT BAGIAN INI SAJA ============ */
      const CONFIG = {
        judul: "Joni's Project",

        // "warna" (opsional) mewarnai label bab, contoh: warna: "#e60012"
        projek: [
          {
            judul: "Website Kelas IPA",
            deskripsi: "Ide website pertama yang saya pikirkan",
            url: "https://kelasipa-angkatan4.vercel.app/",
          },
          {
            judul: "Photobooth Jarak Jauh",
            deskripsi: "Terinspirasi dari suatu reels ig yang menurutku bagus",
            url: "https://mixephotoboth.vercel.app/",
          },
          {
            judul: "Sistem Tiket Bioskop",
            deskripsi: "Tugas Praktikum",
            url: "https://mixe-bioskop.vercel.app/",
          },

          {
            judul: "Public Speaker Trainer",
            deskripsi: "Saya buat untuk belajar public speaking",
            url: "https://pstrainer-bymixe.vercel.app/",
          },
        ],

        sosmed: [
          {
            nama: "Instagram",
            handle: "@uyy.jon1",
            url: "https://www.instagram.com/uyy.jon1?jplx=MWJxaTQ4NGJmMnE3aQ==",
          },
          {
            nama: "TikTok",
            handle: "@joniii0",
            url: "https://www.tiktok.com/@jonic719?_r=1&_t=ZS-9C0XRgJS230",
          },
          {
            nama: "GitHub",
            handle: "juniwdiw-code",
            url: "https://github.com/juniwdiw-code",
          },
          {
            nama: "WhatsApp",
            handle: "Chat saya",
            url: "https://wa.me/6285393980374",
          },

          // {
          //   nama: "contoh",
          //   handle: "contoh",
          //   url: "https://contoh",
          // },
        ],
      };
      /* ============================================== */

      const $ = (id) => document.getElementById(id);
      const esc = (s) =>
        String(s).replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        );
      const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : "#");
      const safeColor = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "");

      document.title = CONFIG.judul;
      $("judul").textContent = CONFIG.judul;

      $("projects").innerHTML = CONFIG.projek
        .map(
          (p, i) => `
  <li>
    <a class="item" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener noreferrer"${safeColor(p.warna) ? ` style="--badge:${safeColor(p.warna)}"` : ""}>
      <div class="ch" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
      <div class="main">
        <span class="title">${esc(p.judul)}</span>
        <span class="desc">${esc(p.deskripsi)}</span>
      </div>
      <div class="go" aria-hidden="true">GO!</div>
    </a>
  </li>`,
        )
        .join("");

      $("socials").innerHTML = CONFIG.sosmed
        .map(
          (s) => `
  <a class="social" href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">
    <b>${esc(s.nama)}</b><span>${esc(s.handle || "")}</span>
  </a>`,
        )
        .join("");

      $("themeBtn").addEventListener("click", () => {
        const root = document.documentElement;
        const dark = root.dataset.theme
          ? root.dataset.theme === "dark"
          : matchMedia("(prefers-color-scheme: dark)").matches;
        root.dataset.theme = dark ? "light" : "dark";
      });