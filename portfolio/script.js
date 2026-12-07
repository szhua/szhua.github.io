const toggle = document.getElementById("flow-toggle");
const extraTags = document.querySelectorAll(".tag-extra");

if (toggle) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    extraTags.forEach((tag) => { tag.hidden = expanded; });
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.textContent = expanded ? "展开更多标签" : "收起标签";
  });
}
