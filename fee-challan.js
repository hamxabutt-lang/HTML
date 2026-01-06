document.addEventListener("DOMContentLoaded", function() {
    const button = document.querySelector(".challan-btn");

    const feeStructure = {
        "Playgroup": { "Tuition Fee": 30000, "Books": 15000, "Lab Fee": 5000 },
        "Nursery": { "Tuition Fee": 35000, "Books": 15000, "Lab Fee": 5000 },
        "KG": { "Tuition Fee": 40000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 1": { "Tuition Fee": 45000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 2": { "Tuition Fee": 50000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 3": { "Tuition Fee": 55000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 4": { "Tuition Fee": 60000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 5": { "Tuition Fee": 65000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 6": { "Tuition Fee": 70000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 7": { "Tuition Fee": 75000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 8": { "Tuition Fee": 80000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 9": { "Tuition Fee": 85000, "Books": 15000, "Lab Fee": 5000 },
        "Grade 10": { "Tuition Fee": 90000, "Books": 15000, "Lab Fee": 5000 },
        "O-Levels": { "Tuition Fee": 120000, "Books": 20000, "Lab Fee": 10000 },
        "A-Levels": { "Tuition Fee": 150000, "Books": 25000, "Lab Fee": 15000 }
    };

    button.addEventListener("click", function() {
        const name = document.getElementById("studentName").value.trim();
        const grade = document.getElementById("grade").value;
        const transport = document.getElementById("transport").checked;

        if (!name || !grade) {
            alert("Please enter student name and select grade.");
            return;
        }

        const container = document.querySelector(".main-container");
        container.innerHTML = "";

        const challanSection = document.createElement("section");
        challanSection.classList.add("fee-challan-section");
        challanSection.style.textAlign = "center";

        const nameEl = document.createElement("h2");
        nameEl.textContent = name;
        nameEl.style.fontWeight = "bold";
        challanSection.appendChild(nameEl);

        const table = document.createElement("table");
        table.style.width = "100%";
        table.style.marginTop = "30px";
        table.style.borderCollapse = "collapse";

        const headerRow = document.createElement("tr");
        const th1 = document.createElement("th");
        th1.textContent = "Expense";
        th1.style.borderBottom = "2px solid #2a5298";
        th1.style.padding = "8px";
        const th2 = document.createElement("th");
        th2.textContent = "Amount (PKR)";
        th2.style.borderBottom = "2px solid #2a5298";
        th2.style.padding = "8px";
        headerRow.appendChild(th1);
        headerRow.appendChild(th2);
        table.appendChild(headerRow);

        let total = 0;
        const expenses = feeStructure[grade];
        for (let key in expenses) {
            const row = document.createElement("tr");
            const td1 = document.createElement("td");
            td1.textContent = key;
            td1.style.padding = "8px";
            td1.style.textAlign = "left";
            const td2 = document.createElement("td");
            td2.textContent = expenses[key].toLocaleString();
            td2.style.padding = "8px";
            td2.style.textAlign = "right";
            row.appendChild(td1);
            row.appendChild(td2);
            table.appendChild(row);
            total += expenses[key];
        }

        if (transport) {
            const row = document.createElement("tr");
            const td1 = document.createElement("td");
            td1.textContent = "School Transport";
            td1.style.padding = "8px";
            td1.style.textAlign = "left";
            const td2 = document.createElement("td");
            td2.textContent = "10,000";
            td2.style.padding = "8px";
            td2.style.textAlign = "right";
            row.appendChild(td1);
            row.appendChild(td2);
            table.appendChild(row);
            total += 10000;
        }

        const totalRow = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.textContent = "Total";
        td1.style.fontWeight = "bold";
        td1.style.padding = "8px";
        td1.style.textAlign = "left";
        const td2 = document.createElement("td");
        td2.textContent = total.toLocaleString();
        td2.style.fontWeight = "bold";
        td2.style.padding = "8px";
        td2.style.textAlign = "right";
        totalRow.appendChild(td1);
        totalRow.appendChild(td2);
        table.appendChild(totalRow);

        challanSection.appendChild(table);
        container.appendChild(challanSection);
    });
});
