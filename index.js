let insertButton = document.getElementById("insert");
let editButton = document.getElementById("edit");
let delteButton = document.getElementById("delete");
let selectButton = document.getElementById("select");
let cart = JSON.parse(localStorage.getItem("cartList")) || [];
let insertProductCode = document.getElementById("productCode");
let productName = document.getElementById("productName");
let productQuantity = document.getElementById("productQuantity");
let findProductCode = document.getElementById("findProductCode");
let inputDiv = document.getElementById("inputDiv");
let findDiv = document.getElementById("findDiv");
let report = document.createElement("p");
let table = document.createElement("table");

/////////////////Itraukti produkta///////////////////

insertButton.addEventListener("click", () => {
  const requiredInputs = [insertProductCode, productName, productQuantity]; //sukuriamas masyvas su inputais, kurie turi buti uzpildyti

  let allFilled = true;

  requiredInputs.forEach((input) => {
    //einama per kiekviena inputa masyve
    if (input.value.trim() === "") {
      //jeigu laukelis tuscias, gaunam rezultata, false, kad ne viskas uzpildyta
      allFilled = false;
    }
  });

  if (allFilled) {
    //tikrinama ar reiksme true(ar visi laukai uzpildyti)
    const foundProductCode = cart.some(
      (item) => item.id === Number(insertProductCode.value) //tikrinama ar produktas su tokiu id egzistuoja masyve
    );
    if (foundProductCode) {
      //jeigu egzistuoja
      inputDiv.appendChild(report);
      report.textContent =
        "The product code is already entered. Please correct the existing one.";
    } else {
      report.textContent = "";
      inputDiv.appendChild(report); //jeigu neegzistuoja sukuriamas naujas objektas ir idedamas i masyva
      cart.push({
        id: Number(insertProductCode.value),
        name: productName.value.trim(),
        quantity: Number(productQuantity.value),
      });
    }
  } else {
    //jeigu bent vienas laukas neuzpildytas
    inputDiv.appendChild(report);
    report.textContent = "Please fill all fields";
  }
  generateTable();
  localStorage.setItem("cartList", JSON.stringify(cart));
});

///////////////////Redaguoti produkta//////////////////
editButton.addEventListener("click", () => {
  let index = cart.findIndex(
    (element) => element.id === Number(insertProductCode.value)
  );
  if (index !== -1) {
    //tikrinama ar produktas rastas masyve
    report.textContent = "";
    inputDiv.appendChild(report);
    cart[index].name = productName.value.trim();
    cart[index].quantity = Number(productQuantity.value);
  } else {
    inputDiv.appendChild(report);
    report.textContent = "Wrong product code";
  }
  generateTable();
  localStorage.setItem("cartList", JSON.stringify(cart));
});

////////Surasti produkta//////////
select.addEventListener("click", () => {
  let index = cart.findIndex(
    (element) => element.id === Number(findProductCode.value)
  );
  if (index !== -1) {
    let product = cart[index];
    report.textContent = "";
    findDiv.appendChild(report);
    generateSelectTable(product);
  } else {
    selectTableDiv.innerHTML = "";
    findDiv.appendChild(report);
    report.textContent = "This product doesn't exist";
  }
});

///////Istrinti produkta////////////////
let selectTableDiv = document.getElementById("selectTableDiv");

delteButton.addEventListener("click", () => {
  const deleteId = Number(insertProductCode.value);
  let index = cart.findIndex(
    (element) => element.id === Number(insertProductCode.value)
  );
  if (index !== -1) {
    report.textContent = "";
    inputDiv.appendChild(report);
    cart.splice(index, 1);
    generateTable();
    localStorage.setItem("cartList", JSON.stringify(cart));

    //tikrinama select lentele
    const selectTable = selectTableDiv.querySelector("table");
    if (selectTable && Number(selectTable.dataset.productId) === deleteId) {
      selectTableDiv.innerHTML = ""; // išvalom lentelę tik jei sutampa ID
    }
  } else {
    inputDiv.appendChild(report);
    report.textContent = "Wrong product code";
  }
});

///Funkcija sukurti insert lentele
function generateTable() {
  table.innerHTML = ""; // išvalom seną turinį

  // Sukuriam lentelės header, jeigu masyve yra bent vienas elementas
  if (cart.length > 0) {
    const headerRow = document.createElement("tr");
    Object.keys(cart[0]).forEach((key) => {
      const th = document.createElement("th");
      th.textContent = key.toUpperCase();
      th.style.border = "1px solid black";
      th.style.height = "50px";
      headerRow.appendChild(th);
    });
    table.appendChild(headerRow);
  }

  // Sukuriam eiles kiekvienam produktui
  cart.forEach((item) => {
    const row = document.createElement("tr");
    Object.values(item).forEach((value) => {
      const td = document.createElement("td");
      td.style.border = "1px solid black";
      td.style.height = "50px";
      td.textContent = value;
      row.appendChild(td);
    });
    table.appendChild(row);
    table.style.width = "100%";
    table.style.marginTop = "10px";
  });
  inputDiv.appendChild(table);
}

//Funkcija sukurti find lentele
function generateSelectTable(product) {
  const table1 = document.createElement("table");
  table1.innerHTML = "";
  table1.dataset.productId = product.id;
  // Header
  const headerRow1 = document.createElement("tr");
  Object.keys(product).forEach((key) => {
    const th1 = document.createElement("th");
    th1.textContent = key.toUpperCase();
    th1.style.border = "1px solid black";
    th1.style.height = "50px";
    headerRow1.appendChild(th1);
  });
  table1.appendChild(headerRow1);

  // Viena eilutė su objekto reikšmėmis
  const row1 = document.createElement("tr");
  Object.values(product).forEach((value) => {
    const td1 = document.createElement("td");
    td1.textContent = value;
    td1.style.border = "1px solid black";
    td1.style.height = "50px";
    row1.appendChild(td1);
  });
  table1.appendChild(row1);
  table1.style.width = "100%";
  table1.style.marginTop = "10px";
  // Pridedam lentelę į div
  selectTableDiv.appendChild(table1);
}
