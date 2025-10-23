const btnCalculate = document.querySelector('#btnCalculate');
btnCalculate.addEventListener('click', calculateAmount);

const addDiscount = document.querySelector('#addDiscount');
addDiscount.addEventListener('click', showDiscount);

function showDiscount(e) {
    e.preventDefault();
    selectDiscount.style.display = "block";
}

function calculateAmount(e) {
    e.preventDefault();
    const materials = Number(document.querySelector('#materials').value);
    const components = Number(document.querySelector('#components').value);
    const work =  parseFloat(document.querySelector('#work').value);
    const selectDiscount = document.querySelector('#selectDiscount').value;

    if (materials === "" || components === "" || work ==="") {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Please enter all the information!"
          });
    }


let costs = materials + components + work;
let discount = costs * selectDiscount;
let total = costs - discount;

costs = costs.toFixed(2);
discount = discount.toFixed(2);
total = total.toFixed(2);

document.querySelector('#TotalSum').textContent = costs;
document.querySelector('#TotalDicountCosts').textContent = discount;
document.querySelector('#TotalSumWithDiscount').textContent = total;
}   
gsap.to (".header", {
    text: "Calculate how much did you earn",
    delay: 2,
    duration: 3,
    ease: "power1.in"
})
