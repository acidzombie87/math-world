// 별파카 선생님의 수학세상 — 화면 그리기와 분류 필터
// 활동 데이터는 assets/activities.js, 히어로 이미지는 assets/hero-data.js에 있습니다.

(function () {
  "use strict";

  // 히어로 이미지 넣기
  var heroImage = document.getElementById("hero-image");
  if (heroImage && window.HERO_IMAGE) {
    heroImage.src = window.HERO_IMAGE;
  }

  var categories = window.CATEGORIES || [];
  var activities = window.ACTIVITIES || [];
  var nav = document.getElementById("filters");
  var shelvesRoot = document.getElementById("shelves");
  var status = document.getElementById("status");
  if (!nav || !shelvesRoot) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // 분류 버튼 만들기 (전체 + 분류별)
  var buttons = [];
  function addButton(key, name, pressed) {
    var button = el("button", null, name);
    button.type = "button";
    button.dataset.k = key;
    button.setAttribute("aria-pressed", pressed ? "true" : "false");
    button.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === button ? "true" : "false");
      });
      shelvesRoot.querySelectorAll(".shelf").forEach(function (shelf) {
        shelf.hidden = key !== "all" && key !== shelf.dataset.k;
      });
      if (status) status.textContent = name + " 활동 표시";
    });
    buttons.push(button);
    nav.appendChild(button);
  }

  addButton("all", "전체", true);
  categories.forEach(function (category) {
    addButton(category.id, category.name, false);
  });
  nav.hidden = false;

  // 분류별 선반과 카드 만들기. 개수는 데이터에서 자동 계산합니다.
  categories.forEach(function (category) {
    var items = activities.filter(function (item) {
      return item.category === category.id;
    });

    var shelf = el("section", "shelf");
    shelf.dataset.k = category.id;

    var heading = el("h3", null, category.name + " ");
    heading.appendChild(el("span", "count", items.length + "개 활동"));
    shelf.appendChild(heading);

    if (items.length === 0) {
      shelf.appendChild(el("div", "empty", "아직 등록된 활동이 없어요."));
    } else {
      var cards = el("div", "cards");
      items.forEach(function (item) {
        var card = el("a", "card");
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        var badge = el("span", "badge", item.icon);
        badge.setAttribute("aria-hidden", "true");
        badge.style.setProperty("--t", item.tile);
        badge.style.setProperty("--i", item.ink);
        card.appendChild(badge);

        var text = el("span");
        text.appendChild(el("small", null, item.label));
        text.appendChild(el("strong", null, item.title));
        if (item.desc) {
          text.appendChild(el("span", "desc", item.desc));
        }
        card.appendChild(text);

        var arrow = el("span", "arrow", "↗");
        arrow.setAttribute("aria-hidden", "true");
        card.appendChild(arrow);
        card.appendChild(el("span", "sr", "새 탭에서 열기"));

        cards.appendChild(card);
      });
      shelf.appendChild(cards);
    }

    shelvesRoot.appendChild(shelf);
  });
})();
