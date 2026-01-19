// Smooth scrolling untuk navigasi
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// Form submission handling
document.getElementById("order-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil data dari form
  const formData = new FormData(this);
  const name = this.querySelector('input[type="text"]').value;
  const product = this.querySelector("select").value;

  // Simulasi pengiriman pesanan
  alert(
    `Terima kasih ${name}! Pesanan untuk ${product} telah diterima. Kami akan menghubungi Anda segera.`,
  );

  // Reset form
  this.reset();
});

// Sticky header
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
  } else {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
  }
});
