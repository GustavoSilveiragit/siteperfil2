// ===================================
// SISTEMA DE NAVEGAÇÃO DE ABAS
// ===================================
function mostrar(id) {
    document.querySelectorAll(".aba").forEach(function (aba) {
        aba.classList.remove("ativa");
    });

    const abaAlvo = document.getElementById(id);
    if (abaAlvo) {
        abaAlvo.classList.add("ativa");
    }
}

// ===================================
// CONTROLE DE IMAGENS (FRENTE / COSTAS)
// ===================================
function trocarPersonagem() {
    const img = document.getElementById("imgPersonagem");
    if (!img) return;
    let isFrente = img.getAttribute("data-frente") === "true";
    img.src = isFrente ? "personagem_costas.png" : "personagem.png";
    img.setAttribute("data-frente", !isFrente);
}

function trocarMecha() {
    const img = document.getElementById("imgMecha");
    if (!img) return;
    let isFrente = img.getAttribute("data-frente") === "true";
    img.src = isFrente ? "mecha_costas.png" : "mecha.png";
    img.setAttribute("data-frente", !isFrente);
}

// ===================================
// INICIALIZAÇÃO DO SISTEMA PRINCIPAL
// ===================================
window.addEventListener("DOMContentLoaded", () => {

    // 1. TABELA DE HABILIDADES (Persistência)
    const tabela = document.getElementById("tabelaHabilidades");
    if (tabela) {
        const inputs = tabela.querySelectorAll("input");
        const dados = JSON.parse(localStorage.getItem("habilidades"));

        if (dados) {
            inputs.forEach((input, i) => {
                input.value = dados[i] || "";
            });
        }

        inputs.forEach(input => {
            input.addEventListener("input", () => {
                const dadosNovos = [];
                inputs.forEach(campo => dadosNovos.push(campo.value));
                localStorage.setItem("habilidades", JSON.stringify(dadosNovos));
            });
        });
    }

    // 2. TABELA DE STATUS ORIGINAL
    const tabelaStatus = document.getElementById("tabelaStatusOriginal");
    if (tabelaStatus) {
        const inputsStatus = tabelaStatus.querySelectorAll("input");
        const dadosStatus = JSON.parse(localStorage.getItem("status"));

        if (dadosStatus) {
            inputsStatus.forEach((input, i) => {
                input.value = dadosStatus[i] || "";
            });
        }

        inputsStatus.forEach(input => {
            input.addEventListener("input", () => {
                const dados = [];
                inputsStatus.forEach(campo => dados.push(campo.value));
                localStorage.setItem("status", JSON.stringify(dados));
            });
        });
    }

    // 3. TABELA DE CLASSES
    const tabelaClasses = document.getElementById("tabelaClasses");
    if (tabelaClasses) {
        const inputsClasses = tabelaClasses.querySelectorAll("input");
        const dadosClasses = JSON.parse(localStorage.getItem("classes_niveis"));

        if (dadosClasses) {
            inputsClasses.forEach((input, i) => {
                input.value = dadosClasses[i] || "1";
            });
        }

        inputsClasses.forEach(input => {
            input.addEventListener("input", () => {
                const dados = [];
                inputsClasses.forEach(campo => dados.push(campo.value));
                localStorage.setItem("classes_niveis", JSON.stringify(dados));
            });
        });
    }

    // 4. SISTEMA DE MISSÕES DINÂMICAS
    const btnAdicionarMissao = document.getElementById("btnAdicionarMissao");
    const listaMissoesCorpo = document.getElementById("listaMissoesCorpo");
    let missoesSalvas = JSON.parse(localStorage.getItem("missoes_dinamicas")) || [];

    function renderizarMissoes() {
        if (!listaMissoesCorpo) return;
        listaMissoesCorpo.innerHTML = "";
        
        missoesSalvas.forEach((missao, index) => {
            const tr = document.createElement("tr");

            let textosRecompensa = [];
            if (missao.vida > 0) textosRecompensa.push(`❤️+${missao.vida}`);
            if (missao.agilidade > 0) textosRecompensa.push(`⚡+${missao.agilidade}`);
            if (missao.dano > 0) textosRecompensa.push(`⚔️+${missao.dano}`);
            if (missao.defesa > 0) textosRecompensa.push(`🛡️+${missao.defesa}`);

            if (textosRecompensa.length === 0) textosRecompensa.push("Nenhuma");

            tr.innerHTML = `
                <td style="color: white; font-weight: normal; text-align: left; padding-left: 15px;">${missao.nome}</td>
                <td style="color: #ffe066;">${textosRecompensa.join("  ")}</td>
                <td><button class="btn-deletar" data-index="${index}">X</button></td>
            `;
            listaMissoesCorpo.appendChild(tr);
        });

        document.querySelectorAll(".btn-deletar").forEach(botao => {
            botao.addEventListener("click", (e) => {
                const idx = e.target.getAttribute("data-index");
                missoesSalvas.splice(idx, 1);
                localStorage.setItem("missoes_dinamicas", JSON.stringify(missoesSalvas));
                renderizarMissoes();
            });
        });
    }

    if (btnAdicionarMissao) {
        btnAdicionarMissao.addEventListener("click", () => {
            const inputNome = document.getElementById("nomeNovaMissao");
            const valVida = parseInt(document.getElementById("ganhoVida").value) || 0;
            const valAgil = parseInt(document.getElementById("ganhoAgil").value) || 0;
            const valDano = parseInt(document.getElementById("ganhoDano").value) || 0;
            const valDef = parseInt(document.getElementById("ganhoDef").value) || 0;

            if (inputNome.value.trim() === "") {
                alert("Por favor, digite o nome da missão!");
                return;
            }

            const novaMissao = {
                nome: inputNome.value,
                vida: valVida,
                agilidade: valAgil,
                dano: valDano,
                defesa: valDef
            };

            missoesSalvas.push(novaMissao);
            localStorage.setItem("missoes_dinamicas", JSON.stringify(missoesSalvas));
            renderizarMissoes();

            inputNome.value = "";
            document.getElementById("ganhoVida").value = "0";
            document.getElementById("ganhoAgil").value = "0";
            document.getElementById("ganhoDano").value = "0";
            document.getElementById("ganhoDef").value = "0";
        });
    }
    renderizarMissoes();

    // 5. SISTEMA DE KAIJUS
    const containerCamposAtaques = document.getElementById("containerCamposAtaques");
    const btnAdicionarKaiju = document.getElementById("btnAdicionarKaiju");
    const listaKaijusCard = document.getElementById("listaKaijusCard");
    let kaijusSalvos = JSON.parse(localStorage.getItem("lista_kaijus")) || [];

    if (containerCamposAtaques) {
        containerCamposAtaques.innerHTML = "";
        const labelsCartas = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Q", "J", "K"];
        labelsCartas.forEach((carta, i) => {
            const div = document.createElement("div");
            div.className = "item-ataque-form";
            div.innerHTML = `<span class="tag-carta">${carta}</span><input type="text" class="input-atk-kaiju" placeholder="Ataque ${i+1}...">`;
            containerCamposAtaques.appendChild(div);
        });
    }

    function renderizarKaijus() {
        if (!listaKaijusCard) return;
        listaKaijusCard.innerHTML = "";

        kaijusSalvos.forEach((kaiju, index) => {
            const card = document.createElement("div");
            card.className = "card-kaiju";
            const imgSrc = kaiju.foto && kaiju.foto.trim() !== "" ? kaiju.foto : "kaiju_placeholder.png";

            let listaAtaquesHtml = "";
            const labelsCartas = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Q", "J", "K"];
            
            if (kaiju.ataques) {
                kaiju.ataques.forEach((atk, i) => {
                    if (atk && atk.trim() !== "") {
                        listaAtaquesHtml += `<li><strong>${labelsCartas[i]}:</strong> ${atk}</li>`;
                    }
                });
            }

            card.innerHTML = `
                <button class="btn-deletar-kaiju" data-index="${index}">X</button>
                <h2>${kaiju.nome.toUpperCase()}</h2>
                <img src="${imgSrc}" alt="${kaiju.nome}" onerror="this.src='https://placehold.co'">
                <div class="kaiju-stats-display">
                    <span>❤️ Vida: ${kaiju.vida}</span>
                    <span>⚡ Agil: ${kaiju.agilidade}</span>
                </div>
                <h4>ATAQUES:</h4>
                <ul>${listaAtaquesHtml}</ul>
            `;
            listaKaijusCard.appendChild(card);
        });

        document.querySelectorAll(".btn-deletar-kaiju").forEach(botao => {
            botao.addEventListener("click", (e) => {
                const idx = e.target.getAttribute("data-index");
                kaijusSalvos.splice(idx, 1);
                localStorage.setItem("lista_kaijus", JSON.stringify(kaijusSalvos));
                renderizarKaijus();
            });
        });
    }

    if (btnAdicionarKaiju) {
        btnAdicionarKaiju.addEventListener("click", () => {
            const nome = document.getElementById("kaijuNome").value;
            const foto = document.getElementById("kaijuFoto").value;
            const vida = document.getElementById("kaijuVida").value;
            const agil = document.getElementById("kaijuAgil").value;

            if (nome.trim() === "") {
                alert("Por favor, digite o nome do Kaiju!");
                return;
            }

            const inputsAtk = document.querySelectorAll(".input-atk-kaiju");
            const ataques = [];
            inputsAtk.forEach(input => ataques.push(input.value));

            const novoKaiju = { nome, foto, vida, agilidade: agil, ataques };
    kaijusSalvos.push(novoKaiju);
    localStorage.setItem("lista_kaijus", JSON.stringify(kaijusSalvos));
    renderizarKaijus();
    
    document.getElementById("kaijuNome").value = "";
    document.getElementById("kaijuFoto").value = "";
    document.getElementById("kaijuVida").value = "0";
    document.getElementById("kaijuAgil").value = "0";
    inputsAtk.forEach(input => input.value = "");
  });
}

renderizarKaijus();

// ===================================
// 6. SISTEMA DE MECHAS DINÂMICOS
// ===================================
const btnAdicionarMecha = document.getElementById("btnAdicionarMecha");
const listaMechasCard = document.getElementById("listaMechasCard");
let mechasSalvos = JSON.parse(localStorage.getItem("lista_mechas")) || [];

function renderizarMechas() {
  if (!listaMechasCard) return;
  listaMechasCard.innerHTML = "";

  mechasSalvos.forEach((mecha, index) => {
    const card = document.createElement("div");
    card.className = "card-mecha";
    const imgSrc = mecha.foto && mecha.foto.trim() !== "" ? mecha.foto : "mecha_placeholder.png";
    
    card.innerHTML = `
      <button class="btn-deletar-mecha" data-index="${index}">X</button>
      <h2>${mecha.nome.toUpperCase()}</h2>
      <img src="${imgSrc}" alt="${mecha.nome}" onerror="this.src='https://placehold.co'">
      <div class="mecha-stats-grid">
        <span>❤️ <strong>Vida:</strong> ${mecha.vida}</span>
        <span>⚡ <strong>Agil:</strong> ${mecha.agilidade}</span>
        <span>⚔️ <strong>Dano:</strong> ${mecha.dano}</span>
        <span>🛡️ <strong>Def:</strong> ${mecha.defesa}</span>
      </div>
    `;
    listaMechasCard.appendChild(card);
  });

  document.querySelectorAll(".btn-deletar-mecha").forEach(botao => {
    botao.addEventListener("click", (e) => {
      const idx = e.target.getAttribute("data-index");
      mechasSalvos.splice(idx, 1);
      localStorage.setItem("lista_mechas", JSON.stringify(mechasSalvos));
      renderizarMechas();
    });
  });
}

if (btnAdicionarMecha) {
  btnAdicionarMecha.addEventListener("click", () => {
    const nome = document.getElementById("mechaNome").value;
    const foto = document.getElementById("mechaFoto").value;
    const vida = document.getElementById("mechaVida").value;
    const agil = document.getElementById("mechaAgil").value;
    const dano = document.getElementById("mechaDano").value;
    const defesa = document.getElementById("mechaDefesa").value;

    if (nome.trim() === "") {
      alert("Por favor, digite o nome do Mecha!");
      return;
    }

    const novoMecha = {
      nome: nome,
      foto: foto,
      vida: vida,
      agilidade: agil,
      dano: dano,
      defesa: defesa
    };

    mechasSalvos.push(novoMecha);
    localStorage.setItem("lista_mechas", JSON.stringify(mechasSalvos));
    renderizarMechas();

    // Limpa o formulário de mechas
    document.getElementById("mechaNome").value = "";
    document.getElementById("mechaFoto").value = "";
    document.getElementById("mechaVida").value = "0";
    document.getElementById("mechaAgil").value = "0";
    document.getElementById("mechaDano").value = "0";
    document.getElementById("mechaDefesa").value = "0";
  });
}

renderizarMechas();
})