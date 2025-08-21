const PRODUCTS = [
  {id: "gudeg", name: "Gudeg Jogja", price: 25000},
  {id: "soto", name: "Soto Kudus", price: 20000},
  {id: "lumpia", name: "Lumpia Semarang", price: 15000},
  {id: "wedang", name: "Wedang Ronde", price: 10000}
];

let cart = [];

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
  if (pageId === 'cart') renderCart();
}

function renderMenu() {
  const list = document.getElementById('menuList');
  list.innerHTML = '';
  PRODUCTS.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<h3>${p.name}</h3><p>Rp ${p.price.toLocaleString()}</p>
      <button class='add' onclick="addToCart('${p.id}')">Masukkan ke Keranjang</button>`;
    list.appendChild(div);
  });
}

function addToCart(id) {
  const item = cart.find(c => c.id === id);
  if (item) item.qty++;
  else cart.push({id, qty:1});
  alert('Ditambahkan ke keranjang');
}

function renderCart() {
  const div = document.getElementById('cartItems');
  div.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    total += product.price * item.qty;
    div.innerHTML += `<p>${product.name} x ${item.qty} = Rp ${(product.price*item.qty).toLocaleString()}</p>`;
  });
  document.getElementById('cartTotal').innerText = 'Total: Rp ' + total.toLocaleString();
}

document.getElementById('checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('custName').value;
  const phone = document.getElementById('custPhone').value;
  const address = document.getElementById('custAddress').value;

  let pesan = `Halo, saya ingin pesan:%0A`;
  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    pesan += `${product.name} x ${item.qty}%0A`;
  });
  pesan += `Atas nama: ${name}%0ANo HP: ${phone}%0AAlamat: ${address}`;
  window.open(`https://wa.me/6281234567890?text=${pesan}`, '_blank');
});

function toggleMusic() {
  const audio = document.getElementById('gamelan');
  if (audio.paused) audio.play();
  else audio.pause();
}

window.onload = renderMenu;
