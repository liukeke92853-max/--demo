const products = [
  {
    name: "赫系轻盈洗发水发膜套装",
    shop: "赫系官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 59.9,
    commission: 20,
    serviceRate: 1.8,
    time: "2026-05-29至2026-11-25",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: true,
    publishable: false,
    color: "linear-gradient(135deg, #fff2e8, #f38f6d)",
  },
  {
    name: "JOINFIT 指尖泡沫轴筋膜球",
    shop: "JOINFIT官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 89,
    commission: 37,
    serviceRate: 0.9,
    time: "2026-05-29至2032-05-31",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: true,
    publishable: false,
    color: "linear-gradient(135deg, #dfe5ec, #3e444f)",
  },
  {
    name: "JOINFIT 纯色瑜伽垫防滑",
    shop: "JOINFIT官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 26,
    commission: 27,
    serviceRate: 0.9,
    time: "2026-05-29至2032-05-31",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: true,
    publishable: false,
    color: "linear-gradient(135deg, #d8d4ff, #8fd3c7)",
  },
  {
    name: "JOINFIT训练带阻力圈组合",
    shop: "JOINFIT官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 16.8,
    commission: 37,
    serviceRate: 0.9,
    time: "2026-05-29至2032-05-31",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: false,
    publishable: false,
    color: "linear-gradient(135deg, #4b79ff, #fb3d73)",
  },
  {
    name: "【400克/提】鸭妈湿厕纸",
    shop: "鸭妈官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 10.9,
    commission: 8,
    serviceRate: 0.91,
    time: "2026-05-29至2026-06-30",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: false,
    publishable: false,
    color: "linear-gradient(135deg, #f1fbff, #9ad8ff)",
  },
  {
    name: "【三单五单屯】50倍浓缩洗衣液",
    shop: "维多亚官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 9.9,
    commission: 25,
    serviceRate: 1.8,
    time: "2026-05-29至2027-05-24",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: true,
    publishable: false,
    color: "linear-gradient(135deg, #fff4f0, #ff6780)",
  },
  {
    name: "JOINFIT颈椎按摩枕放松器",
    shop: "JOINFIT官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 59,
    commission: 37,
    serviceRate: 0.9,
    time: "2026-05-29至2032-05-31",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: false,
    publishable: false,
    color: "linear-gradient(135deg, #b9f1ea, #f7a87f)",
  },
  {
    name: "JOINFIT呼吸哑铃锻炼套装",
    shop: "JOINFIT官方旗舰店",
    status: "待审核",
    source: "团长",
    price: 69,
    commission: 37,
    serviceRate: 1.8,
    time: "2026-05-29至2026-05-30",
    protection: 0,
    activity: "抖老板招商全品类010",
    coShop: true,
    publishable: false,
    color: "linear-gradient(135deg, #fff0f3, #ff6f92)",
  },
  {
    name: "618 运动补给组合装",
    shop: "JOINFIT官方旗舰店",
    status: "已通过",
    source: "商家",
    price: 129,
    commission: 18,
    serviceRate: 1.2,
    time: "2026-06-01至2026-06-20",
    protection: 1,
    activity: "618爆品扶持计划",
    coShop: true,
    publishable: true,
    color: "linear-gradient(135deg, #d4f7dc, #28a977)",
  },
  {
    name: "夏季清洁护理空值测试商品",
    shop: "待确认",
    status: "待审核",
    source: "团长",
    price: 0,
    commission: 0,
    serviceRate: 0,
    time: "待确认",
    protection: 0,
    activity: "待确认",
    coShop: false,
    publishable: false,
    color: "linear-gradient(135deg, #edf0f6, #c9d1df)",
  },
];

const state = {
  page: 1,
  pageSize: 20,
  sortKey: "",
  sortDir: 1,
};

const tableBody = document.querySelector("#tableBody");
const emptyState = document.querySelector("#emptyState");
const totalText = document.querySelector("#totalText");
const pageList = document.querySelector("#pageList");
const dialog = document.querySelector("#planDialog");
const dialogContent = document.querySelector("#dialogContent");
const categoryRefresh = document.querySelector("#categoryRefresh");
const refreshCategoryBtn = document.querySelector("#refreshCategoryBtn");
const refreshMessage = document.querySelector("#refreshMessage");
const resetRefreshDemoBtn = document.querySelector("#resetRefreshDemoBtn");
let refreshTimer = null;

function yuan(value) {
  return value > 0 ? `¥${value.toFixed(2)}` : "待确认";
}

function percent(value) {
  return value > 0 ? `${value}%` : "待确认";
}

function getFilters() {
  return {
    searchType: document.querySelector("#searchType").value,
    keyword: document.querySelector("#keywordInput").value.trim().toLowerCase(),
    shop: document.querySelector("#shopSelect").value,
    activity: document.querySelector("#activitySelect").value,
    source: document.querySelector("#sourceSelect").value,
    coShopOnly: document.querySelector("#coShopOnly").checked,
  };
}

function getFilteredProducts() {
  const filters = getFilters();
  let list = products.filter((item) => {
    const keywordMatched =
      !filters.keyword ||
      (filters.searchType === "name" && item.name.toLowerCase().includes(filters.keyword)) ||
      (filters.searchType === "id" && `${item.name}-${item.shop}`.toLowerCase().includes(filters.keyword));
    return (
      keywordMatched &&
      (!filters.shop || item.shop.includes(filters.shop)) &&
      (!filters.activity || item.activity === filters.activity) &&
      (!filters.source || item.source === filters.source) &&
      (!filters.coShopOnly || item.coShop)
    );
  });

  if (state.sortKey) {
    list = [...list].sort((a, b) => (a[state.sortKey] - b[state.sortKey]) * state.sortDir);
  }
  return list;
}

