const express = require("express")
const app = express()

const cors = require("cors")


app.use(cors())
app.use(express.json())

app.get("/api/proba", (req, res) => {
    res.json({ uzenet: "mukodik" })
})




const receptekUt = require("./utak/receptek")
app.use("/api/receptek", receptekUt)

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Fut")
})