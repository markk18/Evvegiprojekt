const express = require("express")
const db = require("../db")
const router = express.Router()



//Összes kategória később ebből szűrűnk

router.get("/", async (req, res) => {
    try {
        const [sorok] = await db.query("SELECT k_id, nev FROM kategoria ORDER BY nev")
        res.json(sorok)
    } catch (err) {
        console.log(err)
        res.status(500).json({ hiba: "Adatbázis hiba" })
    }
})

module.exports = router