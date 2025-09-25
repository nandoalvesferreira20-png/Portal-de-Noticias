// ---------------------------
// Menu responsivo
// ---------------------------
const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

if(menuToggle && menu){
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
}

// ---------------------------
// Dados dos posts
// ---------------------------
const posts = [
  {
    title: "Vendas do iPhone 17 no Brasil Começam Aquecidas com Alta Procura pelos Modelos Pro",
    content: "Entre os modelos de smartphones mais procurados estão o iPhone 17 Pro, a partir de R$ 11.499 e o iPhone 17 Pro Max, a partir de R$ 12.499",
    link: "noticia1.html",
    category: "tecnologia"
  },
  {
    title: "Galaxy S25 FE: Samsung lança versão mais barata de seu principal celular; veja preço",
    content: "Modelo chega como opção mais simples e 'acessível' ao Galaxy S25. Empresa também apresentou tablet Galaxy S11 Ultra e fones de ouvido Galaxy Buds3 FE.",
    link: "noticia2.html",
    category: "tecnologia"
  },
  {
    title: "Quanto falta para Cristiano Ronaldo chegar aos mil gols?",
    content: "O jogador lendário do futebol que iniciou sua carreira em 2002, está a 55 gols da marca histórica. Reveja alguns gols feitos pelo craque português",
    link: "noticia3.html",
    category: "esportes"
  },
  {
    title: "Bola de Ouro 2025: Dembélé, do PSG, é eleito o melhor jogador do mundo",
    content: "Atacante conquista prêmio inédito após temporada em que levou seu clube ao título da Champions; brasileiros Raphinha e Vinícius Jr. aparecem entre os 20 melhores",
    link: "noticia4.html",
    category: "esportes"
  },
];

// ---------------------------
// Função para renderizar posts (apenas se houver container)
// ---------------------------
const contentSection = document.querySelector('.content');

function renderPosts(category = "all") {
  if(!contentSection) return; // não faz nada se não houver container

  contentSection.innerHTML = "";

  const filteredPosts = category === "all" 
    ? posts 
    : posts.filter(post => post.category === category);

  filteredPosts.forEach(post => {
    const article = document.createElement('article');
    article.classList.add('post');

    article.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <a href="${post.link}" class="btn">Leia mais</a>
    `;

    contentSection.appendChild(article);
  });
}

// Renderiza todos os posts apenas se houver container
renderPosts();

// ---------------------------
// Filtro por categoria
// ---------------------------
const filterLinks = document.querySelectorAll('a[data-category]');

filterLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const category = link.dataset.category;
    renderPosts(category);
  });
});
