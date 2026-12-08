/* --------------------- botao hamburguer ---------------------------- */

const btnHamb = document.querySelector("#hamb");
const nav = document.querySelector(".nav-mobile");

if (btnHamb) {
    btnHamb.addEventListener("click", () =>{
        btnHamb.classList.toggle("open");
        nav.classList.toggle("open");
    })
}

const modal = document.querySelector("#clube");
const modalMobile = document.querySelector(".link-participar");

if (modal) {
    
    const fecharModal = document.getElementById("fechar-modal");
    const abrirModal = document.querySelector(".participar-clube");
    
    if (modalMobile) {
            modalMobile.addEventListener("click", () => {
            modal.showModal();
        });
    }

    abrirModal.addEventListener("click", () => {
        modal.showModal();
    });

    fecharModal.addEventListener("click", () => {
        modal.close();
    });
}


/* ------------- padrão footer com nome e data atual ----------------- */

const ano = document.querySelector('#anoAtual');
const data = document.querySelector('#ultimaMoficacao');

const hoje = new Date();

let dataCompleta = new Intl.DateTimeFormat('pt-BR', {
    day: "2-digit", 
    weekday: "long", 
    month: "long", 
    year: "numeric"
}).format(hoje);

if (ano && data) {
    ano.innerHTML = hoje.getFullYear();
    data.innerHTML = `Última modificação: ${dataCompleta}`;
}

/* ------------ percorrendo array e criando options ------------------ */

const entrega = [
    "deixarei meu item na loja para instalação do material",
    "entrega no meu endereço",
    "instalação no meu endereço",    
    "retirar no balcão"
]

function criarOptions(arrayOptions) {
    let select = document.querySelector("select");
    if (!select) return;

    arrayOptions.forEach(option => {
        let saida = document.createElement("option");
        
        saida.textContent = option;        
        select.appendChild(saida);
    });
}

criarOptions(entrega);

/* ------------------ pagina formulario enviado ----------------------- */

const info = new URLSearchParams(window.location.search);
const dadosOrcamento = document.querySelector("#dados-orcamento");

if (dadosOrcamento) {
    dadosOrcamento.innerHTML = `
    <p>Nome: <span>${info.get('nome')}</span></p>
    <p>E-mail: <span>${info.get('email')}</span></p>
    <p>Cidade / Estado: <span>${info.get('cidade')}</span></p>
    <p>WhatsApp: <span>${info.get('tel')}</span></p>

    <p>Adesivo personalizado: <span>${info.get('adesivo') ? `SIM` : `NÃO`}</span></p>
    <p>Banner: <span>${info.get('banner') ? `SIM` : `NÃO`}</span></p>
    <p>Envelopamento: <span>${info.get('envelopamento') ? `SIM` : `NÃO`}</span></p>
    <p>Fachada: <span>${info.get('fachada') ? `SIM` : `NÃO`}</span></p>
    <p>Faixa: <span>${info.get('faixa') ? `SIM` : `NÃO`}</span></p>
    <p>Impressão digital: <span>${info.get('impressao') ? `SIM` : `NÃO`}</span></p>
    <p>Material gráfico: <span>${info.get('cartao') ? `SIM` : `NÃO`}</span></p>
    <p>Papel de parede: <span>${info.get('papeis-parede') ? `SIM` : `NÃO`}</span></p>
    <p>Placa: <span>${info.get('placa') ? `SIM` : `NÃO`}</span></p>
    <p>Vitrine: <span>${info.get('vitrines') ? `SIM` : `NÃO`}</span></p>

    <p>Especificações: <span>${info.get('mensagem')}</span></p>
    <p>Saída do material: <span>${info.get('serviços')}</span></p>
    <p>Comprovante: <span>${info.get('pagamento')}</span></p>
`;
}


/* ------------------ criando cards da imagens ------------------------ */

async function carregarServicos() {    
    try {
        const resposta = await fetch("dados-json/dados.json");
        const dados = await resposta.json();

        criarCards(dados.servicos);

    } catch (erro) {
        console.log(erro);
    }
}

function criarCards(fotos) {
    const container = document.querySelector(".container-cards");
    if (container) {
        fotos.forEach(foto => {

            let card = document.createElement("section");        
            let figure = document.createElement("figure");
            let img = document.createElement("img");
            let figcaption = document.createElement("figcaption");
            let cliente = document.createElement("p");
            let material = document.createElement("p");
    
            card.classList.add("cards");
    
            img.setAttribute("src", foto.urlFoto);
            img.setAttribute("alt", foto.alt);
            img.setAttribute("loading", "lazy");
            figcaption.textContent = foto.legenda;
            cliente.innerHTML = foto.cliente;
            material.innerHTML = foto.material;
    
            figure.appendChild(img);
            figure.appendChild(figcaption);
            card.appendChild(figure);
            card.appendChild(cliente);
            card.appendChild(material);
            

            container.appendChild(card);
        })
    }    
};

carregarServicos();

/* ----------------------- local storage ----------------------------- */

visitasElement = document.querySelector(".visitas");

let numVisitas = Number(window.localStorage.getItem("numVisitas-ls")) || 0;

if (visitasElement) {
    if (numVisitas !== 0) {
        visitasElement.textContent = numVisitas;
    } else {
        visitasElement.textContent = `0`;
    }
    
    numVisitas++;
    
    localStorage.setItem("numVisitas-ls", numVisitas);    
}

