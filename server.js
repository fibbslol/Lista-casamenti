const express = require("express");
const cors = require("cors");
const path = require("path");
const Database = require("better-sqlite3");

const DB_PATH = process.env.DB_PATH || path.join(__dirname, "data", "gifts.db");

const fs = require("fs");
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    sort_order INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS claims (
    item_id TEXT PRIMARY KEY,
    guest_name TEXT NOT NULL,
    claimed_at TEXT NOT NULL,
    FOREIGN KEY (item_id) REFERENCES items(id)
  );
`);

// Reset de reservas controlado por variável de ambiente — roda no máximo UMA vez.
// Para usar: no painel do Render, defina RESET_CLAIMS_ON_BOOT=true e reimplante.
// Depois disso, mesmo que a variável continue "true", o reset NÃO roda de novo,
// porque um arquivo de controle (reset.done) é criado após a primeira execução.
const resetMarkerPath = path.join(dataDir, "reset.done");
if (process.env.RESET_CLAIMS_ON_BOOT === "true" && !fs.existsSync(resetMarkerPath)) {
  const removed = db.prepare("DELETE FROM claims").run().changes;
  fs.writeFileSync(resetMarkerPath, new Date().toISOString());
  console.log(`RESET_CLAIMS_ON_BOOT ativo: ${removed} reserva(s) removida(s). Este reset não vai se repetir.`);
}

const ITEMS = [
  ["aparelho_jantar_completo", "Aparelho de jantar completo", "Mesa posta"],
  ["pratos_fundos", "Jogo de pratos fundos", "Mesa posta"],
  ["pratos_rasos", "Jogo de pratos rasos", "Mesa posta"],
  ["pratos_sobremesa", "Jogo de pratos sobremesa", "Mesa posta"],
  ["bowls", "Bowls", "Mesa posta"],
  ["travessas", "Travessas", "Mesa posta"],
  ["pratos_bolo", "Pratos para bolo", "Mesa posta"],
  ["xicaras_cafe", "Jogo de xícaras de café", "Mesa posta"],
  ["xicaras_cha", "Jogo de xícaras de chá", "Mesa posta"],
  ["canecas", "Canecas", "Mesa posta"],
  ["copos_agua", "Copos de água", "Mesa posta"],
  ["tacas_vinho", "Taças de vinho", "Mesa posta"],
  ["tacas_espumante", "Taças de espumante", "Mesa posta"],
  ["tacas_agua", "Taças de água", "Mesa posta"],
  ["jogo_sobremesa", "Jogo de sobremesa", "Mesa posta"],
  ["sousplats", "Sousplats", "Mesa posta"],
  ["jogos_americanos", "Jogos americanos", "Mesa posta"],
  ["guardanapos_tecido", "Guardanapos de tecido", "Mesa posta"],
  ["porta_guardanapos", "Porta-guardanapos", "Mesa posta"],
  ["bandejas", "Bandejas", "Mesa posta"],
  ["faqueiro_completo", "Faqueiro completo", "Mesa posta"],

  ["panelas_antiaderentes", "Jogo de panelas antiaderentes", "Panelas e preparo"],
  ["panelas_inox", "Jogo de panelas inox", "Panelas e preparo"],
  ["frigideira_grande", "Frigideira grande", "Panelas e preparo"],
  ["frigideira_pequena", "Frigideira pequena", "Panelas e preparo"],
  ["panela_pressao", "Panela de pressão", "Panelas e preparo"],
  ["panela_eletrica", "Panela elétrica", "Panelas e preparo"],
  ["assadeiras_vidro", "Assadeiras de vidro", "Panelas e preparo"],
  ["refratarios_vidro", "Refratários de vidro", "Panelas e preparo"],

  ["cafeteira_eletrica", "Cafeteira elétrica", "Eletroportáteis"],
  ["cafeteira_capsula", "Cafeteira de cápsula", "Eletroportáteis"],
  ["maquina_cafe_expresso", "Máquina de café expresso", "Eletroportáteis"],
  ["chaleira_eletrica", "Chaleira elétrica", "Eletroportáteis"],
  ["liquidificador", "Liquidificador", "Eletroportáteis"],
  ["batedeira", "Batedeira", "Eletroportáteis"],
  ["air_fryer", "Air fryer", "Eletroportáteis"],
  ["sanduicheira", "Sanduicheira", "Eletroportáteis"],
  ["torradeira", "Torradeira", "Eletroportáteis"],
  ["grill_eletrico", "Grill elétrico", "Eletroportáteis"],
  ["panificadora", "Panificadora", "Eletroportáteis"],
  ["processador_alimentos", "Processador de alimentos", "Eletroportáteis"],
  ["espremedor_frutas", "Espremedor de frutas", "Eletroportáteis"],
  ["maquina_waffle", "Máquina de waffle", "Eletroportáteis"],
  ["robo_aspirador", "Robô aspirador", "Eletroportáteis"],
  ["ferro_passar", "Ferro de passar", "Eletroportáteis"],
  ["vaporizador_roupas", "Vaporizador de roupas", "Eletroportáteis"],
  ["potes_organizadores", "Jogo de potes organizadores", "Eletroportáteis"],

  ["jogo_cama_casal", "Jogo de cama casal", "Quarto"],
  ["jogo_lencol", "Jogo de lençol", "Quarto"],
  ["edredom", "Edredom", "Quarto"],
  ["colcha", "Colcha", "Quarto"],
  ["manta_cama", "Manta para cama", "Quarto"],
  ["cobertor", "Cobertor", "Quarto"],
  ["travesseiros", "Travesseiros", "Quarto"],
  ["protetor_colchao", "Protetor de colchão", "Quarto"],
  ["protetor_travesseiro", "Protetor de travesseiro", "Quarto"],
  ["almofadas", "Almofadas", "Quarto"],
  ["saia_cama", "Saia para cama", "Quarto"],

  ["toalhas_banho_casal", "Jogo de toalhas casal", "Banho"],
  ["toalhas_banho_avulsas", "Toalhas de banho avulsas", "Banho"],
  ["toalhas_rosto", "Toalhas de rosto", "Banho"],

  ["jogo_churrasco", "Jogo de churrasco", "Servir e churrasco"],
  ["tabua_frios", "Tábua para frios", "Servir e churrasco"],
  ["queijeira", "Queijeira", "Servir e churrasco"],
  ["petisqueiras", "Petisqueiras", "Servir e churrasco"],
  ["travessas_servir", "Travessas para servir", "Servir e churrasco"],
  ["jarra_agua", "Jarra de água", "Servir e churrasco"],
  ["jarra_suco", "Jarra de suco", "Servir e churrasco"],
  ["garrafa_termica", "Garrafa térmica", "Servir e churrasco"],
  ["adega_climatizada", "Adega climatizada", "Servir e churrasco"],
  ["kit_churrasco", "Kit churrasco", "Servir e churrasco"],

  ["smart_tv", "Smart TV", "Eletrônicos"],
  ["caixa_som", "Caixa de som", "Eletrônicos"],
  ["alexa", "Alexa", "Eletrônicos"],
  ["chromecast", "Chromecast", "Eletrônicos"],
  ["camera_seguranca", "Câmera de segurança", "Eletrônicos"],

  ["geladeira", "Geladeira", "Grandes eletrodomésticos"],
  ["cooktop", "Cooktop", "Grandes eletrodomésticos"],
  ["forno_eletrico", "Forno elétrico", "Grandes eletrodomésticos"],
  ["microondas", "Micro-ondas", "Grandes eletrodomésticos"],
  ["lava_loucas", "Lava-louças", "Grandes eletrodomésticos"],
  ["maquina_lavar", "Máquina de lavar", "Grandes eletrodomésticos"],

  ["sofa", "Sofá", "Móveis"],
  ["mesa_jantar", "Mesa de jantar", "Móveis"],
  ["cadeiras", "Cadeiras", "Móveis"]
];

const countRow = db.prepare("SELECT COUNT(*) AS c FROM items").get();
if (countRow.c === 0) {
  const insert = db.prepare(
    "INSERT INTO items (id, name, category, sort_order) VALUES (?, ?, ?, ?)"
  );
  const insertMany = db.transaction((rows) => {
    rows.forEach((row, index) => {
      insert.run(row[0], row[1], row[2], index);
    });
  });
  insertMany(ITEMS);
  console.log(`Banco de dados criado com ${ITEMS.length} presentes.`);
}

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/gifts", (req, res) => {
  const rows = db
    .prepare(
      `SELECT items.id, items.name, items.category, claims.guest_name, claims.claimed_at
       FROM items
       LEFT JOIN claims ON claims.item_id = items.id
       ORDER BY items.sort_order ASC`
    )
    .all();

  const gifts = rows.map((row) => ({
    id: row.id,
    name: row.name,
    category: row.category,
    claimedBy: row.guest_name || null,
    claimedAt: row.claimed_at || null
  }));

  res.json({ gifts });
});

app.post("/api/claim", (req, res) => {
  const { item_id, guest_name } = req.body || {};

  if (!item_id || !guest_name || !guest_name.trim()) {
    return res.status(400).json({ error: "item_id e guest_name são obrigatórios." });
  }

  const item = db.prepare("SELECT id FROM items WHERE id = ?").get(item_id);
  if (!item) {
    return res.status(404).json({ error: "Presente não encontrado." });
  }

  const existingClaim = db.prepare("SELECT * FROM claims WHERE item_id = ?").get(item_id);
  if (existingClaim) {
    return res.status(409).json({
      error: "Este presente já foi escolhido.",
      claimedBy: existingClaim.guest_name
    });
  }

  const claimedAt = new Date().toISOString();
  try {
    db.prepare(
      "INSERT INTO claims (item_id, guest_name, claimed_at) VALUES (?, ?, ?)"
    ).run(item_id, guest_name.trim(), claimedAt);
  } catch (err) {
    return res.status(409).json({ error: "Este presente já foi escolhido." });
  }

  res.json({ ok: true, item_id, guest_name: guest_name.trim(), claimedAt });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

function checkAdminKey(req, res) {
  const providedKey = (req.headers["x-admin-key"] || "").trim();
  const adminKey = process.env.ADMIN_KEY;

  if (!adminKey) {
    res.status(500).json({ error: "ADMIN_KEY não configurada no servidor." });
    return false;
  }
  if (providedKey !== adminKey) {
    res.status(401).json({ error: "Senha incorreta." });
    return false;
  }
  return true;
}

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

// Reset de todas as reservas (mantém a lista de presentes intacta).
// Usado pela página escondida /admin.html — exige a senha em ADMIN_KEY.
app.post("/api/admin/reset-claims", (req, res) => {
  if (!checkAdminKey(req, res)) return;
  const removed = db.prepare("DELETE FROM claims").run().changes;
  res.json({ ok: true, removed });
});

// Lista de categorias já existentes (para o formulário de adicionar produto).
app.get("/api/admin/categories", (req, res) => {
  if (!checkAdminKey(req, res)) return;
  const rows = db
    .prepare("SELECT DISTINCT category FROM items ORDER BY category ASC")
    .all();
  res.json({ categories: rows.map((r) => r.category) });
});

// Adiciona um novo produto à lista.
app.post("/api/admin/items", (req, res) => {
  if (!checkAdminKey(req, res)) return;

  const { name, category } = req.body || {};
  if (!name || !name.trim() || !category || !category.trim()) {
    return res.status(400).json({ error: "Nome e categoria são obrigatórios." });
  }

  let id = slugify(name);
  if (!id) {
    return res.status(400).json({ error: "Nome inválido." });
  }
  const existing = db.prepare("SELECT id FROM items WHERE id = ?").get(id);
  if (existing) {
    id = `${id}_${Date.now()}`;
  }

  const maxOrder = db.prepare("SELECT MAX(sort_order) AS m FROM items").get().m || 0;

  db.prepare(
    "INSERT INTO items (id, name, category, sort_order) VALUES (?, ?, ?, ?)"
  ).run(id, name.trim(), category.trim(), maxOrder + 1);

  res.json({ ok: true, id, name: name.trim(), category: category.trim() });
});

// Remove um produto (e a reserva associada, se houver).
app.delete("/api/admin/items/:id", (req, res) => {
  if (!checkAdminKey(req, res)) return;

  const { id } = req.params;
  const item = db.prepare("SELECT id FROM items WHERE id = ?").get(id);
  if (!item) {
    return res.status(404).json({ error: "Produto não encontrado." });
  }

  db.prepare("DELETE FROM claims WHERE item_id = ?").run(id);
  db.prepare("DELETE FROM items WHERE id = ?").run(id);

  res.json({ ok: true, id });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
