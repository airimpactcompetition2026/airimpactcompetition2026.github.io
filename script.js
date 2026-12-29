// ====== ISI BAGIAN INI ======
// 1) Tempel URL web app Apps Script (berakhiran /exec) di antara tanda kutip.
const API_URL = "https://script.google.com/macros/s/AKfycbyCwG5N3P-n9FGbZfSly8YeBzkbu_nKdAVgDiotzzjnfO-RTLdfKm5LZYCC64RyY5fPPA/exec";
// 2) Kontak footer. Biarkan kosong kalau tidak dipakai.
const KONTAK_PANITIA = "";  // contoh format: "Nama - 08xx"
const INSTAGRAM = [];       // username tanpa @, contoh format: ["akun1", "akun2"]
// ============================

// CONTOH TEKS. Ganti dengan isian resmi tiap tim.
// solusi: maks. 30 karakter. deskripsi: 70-80 karakter.
const TIM = [
  { id:"tim-01", nama:"Setara Opus 5.5",
    solusi:"Uji Emisi Ojol",
    deskripsi:"Uji emisi kendaraan ojol yang tersambung ke aplikasi, ditandai badge hijau." },
  { id:"tim-02", nama:"Untukmu Maniez",
    solusi:"NapasWarga",
    deskripsi:"Plakat QR dan jemput sampah terjadwal agar warga gang sempit tak lagi membakar." },
  { id:"tim-03", nama:"Menang Mukbang Cikenti",
    solusi:"Strategi SEHAT",
    deskripsi:"Pelet sekam dan tungku bersih untuk mengurangi asap dari dapur usaha tahu." },
  { id:"tim-04", nama:"Jangan biarkan skripsi mengganggu bcc-mu",
    solusi:"Logistik Bernapas",
    deskripsi:"Gerakan mematikan mesin saat antre, demi udara bersih dan sopir yang sehat." },
  { id:"tim-05", nama:"pontoon",
    solusi:"RUMAH LEGA",
    deskripsi:"Aksi bersama warga untuk melindungi balita dari polusi udara di dalam rumah." },
  { id:"tim-06", nama:"GAMADA 27",
    solusi:"Xynergi",
    deskripsi:"Mengatur ulang alur logistik agar polusi udara di jalur angkutan barang turun." },
  { id:"tim-07", nama:"Yapyap",
    solusi:"Emisight",
    deskripsi:"Teknologi AI yang mendeteksi emisi kendaraan agar uji emisi lebih tepat sasaran." },
  { id:"tim-08", nama:"Teti Satu",
    solusi:"Lumbung Cacing",
    deskripsi:"Sampah organik rumah diolah dengan cacing menjadi kompos, bukan lagi dibakar." },
  { id:"tim-09", nama:"IIB",
    solusi:"#PilahBukanBakar",
    deskripsi:"Lomba antar-RT supaya warga memilah sampah dan berhenti membakarnya di rumah." },
  { id:"tim-10", nama:"ALGA-HUB",
    solusi:"ALGA-HUB",
    deskripsi:"Informasi tingkat polusi yang membantu kamu memilih cara berangkat lebih sehat." }
];

const $ = id => document.getElementById(id);
let dipilih = null, dilihat = null, mengirim = false, email = "";


function el(tag, cls, teks) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (teks) e.textContent = teks;
  return e;
}

const gambarTim = t => "images/" + t.id + ".jpg";

[...TIM].sort((a, b) => a.nama.localeCompare(b.nama, "id", { sensitivity: "base", numeric: true })).forEach(t => {
  const kartu = el("article", "kartu");
  kartu.dataset.id = t.id;

  const g = el("button", "gambar");
  g.type = "button";
  g.setAttribute("aria-label", "Perbesar visual " + t.nama);
  const img = el("img");
  img.alt = "Visual tim " + t.nama;
  img.loading = "lazy";
  img.onerror = () => { g.textContent = "Visual menyusul"; };
  img.src = gambarTim(t);
  g.appendChild(img);
  g.onclick = () => buka(t);

  const info = el("div", "info");
  const tombol = el("button", "btn", "Pilih");
  tombol.type = "button";
  tombol.setAttribute("aria-label", "Pilih " + t.solusi + " dari tim " + t.nama);
  tombol.onclick = () => pilih(t);
  info.append(el("p", "nama", t.solusi), el("p", "judul", t.deskripsi), el("p", "tim", "Tim " + t.nama), tombol);

  kartu.append(g, info);
  $("grid").appendChild(kartu);
});

function pilih(t) {
  dipilih = t;
  $("pilihan").textContent = t.solusi + " (tim " + t.nama + ")";
  document.querySelectorAll(".kartu").forEach(k => {
    const ya = k.dataset.id === t.id;
    k.classList.toggle("dipilih", ya);
    k.querySelector(".btn").textContent = ya ? "Dipilih ✓" : "Pilih";
  });
  $("pesan").textContent = "";
  $("bar").hidden = false;
}

