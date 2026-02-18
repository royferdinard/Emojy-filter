const product = [
   {
     productName: "Chocolate",emojy:"🍫",categories:"snucks"
   },
    {
     productName: "Sweet",emojy:"🍬",categories:"snucks"
   },
    {
     productName: "Lolipop",emojy:"🍭",categories:"snucks"
   },
    {
     productName: "Pinneapple",emojy:"🍍",categories:"fruit"
   },
    {
     productName: "Mango",emojy:"🥭",categories:"fruit"
   },
    {
     productName: "Coffee",emojy:"☕️",categories:"drink"
   },
    {
     productName: "Soda",emojy:"🥤",categories:"drink"
   },
    {
     productName: "Sukuma wiki",emojy:"🥬",categories:"vegetable"
   },
    {
     productName: "Cabbage",emojy:"🥬",categories:"vegetable"
   },
    {
     productName: "Panadol",emojy:"💊",categories:"drug"
   },
    {
     productName: "Beer",emojy:"🍺",categories:"drink"
   },
      {
     productName: "Cake",emojy:"🍰",categories:"dessert"
   },
      {
     productName: "Avocado",emojy:"🥑",categories:"fruit"
   },
      {
     productName: "Chicken",emojy:"🍗",categories:"food"
   },
      {
     productName: "Fish",emojy:"🐟",categories:"food"
   },
      {
     productName: "Ice Cream",emojy:"🍦",categories:"dessert"
   },
    {
     productName: "Burger",emojy:"🍔",categories:"dessert"
   },
    {
     productName: "Wine",emojy:"🍷",categories:"drink"
   },
   
]

const category=[
  "All", "drinks", "dessert","food","fruit","vegetable","snucks"
]


const cardGrid = document.querySelector("#cardsGrids");
const resultTabs = document.querySelector(".filter-tab");
let allCategory = "All";


function renderemojy(){

    product.forEach(product=>{
        const card= document.createElement("div");
        card.className = "emojyCard";
        card.innerHTML = `
        <div class="emojy">${product.emojy}</div>
    <div class="productname">${product.productName}</div>
    `;
    cardGrid.appendChild(card);
        
    });
}


function renderbuttons(){
  category.forEach(categories=>{
  const buttons = document.createElement("button");
  buttons.className = "fiter-button";
  buttons.textContent = categories;
  resultTabs.appendChild(buttons);
  console.log(buttons);
});
}

renderbuttons();

renderemojy();