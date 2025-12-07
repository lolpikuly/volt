
const products = [
  {category:"LV", brand:"LV", name:"Сумка LV", price:"1000₽", img:"https://i.pinimg.com/originals/6e/bb/4a/6ebb4a688a4cd9f0c0028e608960270d.jpg", desc:"Красивый аксессуар"},
  {category:"Nike", brand:"Nike", name:"Кроссовки Nike", price:"500₽", img:"https://i.pinimg.com/originals/6e/bb/4a/6ebb4a688a4cd9f0c0028e608960270d.jpg", desc:"Спортивная обувь"},
  {category:"Burberry", brand:"Burberry", name:"Плащ Burberry", price:"2000₽", img:"https://i.pinimg.com/originals/6e/bb/4a/6ebb4a688a4cd9f0c0028e608960270d.jpg", desc:"Стильный плащ"}
];

function renderProducts(){
  const container = document.getElementById('products');
  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = "bg-white shadow rounded p-4 flex flex-col items-center";
    card.innerHTML = `
      <img src="${p.img}" class="w-40 h-40 object-cover rounded mb-2">
      <h2 class="font-bold">${p.name}</h2>
      <p class="text-gray-500">${p.brand}</p>
      <p class="text-blue-600 font-semibold">${p.price}</p>
      <button class="mt-2 bg-blue-600 text-white px-4 py-1 rounded" onclick="buy('${p.name}', '${p.price}')">Купить</button>
    `;
    container.appendChild(card);
  });
}

function buy(name, price){
  const nameInput = prompt("Ваше имя:");
  const phoneInput = prompt("Номер телефона:");
  const message = `Новый заказ:\nИмя: ${nameInput}\nТелефон: ${phoneInput}\nТовар: ${name}\nЦена: ${price}\nОплата: СБП\nДоставка: СДЭК`;
  alert("Заказ отправлен! Проверь Telegram.");
  console.log("Отправить в Telegram:", message);
}
