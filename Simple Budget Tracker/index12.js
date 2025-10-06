function bt() {
    let name = document.getElementById("name").value;
    let amount = parseFloat(document.getElementById("number").value); // Convert to number early

    let type;
    if (amount < 0) {
        type = "expense";
    } else {
        type = "income";
    }

    let tr = JSON.parse(localStorage.getItem("item"));
    if (tr == null) {
        tr = [];
    }

    tr.push({
        name: name,
        amount: amount,
        type: type
    });

    localStorage.setItem("item", JSON.stringify(tr));

    // Calculate totals
    let sum = 0;
    let income = 0;
    let expense = 0;

    tr.forEach(x => {
        let amt = parseFloat(x.amount); // Ensure number
        sum += amt;
        if (x.type === "income") {
            income += amt;
        } else {
            expense += amt;
        }
    });

    // Update UI
    document.getElementById("total").innerHTML = sum;
    document.getElementById("income").innerHTML = income;
    document.getElementById("Expense").innerHTML = expense; // use correct ID

    // Add to list
    let list = document.getElementById("list");
    let li = document.createElement("li");
    let node = document.createTextNode(name + " " + amount);
    li.appendChild(node);
    list.appendChild(li);

    // Clear inputs (optional)
    document.getElementById("name").value = "";
    document.getElementById("number").value = "";
}
