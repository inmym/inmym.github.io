// script.js
const recipes = [
  {
    id: 1,
    title: "Сырники классические",
    category: "завтрак",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&h=400&fit=crop&crop=center",
    ingredients: ["творог 400 г", "яйцо 2 шт", "мука 6 ст.л.", "сахар 2 ст.л.", "щепотка соли", "масло для жарки"],
    instructions: "Смешайте творог, яйца, сахар и соль. Добавьте муку, замесите тесто. Сформируйте сырники, обжарьте на масле до золотистого цвета. Подавайте со сметаной."
  },
  {
    id: 2,
    title: "Греческий салат",
    category: "обед",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop&crop=center",
    ingredients: ["помидоры 3 шт", "огурец 1 шт", "перец болгарский 1 шт", "лук красный 1/2", "оливки 100 г", "сыр фета 150 г", "оливковое масло, соль, орегано"],
    instructions: "Нарежьте все овощи крупными кусками. Добавьте оливки и кубики феты. Заправьте маслом, посыпьте орегано и солью. Перемешайте."
  },
  {
    id: 3,
    title: "Томатный суп с базиликом",
    category: "обед",
    image: "https://images.unsplash.com/photo-1574484284002-9f3b4ae33dab?w=600&h=400&fit=crop&crop=center",
    ingredients: ["помидоры 500 г", "лук 1 шт", "чеснок 2 зуб", "бульон 700 мл", "базилик свежий", "сливки 100 мл", "соль перец"],
    instructions: "Обжарьте лук и чеснок, добавьте нарезанные помидоры. Влейте бульон, варите 15 минут. Измельчите блендером, добавьте сливки и базилик. Прогрейте."
  },
  {
    id: 4,
    title: "Запеченная курица с картофелем",
    category: "ужин",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&h=400&fit=crop&crop=center",
    ingredients: ["курица 1.5 кг", "картофель 6 шт", "чеснок 4 зуб", "масло растительное", "розмарин, соль, перец"],
    instructions: "Картофель нарежьте дольками, смешайте с маслом и специями. Выложите на противень, сверху куриные части. Запекайте при 200°C 45-50 минут."
  },
  {
    id: 5,
    title: "Овсяная каша с ягодами",
    category: "завтрак",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&h=400&fit=crop&crop=center",
    ingredients: ["овсяные хлопья 1 стакан", "молоко 2 стакана", "ягоды (свежие/замороженные)", "мед 1 ст.л.", "сливочное масло"],
    instructions: "Вскипятите молоко, добавьте хлопья, варите 5-7 минут. Снимите с огня, добавьте масло, мед и ягоды. Перемешайте."
  },
  {
    id: 6,
    title: "Паста с креветками в сливочном соусе",
    category: "ужин",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&h=400&fit=crop&crop=center",
    ingredients: ["паста 400 г", "креветки 300 г", "сливки 200 мл", "чеснок 2 зуб", "пармезан 50 г", "петрушка"],
    instructions: "Отварите пасту. Обжарьте креветки с чесноком, влейте сливки, прогрейте. Смешайте с пастой, посыпьте пармезаном и зеленью."
  }
];

const grid = document.getElementById('recipes-grid');
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-btn');
const modalTitle = document.getElementById('modal-title');
const modalImage = document.getElementById('modal-image');
const modalCategory = document.getElementById('modal-category');
const modalIngredients = document.getElementById('modal-ingredients');
const modalInstructions = document.getElementById('modal-instructions');

let currentCategory = 'all';

function renderRecipes(category = 'all') {
  const filtered = category === 'all' ? recipes : recipes.filter(r => r.category === category);
  grid.innerHTML = '';
  filtered.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="recipe-card-content">
        <h3>${recipe.title}</h3>
        <span class="category-badge">${recipe.category}</span>
      </div>
    `;
    card.addEventListener('click', () => openModal(recipe.id));
    grid.appendChild(card);
  });
}

function openModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  modalTitle.textContent = recipe.title;
  modalImage.src = recipe.image;
  modalImage.alt = recipe.title;
  modalCategory.textContent = recipe.category;
  modalIngredients.innerHTML = recipe.ingredients.map(i => `<li>${i}</li>`).join('');
  modalInstructions.textContent = recipe.instructions;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    currentCategory = this.dataset.category;
    renderRecipes(currentCategory);
  });
});

document.querySelector('nav button[data-category="all"]').classList.add('active');

renderRecipes('all');

const shareVk = document.getElementById('share-vk');
const shareTelegram = document.getElementById('share-telegram');
const shareWhatsapp = document.getElementById('share-whatsapp');

function getCurrentRecipe() {
  const title = modalTitle.textContent;
  const recipe = recipes.find(r => r.title === title);
  return recipe;
}

function shareSocial(network) {
  const recipe = getCurrentRecipe();
  if (!recipe) return;
  const text = `🍽️ Рецепт "${recipe.title}" — ${recipe.ingredients.slice(0,3).join(', ')}... Подробнее:`;
  const url = encodeURIComponent(window.location.href);
  let shareUrl = '';
  if (network === 'vk') {
    shareUrl = `https://vk.com/share.php?url=${url}&title=${encodeURIComponent(recipe.title)}&description=${encodeURIComponent(text)}`;
  } else if (network === 'telegram') {
    shareUrl = `https://t.me/share/url?url=${url}&text=${encodeURIComponent(text + ' ' + recipe.title)}`;
  } else if (network === 'whatsapp') {
    shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + recipe.title + ' ' + window.location.href)}`;
  }
  if (shareUrl) window.open(shareUrl, '_blank', 'width=600,height=500');
}

shareVk.addEventListener('click', () => shareSocial('vk'));
shareTelegram.addEventListener('click', () => shareSocial('telegram'));
shareWhatsapp.addEventListener('click', () => shareSocial('whatsapp'));