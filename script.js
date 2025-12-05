// ===========================================================
// 1) PEGAR TODOS OS ELEMENTOS DO HTML
// ===========================================================
let searchInput = document.getElementById("searchInput");
let result = document.getElementById("result");
let productList = document.getElementById("productList");

// Inputs para adicionar
let addName = document.getElementById("addName");
let addQty = document.getElementById("addQty");

// Inputs para atualizar
let updateName = document.getElementById("updateName");
let updateQty = document.getElementById("updateQty");

// Input para excluir
let deleteName = document.getElementById("deleteName");



// ===========================================================
// 2) CARREGAR LISTA DO localStorage OU CRIAR UMA LISTA NOVA
// ===========================================================
let products = JSON.parse(localStorage.getItem("products")) || [
    { name: "Arroz", qty: 3 },
    { name: "Feijão", qty: 0 },
    { name: "Açúcar", qty: 6 },
];


// ===========================================================
// 3) FUNÇÃO PARA SALVAR NO LOCALSTORAGE
// ===========================================================
function saveStorage() {
    localStorage.setItem("products", JSON.stringify(products));
}


// ===========================================================
// 4) MOSTRAR LISTA NA TELA
// ===========================================================
function showProducts() {
    productList.innerHTML = "";

    products.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} — ${item.qty} unidades`;
        productList.appendChild(li);
    });
}

showProducts();



// ===========================================================
// 5) PESQUISAR PRODUTO
// ===========================================================
function searchProduct() {
    let name = searchInput.value.toLowerCase();
    let found = false;

    for (let i = 0; i < products.length; i++) {

        if (products[i].name.toLowerCase() === name) {
            found = true;

            if (products[i].qty === 0) {
                result.textContent = `❌ ${products[i].name} está ESGOTADO!`;
            } 
            else if (products[i].qty < 5) {
                result.textContent = `⚠️ ${products[i].name} está com ESTOQUE BAIXO (${products[i].qty})`;
            } 
            else {
                result.textContent = `✔ ${products[i].name} está DISPONÍVEL (${products[i].qty})`;
            }

            break;
        }
    }

    if (!found) {
        result.textContent = "Produto não encontrado.";
    }
}



// ===========================================================
// 6) ADICIONAR PRODUTO
// ===========================================================
function addProduct() {
    let name = addName.value.trim();
    let qty = Number(addQty.value);

    if (name === "" || isNaN(qty) || qty < 0) {
        alert("Preencha corretamente!");
        return;
    }

    // verificar duplicado
    for (let i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase() === name.toLowerCase()) {
            alert("Esse produto já existe, use atualizar!");
            return;
        }
    }

    // adicionar
    products.push({ name, qty });

    saveStorage();
    showProducts();

    addName.value = "";
    addQty.value = "";
}



// ===========================================================
// 7) ATUALIZAR PRODUTO
// ===========================================================
function updateProduct() {
    let name = updateName.value.trim();
    let qty = Number(updateQty.value);

    if (name === "" || isNaN(qty) || qty < 0) {
        alert("Preencha corretamente!");
        return;
    }

    let found = false;

    for (let i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase() === name.toLowerCase()) {
            products[i].qty = qty;
            found = true;
            break;
        }
    }

    if (!found) {
        alert("Produto não encontrado.");
        return;
    }

    saveStorage();
    showProducts();

    updateName.value = "";
    updateQty.value = "";
}



// ===========================================================
// 8) EXCLUIR PRODUTO
// ===========================================================
function deleteProduct() {
    let name = deleteName.value.trim().toLowerCase();
    let index = -1;

    for (let i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase() === name) {
            index = i;
            break;
        }
    }

    if (index === -1) {
        alert("Produto não encontrado.");
        return;
    }

    // remover 
    products.splice(index, 1);

    saveStorage();
    showProducts();

    deleteName.value = "";
}



// ===========================================================
// 9) ORDENAR POR NOME
// ===========================================================
function sortProducts() {
    products.sort((a, b) => a.name.localeCompare(b.name));

    saveStorage();
    showProducts();
}