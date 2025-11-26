// Configuration: how many products to show per page
const ITEMS_PER_PAGE = 4; // default value

// Dummy product data
const products = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Mouse" },
  { id: 3, name: "Keyboard" },
  { id: 4, name: "Monitor" },
  { id: 5, name: "Headphones" },
  { id: 6, name: "Webcam" },
  { id: 7, name: "Microphone" },
  { id: 8, name: "USB Hub" },
  { id: 9, name: "Speaker" },
  { id: 10, name: "Printer" }
];

let currentPage = 1;

function renderProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const itemsToShow = products.slice(start, end);

  itemsToShow.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.textContent = `${p.id}. ${p.name}`;
    productList.appendChild(div);
  });
}

function renderPagination() {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) {
      btn.disabled = true;
    }
    btn.addEventListener("click", () => {
      currentPage = i;
      renderProducts();
      renderPagination();
    });
    pagination.appendChild(btn);
  }
}

renderProducts();
renderPagination();
