/* ============================================================
   商品详情页：尺码选择、数量加减、加入购物车、同类推荐
   ============================================================ */

const params = new URLSearchParams(location.search);
const product = findProduct(params.get("id"));

if (!product) {
  // 没有传 id 或 id 不存在时，回到首页
  document.querySelector("main").innerHTML =
    '<div class="empty">商品不存在，<a href="index.html">返回首页</a>。</div>';
} else {
  document.title = product.name + " · 网上衣橱";

  const state = { size: product.sizes[0], qty: 1 };

  document.getElementById("detailImage").src = product.image;
  document.getElementById("detailImage").alt = product.name;
  document.getElementById("detailName").textContent = product.name;
  document.getElementById("detailPrice").textContent = money(product.price);
  document.getElementById("detailDesc").textContent = product.desc;
  document.getElementById("detailTags").innerHTML =
    '<span class="tag">' + product.type + "</span>" +
    '<span class="tag">' + product.style + "</span>";

  /* 尺码按钮 */
  const sizeList = document.getElementById("sizeList");
  sizeList.innerHTML = product.sizes
    .map((size, index) =>
      '<button class="size-btn' + (index === 0 ? " active" : "") + '" data-size="' + size + '">' + size + "</button>"
    )
    .join("");

  sizeList.querySelectorAll(".size-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.size = btn.dataset.size;
      sizeList.querySelectorAll(".size-btn").forEach(item => item.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  /* 数量加减 */
  const qtyValue = document.getElementById("qtyValue");

  function updateQtyText() {
    qtyValue.textContent = state.qty;
  }

  document.getElementById("qtyMinus").addEventListener("click", () => {
    if (state.qty > 1) {
      state.qty -= 1;
      updateQtyText();
    }
  });

  document.getElementById("qtyPlus").addEventListener("click", () => {
    if (state.qty < 99) {
      state.qty += 1;
      updateQtyText();
    }
  });

  /* 加入购物车 */
  document.getElementById("addCartBtn").addEventListener("click", () => {
    addToCart(product.id, state.size, state.qty);
    toast(product.name + "（" + state.size + "）×" + state.qty + " 已加入购物车");
  });

  /* 同类推荐 */
  const related = PRODUCTS.filter(item => item.type === product.type && item.id !== product.id).slice(0, 4);
  document.getElementById("relatedGrid").innerHTML = related
    .map(item =>
      '<article class="product-card">' +
        '<a class="product-media" href="detail.html?id=' + item.id + '">' +
          '<img src="' + item.image + '" alt="' + item.name + '">' +
        "</a>" +
        '<div class="product-info">' +
          '<div class="product-meta"><span class="tag">' + item.type + "</span></div>" +
          '<h3><a href="detail.html?id=' + item.id + '">' + item.name + "</a></h3>" +
          '<div class="product-bottom"><span class="price">' + money(item.price) + "</span></div>" +
        "</div>" +
      "</article>"
    )
    .join("");
}
