import express from "express";
import sum from "./sum.js";

const app = express();
const PORT = 3000;

app.get("/home", async (req, res) => {
    res.json({
        msg: "Hello World",
    });
});

app.get("/getsum/:a/:b", async (req, res) => {
    const { a, b } = req.params;

    res.json({
        ans: sum(parseInt(a), parseInt(b)),
    });
});

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
});