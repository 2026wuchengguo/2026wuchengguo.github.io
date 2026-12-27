/* ============================================================
   订单页：展示订单、支付、删除待支付订单
   ============================================================ */

const ordersList = document.getElementById("ordersList");
const ordersEmpty = document.getElementById("ordersEmpty");

function showEmpty(html) {
  ordersList.innerHTML = "";
  ordersEmpty.hidden = false;
  ordersEmpty.innerHTML = html;
}

function renderOrders() {
  const user = getCurrentUser();
  if (!user) {
    showEmpty('请先<a href="login.html?redirect=orders.html">登录</a>后查看订单。');
    return;
  }

  const orders = getOrders();
  if (orders.length === 0) {
    showEmpty('还没有订单，<a href="index.html">去逛逛</a>。');
    return;
  }

  ordersEmpty.hidden = true;
  ordersList.innerHTML = orders
    .map(order => {
      const items = order.items
        .map(item =>
          '<div class="order-item">' +
            "<span>" + item.name + "（" + item.size + "）×" + item.qty + "</span>" +
            "<span>¥" + money(item.price * item.qty) + "</span>" +
          "</div>"
        )
        .join("");

      const isPending = order.status === "pending";
      const statusClass = isPending ? "status-pending" : "status-paid";
      const statusText = isPending ? "待支付" : "已支付";

      const actions = isPending
        ? '<button class="btn btn-primary btn-small" data-action="pay" data-id="' + order.id + '">立即支付</button>' +
          '<button class="btn btn-ghost btn-small" data-action="delete" data-id="' + order.id + '">删除订单</button>'
        : "";

      return (
        '<article class="order-card">' +
          '<div class="order-head">' +
            "<span>订单号 " + order.id + " · " + order.time + "</span>" +
            '<span class="status ' + statusClass + '">' + statusText + "</span>" +
          "</div>" +
          '<div class="order-items">' + items + "</div>" +
          '<div class="order-foot">' +
            '<span class="order-total">合计<strong>¥' + money(order.total) + "</strong></span>" +
            '<div class="order-actions">' + actions + "</div>" +
          "</div>" +
        "</article>"
      );
    })
    .join("");
}

/* 支付 / 删除 */
ordersList.addEventListener("click", event => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const id = btn.dataset.id;
  const action = btn.dataset.action;
  let orders = getOrders();
  const order = orders.find(item => item.id === id);
  if (!order) return;

  if (action === "pay") {
    if (order.status !== "pending") {
      toast("该订单已支付", true);
      return;
    }
    order.status = "paid";
    saveOrders(orders);
    toast("支付成功");
    renderOrders();
  } else if (action === "delete") {
    if (order.status !== "pending") {
      toast("只有待支付订单可以删除", true);
      return;
    }
    orders = orders.filter(item => item.id !== id);
    saveOrders(orders);
    toast("订单已删除");
    renderOrders();
  }
});

renderOrders();

/* 从购物车结算跳转过来时给出提示 */
if (new URLSearchParams(location.search).get("created") === "1") {
  toast("下单成功，请尽快完成支付");
}
