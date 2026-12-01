const works = [
  {title:'街角有光：市場記憶採集',author:'林予安',year:2025,category:'地方創生',tags:'市場 地方 田野 採集',art:'街角有光',style:'art-1'},
  {title:'山海製造所：風土選物品牌',author:'陳品妤',year:2025,category:'品牌設計',tags:'品牌 包裝 風土 選物',art:'山海製造所',style:'art-2'},
  {title:'島嶼回聲：聲音散步計畫',author:'吳承翰',year:2024,category:'數位體驗',tags:'聲音 散步 互動 數位',art:'島嶼回聲',style:'art-3'},
  {title:'留一桌：家常菜的記憶展',author:'黃子晴',year:2024,category:'策展企劃',tags:'展覽 飲食 記憶 策展',art:'留一桌',style:'art-4'},
  {title:'溪流的形狀：地方刊物設計',author:'張以樂',year:2023,category:'品牌設計',tags:'刊物 編輯 溪流 地方',art:'溪流的形狀',style:'art-5'},
  {title:'慢慢來：老街生活提案',author:'許庭瑜',year:2023,category:'地方創生',tags:'老街 生活 社區 地方',art:'慢慢來',style:'art-6'}
];

const grid = document.querySelector('#work-grid');
const search = document.querySelector('#search-input');
const year = document.querySelector('#year-filter');
const category = document.querySelector('#category-filter');
const count = document.querySelector('#result-count');
const showing = document.querySelector('#showing-count');
const empty = document.querySelector('#empty-state');

function renderWorks() {
  const query = search.value.trim().toLocaleLowerCase();
  const filtered = works.filter((work) => {
    const text = `${work.title} ${work.author} ${work.year} ${work.category} ${work.tags}`.toLocaleLowerCase();
    return (!query || text.includes(query)) && (year.value === 'all' || String(work.year) === year.value) && (category.value === 'all' || work.category === category.value);
  });
  grid.innerHTML = filtered.map((work, index) => `
    <article class="work-card">
      <div class="work-image ${work.style}" data-art="${work.art}">
        <span class="image-index">IS / ${String(index + 1).padStart(2, '0')}</span>
        <span class="image-type">STUDENT PROJECT</span>
      </div>
      <div class="work-meta"><span class="tag">${work.category}</span><span>${work.year}</span><span>／ ${work.author}</span></div>
      <h3>${work.title}</h3>
      <p>${work.author}　・　${work.year} 屆</p>
      <a class="card-link" href="mailto:creative@example.edu.tw?subject=${encodeURIComponent(`作品詢問：${work.title}`)}">了解作品 <span>↗</span></a>
    </article>`).join('');
  const formatted = String(filtered.length).padStart(2, '0');
  count.textContent = formatted;
  showing.textContent = formatted;
  empty.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
}

[search, year, category].forEach((control) => control.addEventListener(control === search ? 'input' : 'change', renderWorks));
renderWorks();

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('open', !expanded);
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
