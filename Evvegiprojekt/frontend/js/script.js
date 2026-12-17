const db = {
    hero: {
        title: "",
        rating: "",
        time: "",
        image: ""
    },
    recipes: [],
    categories: [

    ],
    news: [
        { title: "", sub: "", time: "", image: "" },
        { title: "", sub: "", time: "", image: "" }
    ]
};

//recept lekérés backendből
const betoltReceptek = async () => {
    try {
        const valasz = await fetch("http://localhost:3000/api/receptek")
        const adatok = await valasz.json()
        db.recipes = adatok
        renderRecipes(db.recipes)
    } catch (err) {
        console.log(err)

        document.getElementById("recipeGrid").innerHTML = "<p>Nem sikerült betölteni a recepteket. Fut a szerver?</p>"
    }
}

//Kategória lekérése backendből
const betoltKategoriak = async () => {
    try {
        const valasz = await fetch("http://localhost:3000/api/kategoria")
        db.categories = await valasz.json()
        renderCategories()
    } catch (err) {
        console.log(err)
    }
}

// Kiemelt Banner renderelése
const renderHero = () => {
    document.getElementById('heroContainer').innerHTML = `
                <div class="relative rounded-3xl overflow-hidden shadow-md bg-white border border-stone-100 group cursor-pointer">
                    <div class="h-64 sm:h-80 md:h-96 w-full overflow-hidden relative">
                        <img src="${db.hero.image}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                        <h1 class="font-serif text-2xl sm:text-4xl font-bold tracking-tight">${db.hero.title}</h1>
                        <div class="flex items-center gap-4 bg-black/40 backdrop-blur-md px-4 py-2.5 rounded-full text-sm font-medium border border-white/10">
                            <span class="text-amber-300"><i class="fa-solid fa-star"></i> ${db.hero.rating}</span>
                            <span class="text-white/40">•</span>
                            <span class="text-stone-200"><i class="fa-regular fa-clock"></i> ${db.hero.time}</span>
                        </div>
                    </div>
                </div>
            `;
}

// Recept kártyák renderelése
const renderRecipes = (items) => {
    const grid = document.getElementById('recipeGrid');
    grid.innerHTML = '';

    if (items.length === 0) {
        grid.innerHTML = '<p class="text-stone-500 text-sm col-span-full">Nincs találat a keresésre.</p>';
        return;
    }

    items.forEach(r => {
        grid.innerHTML += `
            <a href="recept.html?id=${r.recept_id}" class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-stone-100 transition flex flex-col justify-between group cursor-pointer">
                <div class="p-4">
                    <h3 class="font-serif font-bold text-lg text-stone-900 mb-1">${r.neve}</h3>
                    <p class="text-stone-500 text-xs">${r.kategoria} · ${r.adagok} adag</p>
                </div>
                <div class="px-4 pb-4 pt-2 flex items-center justify-between text-xs text-stone-500 border-t border-stone-50">
                    <span><i class="fa-regular fa-clock"></i> ${r.ido} perc</span>
                </div>
            </a>
        `;
    });
}


// Kategóriák renderelése
const renderCategories = () => {
    const container = document.getElementById('categoryContainer');
    container.innerHTML = '';
    db.categories.forEach(c => {
        container.innerHTML += `
            <button onclick="filterBy(${c.k_id})"
                class="w-full flex items-center justify-between p-3 rounded-xl bg-[#F7F4EE] hover:bg-[#EFECE6] transition font-medium text-sm text-stone-900">
                <span>${c.nev}</span>
                <i class="fa-solid fa-chevron-right text-xs text-stone-400"></i>
            </button>
        `;
    });
}

// Hírek renderelése
const renderNews = () => {
    const container = document.getElementById('newsContainer');
    db.news.forEach(n => {
        container.innerHTML += `
                    <div class="flex items-center gap-3 group cursor-pointer">
                        <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                            <img src="${n.image}" class="w-full h-full object-cover group-hover:scale-105 transition">
                        </div>
                        <div class="flex-grow min-w-0">
                            <h4 class="font-serif font-bold text-sm text-stone-900 truncate">${n.title}</h4>
                            <p class="text-xs text-stone-400 truncate">${n.sub}</p>
                            <span class="text-[11px] text-stone-500 mt-1 block">${n.time}</span>
                        </div>
                    </div>
                `;
    });
}

// Kereső logika
document.getElementById('searchInput').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = db.recipes.filter(r => r.neve.toLowerCase().includes(query));
    renderRecipes(filtered);
});

// Szűrő gombok logikája
const filterBy = (kategoriaId) => {
    if (kategoriaId === 0) {
        renderRecipes(db.recipes);
    } else {
        const filtered = db.recipes.filter(r => r.k_id === kategoriaId);
        renderRecipes(filtered);
    }
}

// Oldal betöltésekor futó inicializálás
window.addEventListener('DOMContentLoaded', () => {
    renderHero();
    betoltReceptek();
    betoltKategoriak();
    renderNews();
});