const baseUrl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";

const allSelect = document.querySelectorAll("select");
const allImages = document.querySelectorAll("img");
const submitBtn = document.querySelector(".btn button");
const msgTxt = document.querySelector(".convertText p");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const click = document.querySelector("#click");

for (let select of allSelect) {
  for (let country in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = country;
    newOption.value = country;

    if (select.id === "from" && newOption.value === "USD") {
      newOption.selected = true;
    } else if (select.id === "to" && newOption.value === "INR") {
      newOption.selected = true;
    }
    select.appendChild(newOption);
  }
  select.addEventListener("change", (e) => {
    changeFlag(e.target)
  })
}

function changeFlag(element) { //it contain select
  let counKey = element.value; //INR
  let countryCode = countryList[counKey]; //IN

  let updataImg = element.parentElement.querySelector("img");
  updataImg.src = `https://flagsapi.com/${countryCode}/shiny/64.png`;
}

submitBtn.addEventListener("click", async () => {
  let enterAmt = document.querySelector("#exchangeAmt");
  let amtVal = enterAmt.value;

  if (amtVal === "") {
    amtVal = "0";
    enterAmt.value = "0";
  }
  if(amtVal < 0){
    amtVal = "0"
    enterAmt.value = "0";
    return;
  }

  const from = fromSelect.value.toLowerCase();
  const to = toSelect.value.toLowerCase();

  const URL = `${baseUrl}${from}.json`;
  let response = await fetch(URL);
  let data = await response.json();
  let excRate = data[from][to];

  if (!excRate) {
    msgTxt.innerText = `Exchange rate is not available`;
    return;
  }

  let conAmt = excRate * amtVal;
  msgTxt.innerText = `${amtVal} ${fromSelect.value} = ${conAmt.toFixed(3)} ${toSelect.value}`;

  msgTxt.classList.remove("pop02");
  msgTxt.offsetWidth;
  msgTxt.classList.add("pop02");

  submitBtn.classList.remove("bounce");
  submitBtn.offsetWidth;
  submitBtn.classList.add("bounce");

  click.currentTime = 0;
  click.play();
})