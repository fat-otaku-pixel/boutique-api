import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(bodyParser.json());
app.use(cors());

let utilisateurs = [];

app.post("/api/register", (req, res) => {
  const { nom, email, password } = req.body;
  utilisateurs.push({ nom, email, password });
  res.json({ message: "Utilisateur créé avec succès !" });
});

app.get("/api/users", (req, res) => {
  res.json(utilisateurs);
});

app.listen(process.env.PORT || 10000, () => console.log("API démarrée sur Render"));