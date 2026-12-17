// 1. Kiolvassuk az id-t a címsorból.
//    Ha a cím: recept.html?id=5  akkor  id = "5"
const parameterek = new URLSearchParams(window.location.search)
const id = parameterek.get("id")

// 2. Lekérjük a receptet a backendtől
async function betoltRecept() {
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

// 3. Kiírjuk a recept adatait az oldalra
function kiirRecept(recept) {
    // A böngészőfül címe is a recept neve legyen
    document.title = recept.neve + " – Ízletes Világ"

    // A hozzávalókból egy <li> lista lesz.
    // Number("500.00") = 500, így eltűnik a felesleges ".00"
    let lista = ""
    recept.hozzavalok.forEach(h => {
        lista += `<li class="py-2 border-b border-stone-100">
                      <strong>${Number(h.mennyiseg)} ${h.mertekegyseg}</strong> ${h.neve}
                  </li>`
    })

    document.getElementById("receptDoboz").innerHTML = `
        <p class="text-sm text-stone-500 mb-2">${recept.kategoria} · ${recept.etkezes}</p>
        <h1 class="font-serif text-4xl font-bold mb-4">${recept.neve}</h1>

        <div class="flex gap-6 text-sm text-stone-600 mb-8">
            <span><i class="fa-regular fa-clock"></i> ${recept.ido} perc</span>
            <span><i class="fa-solid fa-users"></i> ${recept.adagok} adag</span>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            <section class="bg-white rounded-2xl p-6 border border-stone-100">
                <h2 class="font-serif text-xl font-bold mb-3">Hozzávalók</h2>
                <ul>${lista}</ul>
            </section>

            <section class="md:col-span-2 bg-white rounded-2xl p-6 border border-stone-100">
                <h2 class="font-serif text-xl font-bold mb-3">Elkészítés</h2>
                <p class="leading-relaxed whitespace-pre-line">${recept.elkeszites}</p>
            </section>
        </div>
    `
}

// Ha betöltött az oldal, indul a lekérés
window.addEventListener("DOMContentLoaded", betoltRecept)