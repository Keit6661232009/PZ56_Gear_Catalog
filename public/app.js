const list = document.querySelector("#list");
const status = document.querySelector("#status");
const count = document.querySelector("#count");
const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");

let allProducts = [];

function renderProducts(items) {
  list.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "По вашему запросу ничего не найдено.";
    list.append(empty);
    count.textContent = "0";
    return;
  }

  // Обновляем счётчик
  count.textContent = items.length;

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "item";

    const badge = document.createElement("span");
    badge.className = "pill";
    badge.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;

    // Исправлено: добавлен '+' для конкатенации
    const price = document.createElement("div");
    price.className = "price";
    price.textContent = new Intl.NumberFormat("ru-RU").format(item.price) + " ₽";

    const rating = document.createElement("p");
    rating.textContent = "Рейтинг: " + item.rating.toFixed(1);

    card.append(badge, title, price, rating);
    list.append(card);
  }
}

function applyFilters() {
  // TODO 1: получаем строку поиска (без пробелов по краям, в нижнем регистре)
  const query = search.value.trim().toLowerCase();

  // TODO 2: создаём копию allProducts и фильтруем по названию
  let filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(query)
  );

  // TODO 3: применяем фильтр категории, если выбран не 'all'
  const selectedCategory = category.value;
  if (selectedCategory !== "all") {
    filtered = filtered.filter(product => product.category === selectedCategory);
  }

  // TODO 4: сортируем копию по выбранному режиму
  const sortMode = sort.value;
  filtered.sort((a, b) => {
    if (sortMode === "price-asc") {
      return a.price - b.price;
    } else if (sortMode === "price-desc") {
      return b.price - a.price;
    } else if (sortMode === "name") {
      return a.name.localeCompare(b.name, "ru");
    }
    // default: без сортировки (или можно оставить как есть)
    return 0;
  });

  // TODO 5: вызываем renderProducts и обновляем count
  renderProducts(filtered);
}

async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    allProducts = data.items;
    status.textContent = "Каталог получен с сервера.";

    // TODO 6: вызываем applyFilters после получения данных
    applyFilters();
  } catch (error) {
    status.textContent = "Не удалось загрузить каталог: " + error.message;
    status.classList.add("error");
  }
}

// TODO 7: подписываемся на input у search и change у category и sort
search.addEventListener("input", applyFilters);
category.addEventListener("change", applyFilters);
sort.addEventListener("change", applyFilters);

loadProducts();
