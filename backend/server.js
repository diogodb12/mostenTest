import express from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const file = join(__dirname, "db.json");
const defaultData = { filmes: [] };
const adapter = new JSONFile(file);
const db = new Low(adapter, defaultData);

await db.read();

app.get("/filmes", (req, res) => {
  res.json(db.data.filmes);
});

app.post("/filmes", async (req, res) => {
  let novoFilme = {
    ...req.body,
    id: Date.now().toString(),
    gostei: 0,
    naoGostei: 0
  };
  db.data.filmes.push(novoFilme);
  await db.write();
  res.json({ msg: "Filme adicionado", filme: novoFilme });
});


app.post("/filmes/:id/vote", async (req, res) => {
    const filmeId = req.params.id;
    const { tipoVoto } = req.body;

    const filme = db.data.filmes.find(f => f.id === filmeId);

    if (filme) {
        if (tipoVoto === "gostei") {
            filme.gostei = (filme.gostei || 0) + 1;
        } else if (tipoVoto === "naoGostei") {
            filme.naoGostei = (filme.naoGostei || 0) + 1;
        }
        await db.write();
        res.json({ msg: "Voto registrado com sucesso", filme });
    } else {
        res.status(404).json({ msg: "Filme não encontrado" });
    }
});

app.listen(port, () => {
  console.log("Servidor rodando na porta " + port);
});