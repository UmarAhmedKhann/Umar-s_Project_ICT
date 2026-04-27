const foods = [
    {
        name: 'Burger',
        price: 5,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd'
    },
    {
        name: 'Pizza',
        price: 8,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591'
    },
    {
        name: 'Fries',
        price: 3,
        image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d'
    },
    {
        name: 'Drink',
        price: 2,
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e'
    },
    {
        name: 'Sandwich',
        price: 4,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af'
    },
    {
        name: 'Chicken Roll',
        price: 6,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f'
    },
    {
        name: 'Shawarma',
        price: 5,
        image: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586'
    },
    {
        name: 'Ice Cream',
        price: 3,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb'
    },
    {
        name: 'Pasta',
        price: 7,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9'
    },
    {
        name: 'Coffee',
        price: 2,
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93'
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

const menuItems = document.getElementById('menuItems');
const cartList = document.getElementById('cartList');
const totalPrice = document.getElementById('totalPrice');

if (menuItems) {
    foods.forEach(food => {
        menuItems.innerHTML += `
            <div class="col-md-3">
                <div class="card food-card text-center">
                    <img src="${food.image}" alt="${food.name}">
                    <div class="p-4">
                        <h4>${food.name}</h4>
                        <p>$${food.price}</p>
                        <button class="btn btn-warning"
                            onclick="addToCart('${food.name}', ${food.price})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " added to cart!");
}

function renderCart() {
    if (!cartList) return;

    let total = 0;
    cartList.innerHTML = '';

    cart.forEach(item => {
        cartList.innerHTML += `
            <li class="list-group-item bg-dark text-warning">
                ${item.name} - $${item.price}
            </li>
        `;
        total += item.price;
    });

    totalPrice.textContent = total;
}

function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    renderCart();
}

function checkout() {
    window.location.href = "checkout.html";
}

renderCart();

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(e) {
        e.preventDefault();

        alert("Order placed successfully!");

        localStorage.removeItem("cart");

        window.location.href = "index.html";
    });
} 