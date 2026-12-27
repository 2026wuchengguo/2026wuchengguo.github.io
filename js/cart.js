/* ============================================================
   购物车页：数量增减、删除、合计、结算生成订单
   ============================================================ */

const cartList = document.getElementById("cartList");
const cartLayout = document.getElementById("cartLayout");
const cartEmpty = document.getElementById("cartEmpty");

function renderCart() {
  const cart = getCart();

  if (cart.length === 0) {
    cartLayout.hidden = true;
    cartEmpty.hidden = false;
    return;
  }

  cartLayout.hidden = false;
  cartEmpty.hidden = true;

  cartList.innerHTML = cart
    .map(item => {
      const product = findProduct(item.id);
      if (!product) return "";
      return (
        '<div class="cart-item">' +
          '<a href="detail.html?id=' + product.id + '">' +
            '<img src="' + product.image + '" alt="' + product.name + '">' +
          "</a>" +
          '<div class="cart-item-info">' +
            '<h3><a href="detail.html?id=' + product.id + '">' + product.name + "</a></h3>" +
            '<p class="meta">尺码 ' + item.size + " · 单价 ¥" + money(product.price) + "</p>" +
            '<div class="stepper" style="margin-top:10px">' +
              '<button data-action="minus" data-id="' + product.id + '" data-size="' + item.size + '" aria-label="减少数量">−</button>' +
              '<span class="qty-value">' + item.qty + "</span>" +
              '<button data-action="plus" data-id="' + product.id + '" data-size="' + item.size + '" aria-label="增加数量">＋</button>' +
            "</div>" +
          "</div>" +
          '<div class="cart-item-side">' +
            '<span class="subtotal">¥' + money(product.price * item.qty) + "</span>" +
            '<button class="remove-btn" data-action="remove" data-id="' + product.id + '" data-size="' + item.size + '">删除</button>' +
          "</div>" +
        "</div>"
      );
    })
    .join("");

  document.getElementById("summaryCount").textContent = cartCount();
  document.getElementById("summaryTotal").textContent = money(cartTotal());
}

/* 统一用事件委托处理加减与删除 */
cartList.addEventListener("click", event => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const size = btn.dataset.size;
  const action = btn.dataset.action;

  if (action === "plus") {
    changeCartQty(id, size, 1);
  } else if (action === "minus") {
    changeCartQty(id, size, -1);
  } else if (action === "remove") {
    removeFromCart(id, size);
    toast("已从购物车移除");
  }
  renderCart();
});

/* 结算：未登录先去登录，已登录则生成订单 */
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (getCart().length === 0) {
    toast("购物车是空的", true);
    return;
  }

  const user = getCurrentUser();
  if (!user) {
    toast("请先登录再结算");
    setTimeout(() => {
      location.href = "login.html?redirect=cart.html";
    }, 700);
    return;
  }

  const cart = getCart();
  const order = {
    id: "W" + Date.now(),
    time: new Date().toLocaleString("zh-CN", { hour12: false }),
    status: "pending",
    total: Number(money(cartTotal())),
    items: cart.map(item => {
      const product = findProduct(item.id);
      return {
        name: product ? product.name : "未知商品",
        size: item.size,
        price: product ? product.price : 0,
        qty: item.qty
      };
    })
  };

  saveOrders([order].concat(getOrders()));
  saveCart([]);
  location.href = "orders.html?created=1";
});

renderCart();
