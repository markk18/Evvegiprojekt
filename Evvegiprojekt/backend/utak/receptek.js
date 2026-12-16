const express = require("express")
const db = require("../db")

const router = express.Router()

//recept listák
router.get("/", async (req, res) => {
    try {
        const [sorok] = await db.query(
            "SELECT recept_id, neve, ido, adagok FROM receptek"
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
        const [sorok] = await db.query("SELECT * FROM receptek WHERE recept_id = ?", [req.params.id])
        if (sorok.length === 0) {
            return res.status(404).json({ hiba: "nincs ilyen recept" })
        }
        res.json(sorok[0])
    } catch (err) {
        console.log(err)
        res.status(500).json({ hiba: "Adatbázis hiba" })
    }
})

module.exports = router