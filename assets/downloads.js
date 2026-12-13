// Jino PRG Center — 프로그램 받기(승인제) 설정
// 순서와 번호는 드라이브 폴더 번호(02–09)와 같습니다(DD-43). 키 이름(shorts, media-studio)은 각 페이지가 쓰므로 바꾸지 마세요.
//
// ┌──────────────────────────────────────────────────────────────────┐
// │  목사님이 고치실 곳은 아래 JINO_DOWNLOADS 한 곳뿐입니다.             │
// │                                                                  │
// │  1) 구글 드라이브에서 설치 파일(또는 프로그램 폴더)을 올립니다.       │
// │  2) 공유 → 일반 액세스: '제한됨'으로 둡니다. (링크가 있는 모든 사용자 X) │
// │  3) '링크 복사'를 눌러 아래 해당 프로그램의 url: "" 사이에 붙입니다.   │
// │  4) version, size도 맞게 고칩니다.                                 │
// │                                                                  │
// │  url이 비어 있으면 홈페이지 단추는 '곧 공개'로 보입니다.             │
// │  url을 넣으면 그 프로그램 단추가 모두 '다운로드 요청'으로 바뀝니다.    │
// │  보안을 위해 drive.google.com 주소만 받아들입니다.                  │
// └──────────────────────────────────────────────────────────────────┘
window.JINO_DOWNLOADS = {
  "bibliotheca": {
    name: "02 Jino Bibliotheca",
    url: "",            // 예: "https://drive.google.com/file/d/xxxxxxxx/view?usp=sharing"
    version: "1.5",
    size: "",
    os: "Windows · 웹 · Android",
    page: ""
  },
  "photo-studio": {
    name: "03·04 Jino Photo Studio PRO (PhotoDesk + PhotoLab)",
    url: "",
    version: "0.1.1",
    size: "약 61MB",
    os: "Windows 10·11 64비트",
    page: ""
  },
  "shorts": {
    name: "05 Jino Shorts Studio",
    url: "",
    version: "0.11.0",
    size: "약 310MB",
    os: "Windows 10·11 64비트",
    page: "shorts/"
  },
  "smart-accounting": {
    name: "06 Jino SmartAccounting",
    url: "",
    version: "3.2",
    size: "",
    os: "Windows",
    page: ""
  },
  "worship-flowlab": {
    name: "07 Jino Worship FlowLab",
    url: "",
    version: "",
    size: "",
    os: "Windows",
    page: ""
  },
  "media-studio": {
    name: "08 Jino Media Studio",
    url: "",
    version: "0.2.0",
    size: "",
    os: "Windows",
    page: "media-studio/"
  },
  "hanpdf-studio": {
    name: "09 Jino HanPDF Studio",
    url: "",
    version: "",
    size: "",
    os: "Windows",
    page: ""
  }
};

// ───────────── 아래는 동작 코드입니다. 고치지 않으셔도 됩니다. ─────────────
(function () {
  var cfg = window.JINO_DOWNLOADS || {};
  var ROOT = document.documentElement.getAttribute("data-root") || "";

  function okUrl(u) {
    return typeof u === "string" && /^https:\/\/drive\.google\.com\//.test(u.trim());
  }
  function ready(key) {
    var p = cfg[key];
    if (!p) return false;
    if (p.url && !okUrl(p.url)) {
      console.warn("[Jino] " + key + ": 구글 드라이브 주소(https://drive.google.com/...)만 쓸 수 있어요.");
      return false;
    }
    return !!(p.url && okUrl(p.url));
  }
  function info(p) {
    return [p.version && "버전 " + p.version, p.size, p.os].filter(Boolean).join(" · ");
  }

  // 1) 단추: <a class="btn soon" data-dl="shorts">곧 공개</a>
  document.querySelectorAll("[data-dl]").forEach(function (el) {
    var key = el.getAttribute("data-dl");
    if (!ready(key)) return;
    el.setAttribute("href", cfg[key].url.trim());
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
    el.removeAttribute("aria-disabled");
    el.classList.remove("soon");
    el.classList.add("mint");
    el.textContent = el.getAttribute("data-dl-label") || "다운로드 요청";
  });

  // 2) 상태에 따라 보이기: data-dl-if="ready:shorts" / "soon:shorts"
  document.querySelectorAll("[data-dl-if]").forEach(function (el) {
    var v = el.getAttribute("data-dl-if").split(":");
    var isReady = ready(v[1]);
    el.hidden = v[0] === "ready" ? !isReady : isReady;
  });

  // 3) 버전·크기 표시: data-dl-info="shorts"
  document.querySelectorAll("[data-dl-info]").forEach(function (el) {
    var p = cfg[el.getAttribute("data-dl-info")];
    if (p && info(p)) el.textContent = info(p);
  });

  // 4) 받는 방법 페이지의 프로그램 목록: data-dl-list
  document.querySelectorAll("[data-dl-list]").forEach(function (box) {
    Object.keys(cfg).forEach(function (key) {
      var p = cfg[key];
      var row = document.createElement("div");
      row.className = "dl-row" + (ready(key) ? " on" : "");
      var left = document.createElement("div");
      var h = document.createElement("b");
      h.textContent = p.name;
      var s = document.createElement("span");
      s.textContent = ready(key) ? (info(p) || "받을 수 있어요") : (p.version ? "시험 중 · 곧 공개" : "개발 예정");
      left.appendChild(h); left.appendChild(s);
      row.appendChild(left);
      var act = document.createElement("div");
      act.className = "dl-act";
      if (p.page) {
        var more = document.createElement("a");
        more.className = "btn small";
        more.href = ROOT + p.page;
        more.textContent = "소개 보기";
        act.appendChild(more);
      }
      var btn = document.createElement("a");
      if (ready(key)) {
        btn.className = "btn small mint";
        btn.href = p.url.trim();
        btn.target = "_blank";
        btn.rel = "noopener";
        btn.textContent = "다운로드 요청";
      } else {
        btn.className = "btn small soon";
        btn.setAttribute("aria-disabled", "true");
        btn.textContent = p.version ? "곧 공개" : "개발 예정";
      }
      act.appendChild(btn);
      row.appendChild(act);
      box.appendChild(row);
    });
  });

  // 5) 요청 메시지 복사: <button data-copy="#reqMsg">
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var src = document.querySelector(b.getAttribute("data-copy"));
      if (!src) return;
      var text = src.innerText.trim();
      var done = function () {
        var old = b.textContent;
        b.textContent = "복사했어요 ✓";
        setTimeout(function () { b.textContent = old; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
      } else { fallback(text); done(); }
    });
  });
  function fallback(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
  }
})();
