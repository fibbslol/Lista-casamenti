const express = require("express");
const cors = require("cors");
const path = require("path");
const { createClient } = require("@libsql/client");

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN
});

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

async function initDb() {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS items (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      sort_order INTEGER NOT NULL
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS claims (
      item_id TEXT PRIMARY KEY,
      guest_name TEXT NOT NULL,
      claimed_at TEXT NOT NULL,
      FOREIGN KEY (item_id) REFERENCES items(id)
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);

  const countResult = await client.execute("SELECT COUNT(*) AS c FROM items");
  const count = Number(countResult.rows[0].c);

  if (count === 0) {
    for (let i = 0; i < ITEMS.length; i++) {
      const [id, name, category] = ITEMS[i];
      await client.execute({
        sql: "INSERT INTO items (id, name, category, sort_order) VALUES (?, ?, ?, ?)",
        args: [id, name, category, i]
      });
    }
    console.log(`Banco de dados populado com ${ITEMS.length} presentes.`);
  }

  // Reset de reservas controlado por variável de ambiente — roda no máximo UMA vez.
  // Para usar: no painel do Render, defina RESET_CLAIMS_ON_BOOT=true e reimplante.
  // O controle fica salvo no próprio banco (tabela meta), então mesmo reiniciando
  // o serviço várias vezes, o reset não se repete sozinho.
  if (process.env.RESET_CLAIMS_ON_BOOT === "true") {
    const marker = await client.execute({
      sql: "SELECT value FROM meta WHERE key = ?",
      args: ["reset_claims_done"]
    });
    if (marker.rows.length === 0) {
      const result = await client.execute("DELETE FROM claims");
      await client.execute({
        sql: "INSERT INTO meta (key, value) VALUES (?, ?)",
        args: ["reset_claims_done", new Date().toISOString()]
      });
      console.log(`RESET_CLAIMS_ON_BOOT ativo: ${result.rowsAffected} reserva(s) removida(s). Este reset não vai se repetir.`);
    }
  }
}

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

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/gifts", async (req, res) => {
  try {
    const result = await client.execute(`
      SELECT items.id, items.name, items.category, claims.guest_name, claims.claimed_at
      FROM items
      LEFT JOIN claims ON claims.item_id = items.id
      ORDER BY items.sort_order ASC
    `);

    const gifts = result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      category: row.category,
      claimedBy: row.guest_name || null,
      claimedAt: row.claimed_at || null
    }));

    res.json({ gifts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao carregar a lista de presentes." });
  }
});

app.post("/api/claim", async (req, res) => {
  try {
    const { item_id, guest_name } = req.body || {};

    if (!item_id || !guest_name || !guest_name.trim()) {
      return res.status(400).json({ error: "item_id e guest_name são obrigatórios." });
    }

    const itemResult = await client.execute({
      sql: "SELECT id FROM items WHERE id = ?",
      args: [item_id]
    });
    if (itemResult.rows.length === 0) {
      return res.status(404).json({ error: "Presente não encontrado." });
    }

    const existingClaim = await client.execute({
      sql: "SELECT guest_name FROM claims WHERE item_id = ?",
      args: [item_id]
    });
    if (existingClaim.rows.length > 0) {
      return res.status(409).json({
        error: "Este presente já foi escolhido.",
        claimedBy: existingClaim.rows[0].guest_name
      });
    }

    const claimedAt = new Date().toISOString();
    try {
      await client.execute({
        sql: "INSERT INTO claims (item_id, guest_name, claimed_at) VALUES (?, ?, ?)",
        args: [item_id, guest_name.trim(), claimedAt]
      });
    } catch (err) {
      return res.status(409).json({ error: "Este presente já foi escolhido." });
    }

    res.json({ ok: true, item_id, guest_name: guest_name.trim(), claimedAt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao reservar o presente." });
  }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Reset de todas as reservas (mantém a lista de presentes intacta).
// Usado pela página escondida /admin.html — exige a senha em ADMIN_KEY.
app.post("/api/admin/reset-claims", async (req, res) => {
  if (!checkAdminKey(req, res)) return;
  try {
    const result = await client.execute("DELETE FROM claims");
    res.json({ ok: true, removed: result.rowsAffected });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao resetar reservas." });
  }
});

// Lista de categorias já existentes (para o formulário de adicionar produto).
app.get("/api/admin/categories", async (req, res) => {
  if (!checkAdminKey(req, res)) return;
  try {
    const result = await client.execute("SELECT DISTINCT category FROM items ORDER BY category ASC");
    res.json({ categories: result.rows.map((r) => r.category) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao carregar categorias." });
  }
});

// Adiciona um novo produto à lista.
app.post("/api/admin/items", async (req, res) => {
  if (!checkAdminKey(req, res)) return;

  try {
    const { name, category } = req.body || {};
    if (!name || !name.trim() || !category || !category.trim()) {
      return res.status(400).json({ error: "Nome e categoria são obrigatórios." });
    }

    let id = slugify(name);
    if (!id) {
      return res.status(400).json({ error: "Nome inválido." });
    }

    const existing = await client.execute({
      sql: "SELECT id FROM items WHERE id = ?",
      args: [id]
    });
    if (existing.rows.length > 0) {
      id = `${id}_${Date.now()}`;
    }

    const maxOrderResult = await client.execute("SELECT MAX(sort_order) AS m FROM items");
    const maxOrder = Number(maxOrderResult.rows[0].m) || 0;

    await client.execute({
      sql: "INSERT INTO items (id, name, category, sort_order) VALUES (?, ?, ?, ?)",
      args: [id, name.trim(), category.trim(), maxOrder + 1]
    });

    res.json({ ok: true, id, name: name.trim(), category: category.trim() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao adicionar produto." });
  }
});

// Remove um produto (e a reserva associada, se houver).
app.delete("/api/admin/items/:id", async (req, res) => {
  if (!checkAdminKey(req, res)) return;

  try {
    const { id } = req.params;
    const item = await client.execute({
      sql: "SELECT id FROM items WHERE id = ?",
      args: [id]
    });
    if (item.rows.length === 0) {
      return res.status(404).json({ error: "Produto não encontrado." });
    }

    await client.execute({ sql: "DELETE FROM claims WHERE item_id = ?", args: [id] });
    await client.execute({ sql: "DELETE FROM items WHERE id = ?", args: [id] });

    res.json({ ok: true, id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao remover produto." });
  }
});

const PORT = process.env.PORT || 3000;

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erro ao iniciar o banco de dados:", err);
    process.exit(1);
  });
