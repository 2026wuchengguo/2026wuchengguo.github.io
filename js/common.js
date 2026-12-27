/* ============================================================
   公共逻辑：本地存储、购物车、登录状态、导航与页脚、轻提示
   ============================================================ */

const STORAGE = {
  cart: "wardrobe_cart_v1",
  users: "wardrobe_users_v1",
  current: "wardrobe_current_v1",
  orders: "wardrobe_orders_v1"
};

/* 演示用预置账号 */
const SEED_USERS = [
  {
    userName: "2636030223",
    password: "123456",
    phone: "13900000000",
    address: "兰州市安宁区"
  }
];

/* ---------- 本地存储工具 ---------- */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/* ---------- 购物车 ---------- */
function getCart() {
  return loadJSON(STORAGE.cart, []);
}

function saveCart(cart) {
  saveJSON(STORAGE.cart, cart);
  updateCartBadge();
}

function addToCart(productId, size, qty) {
  const amount = qty || 1;
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.size === size);
  if (item) {
    item.qty += amount;
  } else {
    cart.push({ id: productId, size: size, qty: amount });
  }
  saveCart(cart);
}

function changeCartQty(productId, size, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.size === size);
  if (!item) return;
  item.qty += delta;
  saveCart(cart.filter(i => i.qty > 0));
}

function removeFromCart(productId, size) {
  saveCart(getCart().filter(i => !(i.id === productId && i.size === size)));
}

function cartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return getCart().reduce((sum, item) => {
    const product = findProduct(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function findProduct(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

/* 金额统一保留两位小数 */
function money(value) {
  return Number(value).toFixed(2);
}

/* ---------- 用户 ---------- */
function getUsers() {
  const users = loadJSON(STORAGE.users, null);
  if (!users || users.length === 0) {
    saveJSON(STORAGE.users, SEED_USERS);
    return SEED_USERS.slice();
  }
  return users;
}

function saveUsers(users) {
  saveJSON(STORAGE.users, users);
}

function getCurrentUser() {
  return loadJSON(STORAGE.current, null);
}

function setCurrentUser(user) {
  saveJSON(STORAGE.current, user);
}

function logout() {
  localStorage.removeItem(STORAGE.current);
}

/* ---------- 订单 ---------- */
function getOrders() {
  return loadJSON(STORAGE.orders, []);
}

function saveOrders(orders) {
  saveJSON(STORAGE.orders, orders);
}

/* ---------- 轻提示 ---------- */
let toastTimer = null;

function toast(message, isError) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.toggle("error", Boolean(isError));
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- 导航 ---------- */
const NAV_ITEMS = [
  { key: "home", label: "首页", href: "index.html" },
  { key: "orders", label: "我的订单", href: "orders.html" },
  { key: "cart", label: "购物车", href: "cart.html" }
];

function currentPageKey() {
  const file = location.pathname.split("/").pop() || "index.html";
  if (file.indexOf("cart") === 0) return "cart";
  if (file.indexOf("orders") === 0) return "orders";
  if (file.indexOf("login") === 0) return "auth";
  if (file.indexOf("detail") === 0) return "detail";
  return "home";
}

function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;

  const active = currentPageKey();
  const user = getCurrentUser();

  mount.className = "site-header";
  mount.innerHTML =
    '<div class="container header-inner">' +
      '<a class="brand" href="index.html">衣橱 <small>WARDROBE</small></a>' +
      '<nav class="nav">' +
        NAV_ITEMS.map(item =>
          '<a href="' + item.href + '" class="' + (active === item.key ? "active" : "") + '">' +
            item.label +
            (item.key === "cart" ? '<span class="cart-badge" id="cartBadge">0</span>' : "") +
          "</a>"
        ).join("") +
      "</nav>" +
      '<div class="auth-area">' +
        '<a class="auth-link" id="authLink" href="login.html">登录 / 注册</a>' +
        '<button class="auth-logout" id="logoutBtn" hidden>退出</button>' +
      "</div>" +
    "</div>";

  const authLink = document.getElementById("authLink");
  const logoutBtn = document.getElementById("logoutBtn");

  if (user) {
    authLink.textContent = user.userName;
    logoutBtn.hidden = false;
    logoutBtn.addEventListener("click", function () {
      logout();
      toast("已退出登录");
      setTimeout(function () { location.reload(); }, 600);
    });
  }

  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const count = cartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? "" : "none";
}

function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  mount.className = "site-footer";
  mount.innerHTML =
    '<div class="container footer-inner">' +
      "<span>网上衣橱 · 静态版演示项目</span>" +
      "<span>学号 2636030223 · 计算机应用技术</span>" +
      "<span>数据保存在浏览器本地，仅用于课程展示</span>" +
    "</div>";
}

/* 所有页面共用：加载时渲染导航和页脚 */
document.addEventListener("DOMContentLoaded", function () {
  renderHeader();
  renderFooter();
});
