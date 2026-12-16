const express = require("express")
const app = express()

app.get("/api/proba", (req, res) => {
    res.json({ uzenet: "mukodik" })
})




const PORT = 3000;
app.listen(PORT, () => {
    console.log("Fut")
})