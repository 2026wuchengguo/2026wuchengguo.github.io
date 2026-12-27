/* ============================================================
   首页：搜索、类别 / 风格筛选、价格排序、加入购物车
   ============================================================ */

const state = {
  keyword: "",
  type: "全部",
  style: "全部",
  sort: "default"
};

const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

/* 渲染筛选按钮 */
function renderChips(containerId, options, field) {
  const container = document.getElementById(containerId);
  container.innerHTML = options
    .map(name => {
      const active = state[field] === name ? " active" : "";
      return '<button class="chip' + active + '" data-value="' + name + '">' + name + "</button>";
    })
    .join("");

  container.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      state[field] = btn.dataset.value;
      render();
    });
  });
}

/* 按当前条件筛选并排序 */
function getVisibleProducts() {
  const keyword = state.keyword.trim();
  let list = PRODUCTS.filter(product => {
    const matchKeyword = !keyword || product.name.indexOf(keyword) !== -1;
    const matchType = state.type === "全部" || product.type === state.type;
    const matchStyle = state.style === "全部" || product.style === state.style;
    return matchKeyword && matchType && matchStyle;
  });

  if (state.sort === "price-asc") {
    list = list.slice().sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = list.slice().sort((a, b) => b.price - a.price);
  }
  return list;
}

/* 商品卡片 */
function cardHTML(product) {
  return (
    '<article class="product-card">' +
      '<a class="product-media" href="detail.html?id=' + product.id + '">' +
        '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">' +
      "</a>" +
      '<div class="product-info">' +
        '<div class="product-meta">' +
          '<span class="tag">' + product.type + "</span>" +
          '<span class="tag">' + product.style + "</span>" +
        "</div>" +
        '<h3><a href="detail.html?id=' + product.id + '">' + product.name + "</a></h3>" +
        '<div class="product-bottom">' +
          '<span class="price">' + money(product.price) + "</span>" +
          '<button class="btn btn-primary btn-small add-btn" data-id="' + product.id + '">加入购物车</button>' +
        "</div>" +
      "</div>" +
    "</article>"
  );
}

function render() {
  const list = getVisibleProducts();

  grid.innerHTML = list.map(cardHTML).join("");
  resultCount.textContent = "共 " + list.length + " 件商品";
  emptyState.hidden = list.length !== 0;

  grid.querySelectorAll(".add-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const product = findProduct(btn.dataset.id);
      const size = product.sizes[0];
      addToCart(product.id, size, 1);
      toast(product.name + "（" + size + "）已加入购物车");
    });
  });

  // 筛选按钮的选中态需要随状态刷新
  renderChips("typeChips", TYPES, "type");
  renderChips("styleChips", STYLES, "style");
}

/* 事件绑定 */
document.getElementById("searchInput").addEventListener("input", event => {
  state.keyword = event.target.value;
  render();
});

document.getElementById("sortSelect").addEventListener("change", event => {
  state.sort = event.target.value;
  render();
});

document.getElementById("resetFilter").addEventListener("click", event => {
  event.preventDefault();
  state.keyword = "";
  state.type = "全部";
  state.style = "全部";
  state.sort = "default";
  document.getElementById("searchInput").value = "";
  document.getElementById("sortSelect").value = "default";
  render();
});

render();
