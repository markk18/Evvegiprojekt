//   Kiolvassuk az id-t a címsorból.
//    Ha a cím: recept.html?id=5  akkor  id = "5"
const parameterek = new URLSearchParams(window.location.search)
const id = parameterek.get("id")

// Adagszámoláshoz változók
let aktualisRecept = null
let valasztottAdag = 1

// Lekérjük a receptet a backendtől
const betoltRecept = async () => {
    const doboz = document.getElementById("receptDoboz")

    // Ha valaki id nélkül nyitja meg az oldalt
    if (!id) {
        doboz.innerHTML = "<p>Nincs kiválasztva recept.</p>"
        return
    }

    try {
        const valasz = await fetch("http://localhost:3000/api/receptek/" + id)

        // 404 = nincs ilyen recept (ezt a backendben te írtad meg!)
        if (valasz.status === 404) {
            doboz.innerHTML = "<p>Nincs ilyen recept.</p>"
            return
        }

        const recept = await valasz.json()
        kiirRecept(recept)
    } catch (err) {
        console.log(err)
        doboz.innerHTML = "<p>Nem sikerült betölteni a receptet. Fut a szerver?</p>"
    }
}

//  Kiírjuk a recept adatait az oldalra
const kiirRecept = (recept) => {
    // Elmentjük, hogy az adagszámoló is lássa
    aktualisRecept = recept
    valasztottAdag = recept.adagok   // kezdetben az eredeti adagszám

    document.title = recept.neve + " – Ízletes Világ"

    document.getElementById("receptDoboz").innerHTML = `
        <p class="text-sm text-stone-500 mb-2">${recept.kategoria} · ${recept.etkezes}</p>
        <h1 class="font-serif text-4xl font-bold mb-4">${recept.neve}</h1>

        <div class="flex items-center gap-6 text-sm text-stone-600 mb-8">
            <span><i class="fa-regular fa-clock"></i> ${recept.ido} perc</span>

            <!-- Adagszámoló: − gomb, szám, + gomb -->
            <div class="flex items-center gap-2">
                <button onclick="adagValtas(-1)" class="w-8 h-8 rounded-full border border-stone-300 hover:bg-stone-100">−</button>
                <span><strong id="adagSzam">${valasztottAdag}</strong> adag</span>
                <button onclick="adagValtas(1)" class="w-8 h-8 rounded-full border border-stone-300 hover:bg-stone-100">+</button>
            </div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <section class="bg-white rounded-2xl p-6 border border-stone-100">
                <h2 class="font-serif text-xl font-bold mb-3">Hozzávalók</h2>
                <ul id="hozzavaloLista"></ul>
            </section>

            <section class="md:col-span-2 bg-white rounded-2xl p-6 border border-stone-100">
                <h2 class="font-serif text-xl font-bold mb-3">Elkészítés</h2>
                <p class="leading-relaxed whitespace-pre-line">${recept.elkeszites}</p>
            </section>
        </div>
    `

    // A hozzávalókat külön függvény írja ki, mert gombnyomáskor újra kell
    kiirHozzavalok()
}
//Hozzávalók kiírása
// A hozzávalók kiírása a választott adagszámhoz átszámolva
const kiirHozzavalok = () => {
    // Hányszorosa a választott adag az eredetinek? (pl. 6 / 4 = 1.5)
    const szorzo = valasztottAdag / aktualisRecept.adagok

    let lista = ""
    aktualisRecept.hozzavalok.forEach(h => {
        // Átszámolás, majd kerekítés 1 tizedesjegyre (pl. 333.333 → 333.3)
        const mennyiseg = Math.round(Number(h.mennyiseg) * szorzo * 10) / 10

        lista += `<li class="py-2 border-b border-stone-100">
                      <strong>${mennyiseg} ${h.mertekegyseg}</strong> ${h.neve}
                  </li>`
    })

    document.getElementById("hozzavaloLista").innerHTML = lista
}

// A − és + gomb hívja: valtozas = -1 vagy +1
const adagValtas = (valtozas) => {
    valasztottAdag = valasztottAdag + valtozas

    // 1 adag alá nem mehetünk (0 vagy mínusz adag értelmetlen)
    if (valasztottAdag < 1) {
        valasztottAdag = 1
    }

    // Csak a számot és a listát frissítjük, nem az egész oldalt
    document.getElementById("adagSzam").textContent = valasztottAdag
    kiirHozzavalok()
}

// Ha betöltött az oldal, indul a lekérés
window.addEventListener("DOMContentLoaded", betoltRecept)