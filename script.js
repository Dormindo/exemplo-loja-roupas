"use strict";

/*
  Loja demonstrativa de portfólio.
  Todos os produtos, preços e o número de WhatsApp são fictícios.
*/
const WHATSAPP_NUMBER = "5500000000000";

const categoryLabels = {
  camisetas: "Camisetas",
  calcas: "Calças",
  vestidos: "Vestidos",
  moletons: "Moletons",
};

const products = [
  {
    id: "camiseta-areia",
    name: "Camiseta Areia",
    category: "camisetas",
    description: "Modelagem reta e gola redonda em tom neutro.",
    price: 69.9,
    sizes: ["P", "M", "G", "GG"],
    color: "#d9a05b",
    visualBg: "#f3d7ae",
    visualSoft: "#fff1dc",
    badge: "Essencial",
  },
  {
    id: "camiseta-verde",
    name: "Camiseta Verde Folha",
    category: "camisetas",
    description: "Peça leve para compor looks casuais do dia a dia.",
    price: 74.9,
    sizes: ["P", "M", "G"],
    color: "#4f7d5a",
    visualBg: "#cfe3d2",
    visualSoft: "#edf6ee",
    badge: "Novo",
  },
  {
    id: "camiseta-azul",
    name: "Camiseta Azul Céu",
    category: "camisetas",
    description: "Cor suave, caimento confortável e acabamento simples.",
    price: 64.9,
    sizes: ["M", "G", "GG"],
    color: "#6d9fc5",
    visualBg: "#d4e7f5",
    visualSoft: "#eef7fd",
    badge: "Promo fictícia",
  },
  {
    id: "calca-terracota",
    name: "Calça Terracota",
    category: "calcas",
    description: "Cintura alta e perna reta em cor quente e marcante.",
    price: 149.9,
    sizes: ["P", "M", "G"],
    color: "#b85c48",
    visualBg: "#f0c9bd",
    visualSoft: "#fdeee9",
    badge: "Destaque",
  },
  {
    id: "calca-azul",
    name: "Calça Azul Profundo",
    category: "calcas",
    description: "Clássica e versátil, pensada para várias combinações.",
    price: 159.9,
    sizes: ["M", "G", "GG"],
    color: "#405d8a",
    visualBg: "#cbd9ec",
    visualSoft: "#edf2fa",
    badge: "Essencial",
  },
  {
    id: "calca-bege",
    name: "Calça Bege Urbano",
    category: "calcas",
    description: "Tom claro e modelagem ampla para um visual relaxado.",
    price: 139.9,
    sizes: ["P", "M", "G", "GG"],
    color: "#c8ad83",
    visualBg: "#eadfc9",
    visualSoft: "#faf4e8",
    badge: "Novo",
  },
  {
    id: "vestido-coral",
    name: "Vestido Coral",
    category: "vestidos",
    description: "Saia fluida e cintura marcada em uma cor vibrante.",
    price: 189.9,
    sizes: ["P", "M", "G"],
    color: "#e07856",
    visualBg: "#f6cdbd",
    visualSoft: "#fff0e9",
    badge: "Coleção fictícia",
  },
  {
    id: "vestido-lilas",
    name: "Vestido Lilás",
    category: "vestidos",
    description: "Silhueta delicada com movimento e cor suave.",
    price: 199.9,
    sizes: ["P", "M"],
    color: "#9b7ebd",
    visualBg: "#ded1f2",
    visualSoft: "#f4eefc",
    badge: "Novo",
  },
  {
    id: "vestido-verde",
    name: "Vestido Verde Jardim",
    category: "vestidos",
    description: "Peça única para ocasiões casuais ou mais arrumadas.",
    price: 179.9,
    sizes: ["M", "G", "GG"],
    color: "#5d8a66",
    visualBg: "#cfe4d3",
    visualSoft: "#edf6ef",
    badge: "Destaque",
  },
  {
    id: "moletom-creme",
    name: "Moletom Creme",
    category: "moletons",
    description: "Capuz, bolso frontal e visual aconchegante.",
    price: 169.9,
    sizes: ["P", "M", "G", "GG"],
    color: "#e8dcc8",
    visualBg: "#f1e7d6",
    visualSoft: "#fffaf0",
    badge: "Essencial",
  },
  {
    id: "moletom-vinho",
    name: "Moletom Vinho",
    category: "moletons",
    description: "Cor intensa e modelagem ampla para dias frios.",
    price: 179.9,
    sizes: ["M", "G", "GG"],
    color: "#7c3049",
    visualBg: "#e3c3ce",
    visualSoft: "#f9edf1",
    badge: "Coleção fictícia",
  },
  {
    id: "moletom-grafite",
    name: "Moletom Grafite",
    category: "moletons",
    description: "Básico, urbano e fácil de combinar com qualquer peça.",
    price: 159.9,
    sizes: ["P", "M", "G"],
    color: "#555b66",
    visualBg: "#d5d9df",
    visualSoft: "#f0f2f5",
    badge: "Promo fictícia",
  },
];

