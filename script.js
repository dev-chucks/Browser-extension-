const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("input-btn");
const result = document.getElementById("result");

let myLeads = [];

inputBtn.addEventListener("click", function() {

  const value = inputEl.value.trim("")

  if (value === "") return;

  myLeads.push(value)

  inputEl.value = "";

  console.log(myLeads)

  renderList();
})


const renderList = () => {
  result.innerHTML = "";

  myLeads.forEach((myLead) => {
    const li = document.createElement("li")
    li.textContent = myLead;

    result.appendChild(li);
  })

}


