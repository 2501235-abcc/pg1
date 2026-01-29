document.addEventListener("DOMContentLoaded", function() {

  let records = [];

  const dateInput = document.getElementById("date");
  const typeSelect = document.getElementById("type");
  const amountInput = document.getElementById("amount");
  const addBtn = document.getElementById("addBtn");
  const list = document.getElementById("list");

  const savedData = localStorage.getItem("records");
  if (savedData) {
    records = JSON.parse(savedData);
    displayRecords();
  }

  addBtn.addEventListener("click", function() {
    if (!dateInput.value || !typeSelect.value || !amountInput.value) {
      alert("すべて入力してください");
      return;
    }

    const record = {
      date: dateInput.value,
      type: typeSelect.value,
      amount: amountInput.value
    };

    records.push(record);
    localStorage.setItem("records", JSON.stringify(records));
    displayRecords();

    dateInput.value = "";
    typeSelect.value = "";
    amountInput.value = "";
  });

  function displayRecords() {
    list.innerHTML = "";

    records.forEach(function(record, index) {
      const li = document.createElement("li");

      const span = document.createElement("span");
      span.textContent = `${record.date} / ${record.type} / ¥${record.amount}`;
      li.appendChild(span);

      const delBtn = document.createElement("button");
      delBtn.textContent = "削除";
      delBtn.style.marginLeft = "10px";

      delBtn.addEventListener("click", function() {
        records.splice(index, 1); 
        localStorage.setItem("records", JSON.stringify(records));
        displayRecords(); 
      });

      li.appendChild(delBtn);
      list.appendChild(li);
    });
  }

});
