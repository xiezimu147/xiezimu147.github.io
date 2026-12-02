document.addEventListener("DOMContentLoaded", function () {
  var sidebar = document.getElementById("sidebar");
  var moreBtn = document.getElementById("moreBtn");
  var tabBtns = document.querySelectorAll(".tab-btn");
  var pages = document.querySelectorAll(".page");
  var skillFills = document.querySelectorAll(".skill-fill");

  function switchTab(target) {
    tabBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === target);
    });
    pages.forEach(function (page) {
      page.classList.toggle("active", page.getAttribute("data-page") === target);
    });
    if (target === "resume") {
      setTimeout(function () {
        skillFills.forEach(function (bar) {
          bar.style.width = bar.getAttribute("data-width");
        });
      }, 60);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  document.querySelectorAll(".jump-tab").forEach(function (el) {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      switchTab(el.getAttribute("data-target"));
    });
  });

  if (moreBtn && sidebar) {
    moreBtn.addEventListener("click", function () {
      var open = sidebar.classList.toggle("open");
      moreBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Copy email toast
  var copyBtn = document.getElementById("copyEmailBtn");
  var toast = document.getElementById("toast");
  if (copyBtn && toast) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText("hvycrdj@163.com");
      }
      toast.classList.add("show");
      setTimeout(function () {
        toast.classList.remove("show");
      }, 2000);
    });
  }

  // Theme switch (Bento Warm Stone <-> Cozy Dark)
  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark");
    });
  }

  // Portfolio category filter
  var filterPills = document.querySelectorAll(".filter-pill");
  var projCards = document.querySelectorAll(".proj-card");
  filterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var cat = pill.getAttribute("data-filter");
      filterPills.forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");

      projCards.forEach(function (card) {
        var match = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Project modal details
  var details = {
    p1: {
      cat: "Networking · Python Sockets & Wireshark",
      title: "TCP vs. UDP Video Streaming System",
      desc: "Built dual transport-layer video streaming servers and clients in Python using OpenCV JPEG frame encoding.",
      points: [
        "Streamed 600 HD frames (241 MB payload) comparing connection-oriented TCP streams against 8 KB chunked UDP datagrams.",
        "Captured wire traffic via Wireshark, observing TCP 3-way handshake and dynamic receive-window flow control.",
        "Measured 0.60 ms average frame latency on UDP vs. 1.25 ms on TCP with smoother inter-frame jitter."
      ]
    },
    p2: {
      cat: "Big Data · Hadoop 3.5 & Spark 3.5",
      title: "Hadoop MapReduce vs. PySpark Benchmark",
      desc: "Implemented identical word-counting logic across Java MapReduce, Python Hadoop Streaming, and Spark RDDs.",
      points: [
        "Verified 100% identical word counts across 60 B, 5 MB, and 25 MB text corpora.",
        "Demonstrated Spark's 2.64 s in-memory DAG runtime on the 25 MB dataset vs. 9.53 s in Hadoop Streaming.",
        "Compared source code conciseness (20 lines in PySpark vs. 58 lines in Java MapReduce)."
      ]
    },
    p3: {
      cat: "Machine Learning · Spark MLlib Standalone",
      title: "Kinect 3D Body Posture Classification",
      desc: "End-to-end distributed ML workflow classifying four human body postures from 60 skeletal coordinates.",
      points: [
        "Explored 1,925 training and 120 held-out test samples; top 15 principal components captured 98.78% variance.",
        "Built leak-free PySpark ML Pipelines with StandardScaler, Decision Tree, Logistic Regression, and Random Forest.",
        "Achieved 100% held-out test accuracy and Macro-F1 = 1.0000 with Random Forest ensembles."
      ]
    },
    p4: {
      cat: "Big Data · Standard Library Python",
      title: "Pure Python MapReduce Engine",
      desc: "Implemented the functional Map, Shuffle/Group, and Reduce programming model from scratch without external frameworks.",
      points: [
        "Emits intermediate (word, 1) files per input split before key-based grouping and reduction.",
        "Supports optional text normalization for multi-document English corpora."
      ]
    },
    p5: {
      cat: "Networking · Diagnostics & TLS 1.3",
      title: "GitHub Pages Protocol & Route Analysis",
      desc: "Inspected full-stack web delivery protocols across DNS resolution, ICMP echo, routing hops, and HTTPS.",
      points: [
        "Resolved Fastly CDN Anycast A/AAAA records and analyzed round-trip latency.",
        "Captured DNS queries, TCP handshakes, HTTP redirects, and TLS 1.3 SNI/Application Data frames in Wireshark."
      ]
    }
  };

  var backdrop = document.getElementById("modalBackdrop");
  var closeBtn = document.getElementById("modalClose");
  var mCat = document.getElementById("modalCat");
  var mTitle = document.getElementById("modalTitle");
  var mDesc = document.getElementById("modalDesc");
  var mPoints = document.getElementById("modalPoints");

  projCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var info = details[card.getAttribute("data-modal")];
      if (!info || !backdrop) return;
      mCat.textContent = info.cat;
      mTitle.textContent = info.title;
      mDesc.textContent = info.desc;
      mPoints.innerHTML = info.points.map(function (pt) {
        return "<li>" + pt + "</li>";
      }).join("");
      backdrop.hidden = false;
    });
  });

  if (closeBtn && backdrop) {
    closeBtn.addEventListener("click", function () { backdrop.hidden = true; });
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  }

  // Contact form live validation & mailto handoff
  var form = document.getElementById("contactForm");
  var sendBtn = document.getElementById("sendBtn");
  var formHint = document.getElementById("formHint");
  if (form && sendBtn) {
    form.addEventListener("input", function () {
      sendBtn.disabled = !form.checkValidity();
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var subj = encodeURIComponent("Homepage Message from " + fd.get("sender"));
      var body = encodeURIComponent(fd.get("message") + "\n\nReply to: " + fd.get("email"));
      formHint.textContent = "Opening mail client to hvycrdj@163.com...";
      window.location.href = "mailto:hvycrdj@163.com?subject=" + subj + "&body=" + body;
      form.reset();
      sendBtn.disabled = true;
    });
  }

  // Subtle follower dot (Bentofolio touch)
  var dot = document.getElementById("cursorDot");
  if (dot) {
    window.addEventListener("mousemove", function (e) {
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
    });
  }
});
