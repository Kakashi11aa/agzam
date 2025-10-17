const stores = JSON.parse(localStorage.getItem("stores")) || [
  "ostrovok",
  "store-2",
  "store-3",
  "store-4",
  "store-5",
  "store-6",
  "store-7",
  "store-8",
  "store-9",
  "store-10"
];

const PASSWORD = "456";
const list = document.getElementById("storeList");

// 💾 сохраняем изменения
function saveStores() {
  localStorage.setItem("stores", JSON.stringify(stores));
}

// 📅 вычисляем магазин дня
function getStoreOfTheDay() {
  const startDate = new Date("2025-01-01");
  const today = new Date();
  const diffInDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
  return diffInDays % stores.length;
}

// 🔁 рендерим список
function renderList() {
  list.innerHTML = "";
  const todayIndex = getStoreOfTheDay();

  stores.forEach((store, index) => {
    const li = document.createElement("li");
    li.textContent = store;
    li.className = "list1";

    if (index < todayIndex) {
      li.textContent += " - уже закрыли";
      li.style.textDecoration = "line-through";
    } else if (index === todayIndex) {
      li.textContent += " - сегодня закрывает";
      li.style.fontWeight = "bold";
    }

    list.appendChild(li);
  });

  saveStores(); // сохраняем каждый раз
}

// 🕒 часы
function getFormatteDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const timeString = `${year}:${hours}:${minutes}:${seconds}`;
  document.getElementById("clock").textContent = timeString;
}

getFormatteDateTime();
setInterval(getFormatteDateTime, 1000);

// 🔒 секретная кнопка
let clickCount = 0;
const secretButton = document.getElementById("secretBtn");

secretButton.addEventListener("click", () => {
  clickCount++;
  if (clickCount === 4) {
    const pass = prompt("Введите пароль");
    if (pass === PASSWORD) {
      adminMenu();
    } else {
      alert("Неверный пароль!");
    }
    clickCount = 0;
  }
});

// 🧩 админ-меню
function adminMenu() {
  let choice;
  do {
    choice = prompt(
      "Режим редактирования:\n1. Добавить магазин\n2. Удалить магазин\n3. Изменить название\n4. Выйти"
    );

    if (choice === "1") {
      const newStore = prompt("Введите название нового магазина:");
      if (newStore) stores.push(newStore);
      renderList();

    } else if (choice === "2") {
      const delIndex = prompt(`Введите номер магазина для удаления (1-${stores.length}):`);
      const i = Number(delIndex) - 1;
      if (i >= 0 && i < stores.length) {
        stores.splice(i, 1);
        alert("Удалено!");
        renderList();
      } else {
        alert("Неверный номер");
      }

    } else if (choice === "3") {
      const editIndex = prompt(`Введите номер магазина для изменения (1-${stores.length}):`);
      const i = Number(editIndex) - 1;
      if (i >= 0 && i < stores.length) {
        const newName = prompt("Введите новое имя магазина:");
        if (newName) stores[i] = newName;
        renderList();
      } else {
        alert("Неверный номер");
      }

    } else if (choice !== "4" && choice !== null) {
      alert("Неизвестная команда");
    }

  } while (choice !== "4" && choice !== null);

  saveStores();
}

// 🚀 запуск
renderList();
