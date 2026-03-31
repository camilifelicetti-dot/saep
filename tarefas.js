const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
    const { id_usuario, descricao, setor, prioridade } = req.body;
    db.query("INSERT INTO tarefas (id_usuario, descricao, setor, prioridade) VALUES (?, ?, ?, ?)",
        [id_usuario, descricao, setor, prioridade],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err });
            res.status(201).json({ id: result.insertId, status: "a fazer" });
        });
});


router.get("/", (req, res) => {
    db.query("SELECT * FROM tarefas", (err, resultados) => {
        if (err) return res.status(500).json({ erro: err });
        res.json(resultados);
    });
});

module.exports = router;
