const drawer = document.querySelector(".mobile-drawer");
const menuButton = document.querySelector(".menu-toggle");
const toast = document.querySelector(".toast");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

menuButton?.addEventListener("click", () => {
  const isOpen = drawer?.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(button.getAttribute("data-toast") || "デモ用のリンクです。");
  });
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item?.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    document.querySelectorAll("[data-category]").forEach((row) => {
      row.hidden = filter !== "all" && row.dataset.category !== filter;
    });
  });
});

const contactForm = document.querySelector("#contactForm");
const confirmModal = document.querySelector("#confirmModal");
const confirmList = document.querySelector("#confirmList");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const required = ["name", "kana", "tel", "email", "type", "message"];
  const missing = required.filter((key) => !String(formData.get(key) || "").trim());
  if (missing.length) {
    showToast("必須項目を入力してください。");
    return;
  }
  if (!contactForm.privacy.checked) {
    showToast("プライバシーポリシーへの同意が必要です。");
    return;
  }
  const labels = {
    name: "お名前",
    kana: "ふりがな",
    tel: "電話番号",
    email: "メール",
    type: "種別",
    message: "内容"
  };
  confirmList.innerHTML = Object.entries(labels).map(([key, label]) => {
    const value = String(formData.get(key) || "").replace(/[<>&]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[char]);
    return `<div><b>${label}</b><span>${value}</span></div>`;
  }).join("");
  confirmModal?.classList.add("is-open");
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", () => confirmModal?.classList.remove("is-open"));
});

document.querySelector("[data-demo-send]")?.addEventListener("click", () => {
  confirmModal?.classList.remove("is-open");
  contactForm?.reset();
  showToast("送信デモが完了しました。実際の送信処理はCMS化時に接続します。");
});