const garmentPaths = {
  camisetas: {
    body: "M52 28 24 48l18 28 13-9v86h50V67l13 9 18-28-28-20a30 30 0 0 1-56 0Z",
    details: ["M55 128h50", "M55 140h50"],
  },
  calcas: {
    body: "M48 24h64l8 132h-34l-6-88-6 88H40Z",
    details: ["M48 42h64", "M52 58c8 2 12 7 14 14", "M108 58c-8 2-12 7-14 14"],
  },
  vestidos: {
    body: "M58 24h44l-8 48 24 84H42l24-84Z",
    details: ["M62 78h36", "M55 138h50"],
  },
  moletons: {
    body: "M55 42a25 25 0 0 1 50 0l28 18-16 34-12-7v64H55V87l-12 7-16-34Z",
    details: ["M64 116h32l-5 24H69Z", "M68 48a15 15 0 0 1 24 0"],
  },
};

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sizeSelect = document.querySelector("#size");
const sortSelect = document.querySelector("#sort");
const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const resultsSummary = document.querySelector("#results-summary");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const summaryItems = document.querySelector("#summary-items");
const summarySubtotal = document.querySelector("#summary-subtotal");
const summaryTotal = document.querySelector("#summary-total");
const whatsappLink = document.querySelector("#whatsapp-link");
const clearCartButton = document.querySelector("#clear-cart");
const toast = document.querySelector("#toast");

const cart = new Map();
let toastTimer;

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatPrice(value) {
  return currencyFormatter.format(value);
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function garmentSvg(product) {
  const garment = garmentPaths[product.category];
  const details = garment.details
    .map(
      (path) =>
        `<path d="${path}" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>`
    )
    .join("");

  return `
    <svg viewBox="0 0 160 180" aria-hidden="true" focusable="false">
      <path d="${garment.body}" fill="${product.color}" stroke="rgba(41,33,28,0.18)" stroke-width="3" stroke-linejoin="round"></path>
      ${details}
    </svg>
  `;
}

function getFilteredProducts() {
  const search = normalizeText(searchInput.value);
  const category = categorySelect.value;
  const size = sizeSelect.value;
  const sort = sortSelect.value;

  const filtered = products.filter((product) => {
    const searchableText = normalizeText(
      `${product.name} ${categoryLabels[product.category]} ${product.description}`
    );
    const matchesSearch = !search || searchableText.includes(search);
    const matchesCategory = category === "todas" || product.category === category;
    const matchesSize = size === "todos" || product.sizes.includes(size);

    return matchesSearch && matchesCategory && matchesSize;
  });

  const sorted = [...filtered];

  if (sort === "menor-preco") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === "maior-preco") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sort === "nome") {
    sorted.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  return sorted;
}

function selectedSizeFor(product) {
  const filteredSize = sizeSelect.value;

  if (filteredSize !== "todos" && product.sizes.includes(filteredSize)) {
    return filteredSize;
  }

  return product.sizes.includes("M") ? "M" : product.sizes[0];
}