function renderTable() {
  const list = getFilteredProducts();
  const maxPage = Math.max(1, Math.ceil(list.length / state.pageSize));
  state.page = Math.min(state.page, maxPage);
  const pageItems = list.slice((state.page - 1) * state.pageSize, state.page * state.pageSize);

  tableBody.innerHTML = pageItems
    .map(
      (item, index) => `
        <tr>
          <td>
            <div class="product-cell">
              <span class="thumb" style="--thumb-bg:${item.color}"></span>
              <div class="product-main">
                <div class="product-name">${item.name}<span class="mini-badge">ID</span></div>
                <div class="shop-name">▰ ${item.shop}<span class="mini-badge">标</span></div>
              </div>
            </div>
          </td>
          <td><span class="status">${item.status}</span></td>
          <td>${item.source}</td>
          <td>${yuan(item.price)}</td>
          <td>${percent(item.commission)}</td>
          <td>${percent(item.serviceRate)}</td>
          <td>${item.time}</td>
          <td>${item.protection}个月</td>
          <td>${item.activity}</td>
          <td>
            <button class="action-link ${item.publishable ? "enabled" : ""}" data-index="${products.indexOf(item)}">
              发布计划
            </button>
          </td>
        </tr>
      `
    )
    .join("");

  emptyState.hidden = list.length > 0;
  totalText.textContent = `共 ${list.length === products.length ? "10000" : list.length} 条`;
  renderPagination(maxPage);
  bindActionButtons();
}

function renderPagination(maxPage) {
  const visiblePages = [1, 2, 3, 4, 5].filter((page) => page <= Math.max(5, maxPage));
  pageList.innerHTML = visiblePages
    .map((page) => `<button class="${page === state.page ? "active" : ""}" data-page="${page}">${page}</button>`)
    .join("") + `<button disabled>...</button><button data-page="500">500</button>`;

  pageList.querySelectorAll("button[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      state.page = Number(button.dataset.page);
      renderTable();
    });
  });
}

function bindActionButtons() {
  document.querySelectorAll(".action-link").forEach((button) => {
    button.addEventListener("click", () => {
      const item = products[Number(button.dataset.index)];
      dialogContent.innerHTML = `
        <div class="dialog-row"><strong>商品名称</strong><span>${item.name}</span></div>
        <div class="dialog-row"><strong>当前状态</strong><span>${item.status}</span></div>
        <div class="dialog-row"><strong>所属活动</strong><span>${item.activity}</span></div>
        <div class="dialog-row"><strong>发布规则</strong><span>${item.publishable ? "可发布，确认后进入计划发布流程" : "当前不可发布，原因待确认：截图中按钮置灰，具体置灰规则需业务确认"}</span></div>
      `;
      dialog.showModal();
    });
  });
}

function resetFilters() {
  document.querySelector("#keywordInput").value = "";
  document.querySelector("#shopSelect").value = "";
  document.querySelector("#activitySelect").value = "";
  document.querySelector("#sourceSelect").value = "";
  document.querySelector("#coShopOnly").checked = false;
  state.page = 1;
  state.sortKey = "";
  renderTable();
}

document.querySelector("#searchBtn").addEventListener("click", () => {
  state.page = 1;
  renderTable();
});
document.querySelector("#resetBtn").addEventListener("click", resetFilters);
document.querySelector("#coShopOnly").addEventListener("change", () => {
  state.page = 1;
  renderTable();
});
document.querySelector("#pageSizeSelect").addEventListener("change", (event) => {
  state.pageSize = Number(event.target.value);
  state.page = 1;
  renderTable();
});
document.querySelector("#prevPage").addEventListener("click", () => {
  state.page = Math.max(1, state.page - 1);
  renderTable();
});
document.querySelector("#nextPage").addEventListener("click", () => {
  state.page += 1;
  renderTable();
});
document.querySelector("#jumpInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    state.page = Math.max(1, Number(event.target.value) || 1);
    renderTable();
  }
});
document.querySelectorAll(".sort-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    state.sortDir = state.sortKey === key ? state.sortDir * -1 : 1;
    state.sortKey = key;
    renderTable();
  });
});
refreshCategoryBtn.addEventListener("click", () => {
  categoryRefresh.classList.add("is-loading");
  categoryRefresh.classList.remove("is-success");
  refreshCategoryBtn.disabled = true;
  refreshMessage.hidden = false;
  refreshMessage.classList.remove("success");
  refreshMessage.textContent = "更新中请稍后查看...";

  refreshTimer = window.setTimeout(() => {
    categoryRefresh.classList.remove("is-loading");
    categoryRefresh.classList.add("is-success");
    refreshCategoryBtn.disabled = true;
    refreshMessage.classList.add("success");
    refreshMessage.textContent = "更新成功请刷新后查看";
    refreshTimer = null;
  }, 10000);
});
resetRefreshDemoBtn.addEventListener("click", () => {
  if (refreshTimer) {
    window.clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  categoryRefresh.classList.remove("is-loading", "is-success");
  refreshCategoryBtn.disabled = false;
  refreshMessage.hidden = true;
  refreshMessage.classList.remove("success");
  refreshMessage.textContent = "";
});

renderTable();
