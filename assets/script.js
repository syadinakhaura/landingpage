// === Toggle Menu Mobile ===
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navbar ul");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// === Contact Form Validation ===
const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Harap isi semua field!");
    } else if (!email.includes("@")) {
      alert("Email tidak valid!");
    } else {
      alert("Terima kasih, pesan Anda telah terkirim!");
      form.reset();
    }
  });
}

// === Dummy Add to Cart (Product Page) ===
const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Produk berhasil ditambahkan ke keranjang!");
  });
});

// === Data Produk Dummy (bisa diganti sesuai kebutuhan) ===
const products = [
  {
    id: 1,
    name: "Nacific Serum",
    price: 129000,
    image: "assets/images/Nacificserum.jpg",
    description: "Serum wajah dengan kandungan alami untuk melembapkan dan mencerahkan kulit."
  },
  {
    id: 2,
    name: "Wardah Lip Tint",
    price: 59000,
    image: "assets/images/wardah.jpg",
    description: "Lip tint tahan lama dengan warna natural yang cocok untuk sehari-hari."
  },
  {
    id: 3,
    name: "Skintific Cushion",
    price: 169000,
    image: "assets/images/cushion2.jpg",
    description: "Cushion dengan coverage medium-full, hasil natural dan tidak cakey."
  }
];
