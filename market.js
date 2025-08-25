// Add comments explaining each line of code
// Add a purchase confirmation button to the UI
const product = [
  {
    id: 0,
    image: 'https://www.soccerlord.se/wp-content/uploads/2019/07/Real-Madrid-Away-Womens-Football-Shirt-24-25.jpg',
    title: 'UWCL Womens away jersey 24/25 Real Madrid',
    price: 99,
  },
  {
    id: 1,
    image: 'https://euromexsports.com/cdn/shop/files/ADIDASRealMadridCFThirdUCL24_25_2048x2048.jpg?v=1724862425',
    title: 'UCL Mens third jersey 24/25 Real Madrid',
    price: 99,
  },
  {
    id: 2,
    image: 'https://www.soccerlord.se/wp-content/uploads/2018/10/Real-Madrid-Away-Football-Shorts-24-25.jpg',
    title: 'FC Real Madrid third shorts 24/25 - Women',
    price: 49,
  },
  {
    id: 3,
    image: 'https://cdn.shopify.com/s/files/1/0871/5558/files/mbappe_1.png?v=1721253165',
    title: 'UCL Junior home jersey 24/25 FC Real Madrid',
    price: 79,
  },
  {
      id: 4,
      image: 'https://i.ebayimg.com/images/g/eTIAAOSwpupnBRpF/s-l400.png',
      title: 'LFP FC Real Madrid fourth shirt 23/24 – Junior',
      price: 74,
  },
  {
    id: 5,
    image: 'https://www.brickfinder.net/wp-content/uploads/2022/02/LEGO-Real-Madrid-Santiago-Bernabeu-Stadium-10299-26.jpg',
    title: 'UCL Mens home jersey 24/25 FC Real Madrid',
    price: 99,
  },
  {
    id: 6,
    image: 'https://media.azadea.com/i/davinci/A7_HI2197_ONE__A701_ONE__101__01?$prd_large$',
    title: 'Ball',
    price: 100,
  },
  {
    id: 7,
    image: 's-l400.jpg',
    title: ' Travel Hooded Sweatshirt ',
    price: 75,
  },
  {
    id: 8,
    image: 'https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202205/18/00103990201968____1__1200x1200.jpg',
    title: 'hat',
    price: 10,
  },
  {
    id: 9,
    image: 'https://images.footballfanatics.com/real-madrid/real-madrid-training-tracksuit-white-kids_ss4_p-13311609+u-lqjatmuhej0cw1spt7rv+v-697a45b3353a4136a8cd7ed08938a64d.jpg?_hv=2&w=600',
    title: ' Real Madrid Training Tracksuit ',
    price: 75,
  }
];

const categories = [...new Set(product.map(item => item))];
let i = 0;

document.getElementById('root').innerHTML = categories.map(item => {
  var { image, title, price } = item;
  return (
    `<div class='box'>
      <div class='img-box'>
        <img class='images' src=${image}></img>
      </div>
      <div class='bottom'>
        <p>${title}</p>
        <h2>$ ${price}.00</h2>` +
        "<button onclick='addtocart(" + (i++) + ")'>Add to cart</button>" +
      `</div>
    </div>`
  );
}).join('');

var cart = JSON.parse(localStorage.getItem('cart')) || [];
displaycart();

function addtocart(a) {
  cart.push({ ...categories[a] });
  localStorage.setItem('cart', JSON.stringify(cart));
  displaycart();
}

function delElement(a) {
  cart.splice(a, 1);
  localStorage.setItem('cart', JSON.stringify(cart));
  displaycart();
}

function displaycart() {
  let j = 0, total = 0;
  document.getElementById("count").innerHTML = cart.length;
  if (cart.length == 0) {
      document.getElementById('cartItem').innerHTML = "Your cart is empty";
      document.getElementById("total").innerHTML = "$ 0.00";
  } else {
      document.getElementById("cartItem").innerHTML = cart.map(items => {
          var { image, title, price } = items;
          total += price;
          document.getElementById("total").innerHTML = "$ " + total + ".00";
          return (
            `<div class='cart-item'>
              <div class='row-img'>
                <img class='rowimg' src=${image}>
              </div>
              <p style='font-size:12px;'>${title}</p>
              <h2 style='font-size: 15px;'>$ ${price}.00</h2>` +
            "<i class='fa-solid fa-trash' onclick='delElement(" + (j++) + ")'></i></div>"
          );
      }).join('');
  }
}

// Function to display a thank-you message upon purchase
function confirmPurchase() {
  cart = [];
    
    // Update localStorage after clearing the cart.
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update the cart display in the UI.
    displaycart();
    alert("Welcome to our showroom. We hope you have enjoyed this experience");
}

// Add an event listener to the 'confirm-purchase' button to show a thank-you message when clicked.
document.getElementById('confirm-purchase').addEventListener('click', confirmPurchase);

// Add a purchase confirmation button to the UI
document.getElementById('cart-controls').innerHTML += "<button id='confirm-purchase'>Confirm Purchase</button>";
