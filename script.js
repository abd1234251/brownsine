let itemCount = 0;
let totalPrice = 0;

// Function 1: Filter grocery cards by category
function filterItems(category, btn) {
  const cards = document.querySelectorAll('#productGrid .card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  cards.forEach((card) => {
    const matches = category === 'all' || card.dataset.category === category;
    card.classList.toggle('hidden', !matches);
  });
}

// Function 2: Add item to cart and update header + status banner
function updateCart(price, itemName) {
  itemCount += 1;
  totalPrice += price;

  const formattedTotal = totalPrice.toLocaleString('en-PK');
  document.getElementById('cartSummary').textContent =
    `Cart: ${itemCount} ${itemCount === 1 ? 'item' : 'items'} | PKR ${formattedTotal}`;
  document.getElementById('statusMessage').textContent = `Added ${itemName} to cart`;
}