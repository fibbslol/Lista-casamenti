# Lista de presentes — Bruna & Paulo

Sistema completo (servidor + banco de dados SQL) para a lista de presentes de casamento. Quando um convidado escolhe um presente, ele fica reservado no banco de dados e some para todos os outros convidados, em qualquer celular, em tempo real.

## O que tem aqui

- `server.js` — servidor (Node.js + Express) que expõe a lista de presentes e recebe as reservas
- `public/index.html` — a página que os convidados vão ver e usar
- Banco de dados **SQLite** (`data/gifts.db`) — criado automaticamente na primeira vez que o servidor roda, já com os presentes que você me passou

Não precisa mexer em nada disso. Só precisa publicar (hospedar) esse projeto na internet, e o passo a passo abaixo mostra como fazer isso de graça, sem precisar saber programar.

## Como publicar (passo a passo — Render.com, gratuito)

1. **Crie uma conta gratuita** em [render.com](https://render.com) (pode entrar com o Google).

2. **Suba este projeto para o GitHub:**
   - Crie uma conta gratuita em [github.com](https://github.com) se ainda não tiver.
   - Crie um repositório novo (botão verde "New").
   - Faça upload de todos os arquivos desta pasta para esse repositório (o GitHub tem um botão de "uploading an existing file" que permite arrastar os arquivos direto pelo navegador, sem precisar instalar nada).

3. **No Render:**
   - Clique em **"New +"** → **"Web Service"**.
   - Conecte sua conta do GitHub e selecione o repositório que você acabou de criar.
   - Em **Runtime**, escolha **Node**.
   - Em **Build Command**, deixe: `npm install`
   - Em **Start Command**, deixe: `npm start`
   - Escolha o plano **Free**.

4. **Adicione um disco persistente** (para o banco de dados não se apagar a cada atualização):
   - Ainda na configuração do serviço, procure a seção **"Disks"**.
   - Clique em **"Add Disk"**.
   - Nome: `data`
   - Mount Path: `/opt/render/project/src/data`
   - Tamanho: 1 GB (suficiente)

5. Clique em **"Create Web Service"**. O Render vai instalar tudo e publicar automaticamente. Em poucos minutos você recebe um link parecido com:
   `https://lista-presentes-bruna-paulo.onrender.com`

6. **Esse é o link que você compartilha com os convidados.** Funciona em qualquer celular, computador, e todo mundo vê a lista atualizada em tempo real.

## Observação importante

O plano gratuito do Render "dorme" depois de um tempo sem uso — quando alguém acessa o link depois de um tempo parado, a página pode demorar uns 30-50 segundos para carregar na primeira vez (ele está "acordando" o servidor). Depois disso, funciona normalmente. Se isso incomodar, o Render tem planos pagos bem baratos que eliminam essa espera.

## Se quiser testar no seu computador antes de publicar

Se tiver o Node.js instalado, dentro da pasta do projeto:

```
npm install
npm start
```

E depois abra `http://localhost:3000` no navegador.
