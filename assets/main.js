// Jino PRG Center — 작은 동작들 (스크롤 나타나기, 머리글 선, 데모 단추)
(function () {
  var top = document.querySelector(".top");
  if (top) {
    var onScroll = function () { top.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // 디자인 데모: 틀 고르기 → 미리보기 제목 색 바뀜
  document.querySelectorAll("[data-chips]").forEach(function (group) {
    group.addEventListener("click", function (ev) {
      var b = ev.target.closest(".chip");
      if (!b) return;
      group.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("on"); });
      b.classList.add("on");
      var target = document.querySelector(group.getAttribute("data-chips"));
      if (target && b.dataset.bg) target.style.background = b.dataset.bg;
    });
  });

  // 디자인 데모: 제목 크기 슬라이더
  document.querySelectorAll("[data-size]").forEach(function (input) {
    var target = document.querySelector(input.getAttribute("data-size"));
    var out = input.parentElement.querySelector("output");
    var apply = function () {
      if (target) target.style.fontSize = (input.value / 100 * 15).toFixed(1) + "px";
      if (out) out.textContent = input.value;
    };
    input.addEventListener("input", apply);
    apply();
  });

  // 카드 위 은은한 빛: 마우스를 따라감
  document.querySelectorAll(".tile").forEach(function (t) {
    t.addEventListener("pointermove", function (e) {
      var r = t.getBoundingClientRect();
      t.style.setProperty("--mx", (e.clientX - r.left) + "px");
      t.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  // 올해 표시
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
