const products = [
    {
        id: 1,
        name: "Laptop Pro 14",
        price: 16990000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Smartphone Pro",
        price: 21990000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Tai nghe Wireless",
        price: 2990000,
        image: "assets/images/item-03.jpg"
    }
];

let cart = [];

function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " đ";
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    const nextQty = item.quantity + amount;
    item.quantity = nextQty < 1 ? 1 : Math.floor(nextQty);
    renderCart();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
}

function clearCart() {
    cart = [];
    renderCart();
}

function calculateTotal() {
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    document.getElementById("totalPrice").innerText = formatPrice(total);
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        const emptyRow = document.createElement("tr");
        emptyRow.innerHTML = `
            <td colspan="5" class="text-center text-muted py-4">
                Giỏ hàng đang trống.
            </td>
        `;
        cartItems.appendChild(emptyRow);
    } else {
        cart.forEach(item => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" width="32" height="32" style="object-fit:contain">
                        <span>${item.name}</span>
                    </div>
                </td>
                <td>${formatPrice(item.price)}</td>
                <td>
                    <div class="qty-box">
                        <button type="button" class="qty-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button type="button" class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </td>
                <td class="line-total">${formatPrice(item.price * item.quantity)}</td>
                <td>
                    <button type="button" class="remove-btn" onclick="removeItem(${item.id})">Xóa</button>
                </td>
            `;
            cartItems.appendChild(row);
        });
    }

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = count;
    calculateTotal();
}

function showOrderMessage(message, type) {
    const box = document.getElementById("orderMessage");
    box.textContent = message;
    box.className = `order-message ${type}`;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^\d{10}$/.test(phone);
}

document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", function () {
        const id = Number(this.dataset.id);
        addToCart(id);
    });
});

document.getElementById("clearCart").addEventListener("click", function () {
    clearCart();
    const box = document.getElementById("orderMessage");
    box.textContent = "";
    box.className = "order-message";
});

document.getElementById("checkoutForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (cart.length === 0) {
        showOrderMessage("Giỏ hàng đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.", "error");
        return;
    }
    if (!fullname) {
        showOrderMessage("Vui lòng nhập họ và tên.", "error");
        return;
    }
    if (!isValidEmail(email)) {
        showOrderMessage("Vui lòng nhập địa chỉ email hợp lệ.", "error");
        return;
    }
    if (!isValidPhone(phone)) {
        showOrderMessage("Số điện thoại phải gồm đúng 10 chữ số.", "error");
        return;
    }

    showOrderMessage("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại TechStore.", "success");
    cart = [];
    renderCart();
    this.reset();
});

renderCart();