function buka(t) {
  dilihat = t;
  $("lbImg").src = gambarTim(t);
  $("lbImg").alt = "Visual tim " + t.nama;
  $("lbNama").textContent = t.solusi + " (tim " + t.nama + ")";
  $("lightbox").showModal();
  aturZoom(false);
}
// Ketuk gambar: perbesar di titik yang diketuk, ketuk lagi: kembali
function aturZoom(besar, x = 0.5, y = 0.5) {
  const img = $("lbImg"), area = $("lbArea");
  img.classList.toggle("besar", besar);
  const lebar = area.clientWidth;
  img.style.width = besar ? Math.max(lebar * 1.5, Math.min(img.naturalWidth, lebar * 2.5)) + "px" : "";
  area.scrollLeft = besar ? x * img.offsetWidth - area.clientWidth / 2 : 0;
  area.scrollTop = besar ? y * img.offsetHeight - area.clientHeight / 2 : 0;
  $("zoom").textContent = besar ? "Perkecil −" : "Perbesar +";
}
$("lbImg").onclick = e => {
  const k = $("lbImg").getBoundingClientRect();
  aturZoom(!$("lbImg").classList.contains("besar"), (e.clientX - k.left) / k.width, (e.clientY - k.top) / k.height);
};
$("zoom").onclick = () => aturZoom(!$("lbImg").classList.contains("besar"));
$("tutup").onclick = () => $("lightbox").close();
$("lightbox").onclick = e => { if (e.target === $("lightbox")) $("lightbox").close(); };
$("lbPilih").onclick = () => {
  pilih(dilihat);
  $("lightbox").close();
};

// Langkah 1: email
$("gerbang").onsubmit = e => {
  e.preventDefault();
  const isi = $("email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(isi)) return $("pesanEmail").textContent = "Email tidak valid. Periksa kembali.";
  if (!$("setuju").checked) return $("pesanEmail").textContent = "Centang persetujuan penggunaan email.";
  email = isi;
  $("pesanEmail").textContent = "";
  $("emailDipakai").textContent = email;
  $("gerbang").hidden = true;
  $("voting").hidden = false;
  $("bar").hidden = !dipilih;
  window.scrollTo(0, 0);
};

$("ganti").onclick = () => {
  if (mengirim) return;
  $("voting").hidden = true;
  $("bar").hidden = true;
  $("pesan").textContent = "";
  $("gerbang").hidden = false;
  $("email").focus();
};

const tunggu = ms => new Promise(r => setTimeout(r, ms));

async function kirimKeServer(data) {
  const batal = new AbortController();
  const timer = setTimeout(() => batal.abort(), 30000);
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
      signal: batal.signal
    });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Langkah 2: kirim suara
$("kirim").onclick = async () => {
  if (mengirim || !dipilih) return;
  if (!API_URL) return $("pesan").textContent = "Web belum tersambung ke penyimpanan suara.";

  const tim = dipilih;
  const data = { email, id_tim: tim.id, kolom_tambahan: $("hp").value };
  mengirim = true;
  $("kirim").disabled = true;
  $("kirim").textContent = "Mengirim...";
  $("pesan").textContent = "";

  let hasil = null, pernahGagal = false;
  for (let i = 0; i < 3; i++) {
    try {
      hasil = await kirimKeServer(data);
      if (hasil.code !== "sibuk") break;
    } catch (err) {
      pernahGagal = true;
      hasil = null;
    }
    if (i < 2) await tunggu(1500 * (i + 1) + Math.random() * 1500);
  }

  mengirim = false;
  $("kirim").textContent = "Kirim suara";
  $("kirim").disabled = false;

  if (!hasil) return $("pesan").textContent = "Koneksi bermasalah. Coba kirim lagi; jika muncul pesan email sudah dipakai, suaramu sudah tercatat.";
  if (hasil.ok) return selesai("Terima kasih, suaramu untuk " + tim.solusi + " sudah tercatat.");
  if (hasil.code === "duplikat" && pernahGagal) return selesai("Email ini sudah tercatat memberikan suara.");
  $("pesan").textContent = hasil.message || "Suara gagal dikirim. Coba lagi.";
};

function selesai(teks) {
  $("voting").hidden = true;
  $("bar").hidden = true;
  $("selesai").textContent = teks;
  $("selesai").hidden = false;
  window.scrollTo(0, 0);
}

// Keterangan di atas halaman. Penentu sah tidaknya suara tetap jam server.
(function () {
  const now = Date.now();
  let teks = "";
  if (now < Date.parse("2027-01-02T00:01:00+07:00")) teks = "Voting belum dibuka. Dibuka 2 Januari 2027.";
  else if (now >= Date.parse("2027-01-07T00:00:00+07:00")) teks = "Voting sudah ditutup. Terima kasih atas partisipasimu.";
  if (teks) { $("status").textContent = teks; $("status").hidden = false; }
})();

$("logo").onerror = () => { $("logo").hidden = true; $("logoTeks").hidden = false; };
if ($("logo").complete && !$("logo").naturalWidth) $("logo").onerror();

(function () {
  const k = $("kontak");
  if (KONTAK_PANITIA) k.append("Kontak panitia: " + KONTAK_PANITIA + " ");
  INSTAGRAM.forEach(u => {
    const a = el("a", "", "@" + u);
    a.href = "https://instagram.com/" + encodeURIComponent(u);
    a.target = "_blank";
    a.rel = "noopener";
    k.append(" ", a);
  });
})();
