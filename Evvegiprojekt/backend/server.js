const express = require("express")
const app = express()

const cors = require("cors")
const db = require("./db")

app.use(cors())
app.use(express.json())

app.get("/api/proba", (req, res) => {
    res.json({ uzenet: "mukodik" })
})

//recept listák
app.get("/api/receptek", async (req, res) => {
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




const PORT = 3000;
app.listen(PORT, () => {
    console.log("Fut")
})