function renderProducts() {
  const visibleProducts = getFilteredProducts();

  productGrid.innerHTML = visibleProducts
    .map((product) => {
      const selectedSize = selectedSizeFor(product);
      const sizeOptions = product.sizes
        .map(
          (size) =>
            `<option value="${size}"${size === selectedSize ? " selected" : ""}>${size}</option>`
        )
        .join("");
      const sizeItems = product.sizes.map((size) => `<li>${size}</li>`).join("");

      return `
        <article class="product-card">
          <div
            class="product-visual"
            style="--visual-bg: ${product.visualBg}; --visual-soft: ${product.visualSoft}"
            role="img"
            aria-label="Ilustração abstrata de ${escapeHtml(product.name)}"
          >
            <span class="product-badge">${escapeHtml(product.badge)}</span>
            ${garmentSvg(product)}
          </div>
          <div class="product-body">
            <p class="product-category">${categoryLabels[product.category]}</p>
            <h3>${escapeHtml(product.name)}</h3>
            <p class="product-description">${escapeHtml(product.description)}</p>
            <ul class="size-list" aria-label="Tamanhos disponíveis para ${escapeHtml(product.name)}">
              ${sizeItems}
            </ul>
            <div class="field">
              <label for="size-${product.id}">Tamanho</label>
              <select id="size-${product.id}" data-size-for="${product.id}">
                ${sizeOptions}
              </select>
            </div>
            <div class="product-footer">
              <span class="price">${formatPrice(product.price)}</span>
              <button
                class="button button-primary add-button"
                type="button"
                data-add-to-cart="${product.id}"
                aria-label="Adicionar ${escapeHtml(product.name)} ao carrinho"
              >
                Adicionar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  emptyState.hidden = visibleProducts.length > 0;
  productGrid.hidden = visibleProducts.length === 0;

  resultsSummary.textContent =
    visibleProducts.length === 1
      ? "1 produto encontrado"
      : `${visibleProducts.length} produtos encontrados`;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}

function cartEntries() {
  return [...cart.entries()].map(([key, quantity]) => {
    const [productId, size] = key.split("|");
    const product = products.find((item) => item.id === productId);
    return { key, product, size, quantity };
  });
}

function cartTotals() {
  return cartEntries().reduce(
    (totals, entry) => ({
      items: totals.items + entry.quantity,
      total: totals.total + entry.product.price * entry.quantity,
    }),
    { items: 0, total: 0 }
  );
}

function buildWhatsappUrl() {
  const entries = cartEntries();
  const { total } = cartTotals();
  const lines = [
    "Olá! Quero fazer um pedido demonstrativo na loja fictícia Veste Bem:",
    "",
    ...entries.map(
      (entry) =>
        `• ${entry.quantity}x ${entry.product.name} (tamanho ${entry.size}) — ${formatPrice(
          entry.product.price * entry.quantity
        )}`
    ),
    "",
    `Total demonstrativo: ${formatPrice(total)}`,
    "",
    "Aviso: este é apenas um exemplo de portfólio; produtos e preços são fictícios.",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function renderCart() {
  const entries = cartEntries();
  const { items, total } = cartTotals();

  cartCount.textContent = String(items);
  cartCount.setAttribute(
    "aria-label",
    items === 1 ? "1 item no carrinho" : `${items} itens no carrinho`
  );
  summaryItems.textContent = String(items);
  summarySubtotal.textContent = formatPrice(total);
  summaryTotal.textContent = formatPrice(total);
  clearCartButton.disabled = entries.length === 0;

  if (entries.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <strong>Seu carrinho está vazio.</strong><br>
        Adicione uma peça do catálogo para testar a demonstração.
      </div>
    `;
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
    whatsappLink.classList.add("is-disabled");
    whatsappLink.setAttribute("aria-disabled", "true");
    return;
  }

  cartItems.innerHTML = entries
    .map(
      ({ key, product, size, quantity }) => `
        <article class="cart-item">
          <div
            class="cart-thumb"
            style="--visual-bg: ${product.visualBg}; --visual-soft: ${product.visualSoft}"
            aria-hidden="true"
          >
            ${garmentSvg(product)}
          </div>
          <div>
            <h3>${escapeHtml(product.name)}</h3>
            <p>Tamanho ${size} · ${formatPrice(product.price)} cada</p>
            <div class="quantity-controls" aria-label="Quantidade de ${escapeHtml(product.name)}, tamanho ${size}">
              <button type="button" data-cart-action="decrease" data-cart-key="${key}" aria-label="Diminuir quantidade de ${escapeHtml(product.name)}">−</button>
              <span class="quantity-value" aria-label="Quantidade atual: ${quantity}">${quantity}</span>
              <button type="button" data-cart-action="increase" data-cart-key="${key}" aria-label="Aumentar quantidade de ${escapeHtml(product.name)}">+</button>
            </div>
          </div>
          <div class="cart-item-total">
            <span>${formatPrice(product.price * quantity)}</span>
            <button class="remove-button" type="button" data-cart-action="remove" data-cart-key="${key}">
              Remover
            </button>
          </div>
        </article>
      `
    )
    .join("");

  whatsappLink.href = buildWhatsappUrl();
  whatsappLink.classList.remove("is-disabled");
  whatsappLink.removeAttribute("aria-disabled");
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  const sizeSelectForProduct = document.querySelector(`[data-size-for="${productId}"]`);

  if (!product || !sizeSelectForProduct) {
    return;
  }

  const size = sizeSelectForProduct.value;
  const key = `${productId}|${size}`;
  cart.set(key, (cart.get(key) || 0) + 1);
  renderCart();
  showToast(`${product.name} (tamanho ${size}) adicionado ao carrinho.`);
}

function clearFilters() {
  searchInput.value = "";
  categorySelect.value = "todas";
  sizeSelect.value = "todos";
  sortSelect.value = "destaque";
  renderProducts();
}

searchInput.addEventListener("input", renderProducts);
categorySelect.addEventListener("change", renderProducts);
sizeSelect.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelector("#clear-filters").addEventListener("click", clearFilters);
document.querySelector("#empty-clear").addEventListener("click", () => {
  clearFilters();
  searchInput.focus();
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-to-cart]");

  if (button) {
    addToCart(button.dataset.addToCart);
  }
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");

  if (!button) {
    return;
  }

  const { cartAction, cartKey } = button.dataset;
  const currentQuantity = cart.get(cartKey) || 0;

  if (cartAction === "increase") {
    cart.set(cartKey, currentQuantity + 1);
  } else if (cartAction === "decrease") {
    if (currentQuantity <= 1) {
      cart.delete(cartKey);
    } else {
      cart.set(cartKey, currentQuantity - 1);
    }
  } else if (cartAction === "remove") {
    cart.delete(cartKey);
  }

  renderCart();
});

clearCartButton.addEventListener("click", () => {
  cart.clear();
  renderCart();
  showToast("Carrinho demonstrativo esvaziado.");
});

whatsappLink.addEventListener("click", (event) => {
  if (cart.size === 0) {
    event.preventDefault();
    showToast("Adicione pelo menos um item antes de gerar a mensagem.");
  }
});

renderProducts();
renderCart();
