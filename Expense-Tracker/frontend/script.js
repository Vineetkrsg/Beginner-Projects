async function addItem() {

    let item = document.getElementById("item").value;
    let amount = document.getElementById("amount").value;

    if (item.trim() === "") {
        alert("Please enter an item");
        return;
    }

    if (amount === "" || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
        alert("Please enter a valid amount");
        return;
    }

    let response = await fetch("http://127.0.0.1:8000/add_item", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            item: item,
            amount: Number(amount)
        })
    });

    if (!response.ok) {
        alert("Could not add item");
        return;
    }

    document.getElementById("item").value = "";
    document.getElementById("amount").value = "";

}


let expenseChart = null;


async function getItem() {

    let response = await fetch("http://127.0.0.1:8000/expenselist");

    let data = await response.json();

    let notesList = document.getElementById("notesList");

    notesList.innerHTML = "";

    let itemNames = [];
    let itemAmounts = [];

    data.forEach(function(expense) {

        let li = document.createElement("li");

        li.textContent = `${expense.item}: ${Number(expense.amount).toFixed(2)}`;

        notesList.appendChild(li);

        itemNames.push(expense.item);
        itemAmounts.push(Number(expense.amount));

    });

    let ctx = document.getElementById("expenseChart").getContext("2d");

    if (expenseChart !== null) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(ctx, {

        type: "bar",

        data: {
            labels: itemNames,

            datasets: [{
                label: "Amount Spent",

                data: itemAmounts,

                backgroundColor: "rgba(54, 162, 235, 0.6)",

                borderColor: "blue",

                borderWidth: 1
            }]
        },

        options: {
            responsive: true,

            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }

    });

}


function checkExpenses() {
    getItem();
}
