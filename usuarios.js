const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
    const { nome, email, senha } = req.body;
    db.query("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
        [nome, email, senha],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err });
            res.status(201).json({ id: result.insertId, nome, email });
        });
});

router.get("/", (req, res) => {
    db.query("SELECT id, nome, email FROM usuarios", (err, resultados) => {
        if (err) return res.status(500).json({ erro: err });
        res.json(resultados);
    });
});

module.exports = router;
