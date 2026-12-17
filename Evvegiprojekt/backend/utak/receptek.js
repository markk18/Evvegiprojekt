const express = require("express")
const db = require("../db")

const router = express.Router()

//recept listák
router.get("/", async (req, res) => {
    try {
        const [sorok] = await db.query(
            `
            SELECT r.recept_id, r.neve, r.ido, r.adagok,
                   r.k_id, k.nev AS kategoria
            FROM receptek r
            JOIN kategoria k ON r.k_id = k.k_id
            ORDER BY r.neve`
        )
        res.json(sorok)
    } catch (err) {
        console.log(err)
        res.status(500).json({ hiba: "Adatbázis hiba" })
    }
})

//egy recept kiválasztása
router.get("/:id", async (req, res) => {
    try {
        const [receptek] = await db.query(`
            SELECT r.recept_id, r.neve, r.elkeszites, r.adagok, r.ido,
                   k.nev AS kategoria, e.nev AS etkezes
            FROM receptek r
            JOIN kategoria k ON r.k_id = k.k_id
            JOIN etkezes e ON r.etk_id = e.etk_id
            WHERE r.recept_id = ?`, [req.params.id])
        if (receptek.length === 0) {
            return res.status(404).json({ hiba: "nincs ilyen recept" })
        }
        //hozzávalók kapcsolótábla
        const [hozzavalok] = await db.query(`SELECT h.neve, rh.mennyiseg, m.nev AS mertekegyseg
            FROM recept_hozzavalok rh
            JOIN hozzavalok h ON rh.hozzavalo_id = h.hozzavalo_id
            JOIN mertekegyseg m ON rh.me_id = m.me_id
            WHERE rh.recept_id = ?`, [req.params.id])

        const recept = receptek[0]
        recept.hozzavalok = hozzavalok
        res.json(recept)
    } catch (err) {
        console.log(err)
        res.status(500).json({ hiba: "Adatbázis hiba" })
    }
})

module.exports = router