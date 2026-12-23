(function () {
  const sb = window.kardamSupabase;
  const cards = document.getElementById("cards");
  const none = document.getElementById("none");

  if (!cards) return;

  if (!sb) {
    console.warn("Kardam Writes: Supabase connection not available; showing starter cards.");
    return;
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>'"]/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;"
      }[char];
    });
  }

  function safeUrl(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";
    if (/^https?:\/\//i.test(raw) || (/^[a-zA-Z0-9._\-\/]+$/.test(raw) && !raw.startsWith("//"))) {
      return raw;
    }
    return "";
  }

  function formatDate(date) {
    if (!date) return "";
    try {
      const parsed = new Date(date);
      if (Number.isNaN(parsed.getTime())) return "";
      return parsed.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch (e) {
      return "";
    }
  }

  function getCategoryLabel(category) {
    const labels = {
      news: "📰 News / Labarai",
      politics: "🏛️ Politics / Siyasa",
      sports: "⚽ Sports / Wasanni",
      education: "📚 Ilimi / Education",
      history: "📜 Tarihi / History",
      lifestyle: "🌍 Rayuwa / Lifestyle",
      technology: "💻 Fasaha / Technology",
      business: "💼 Business / Kasuwanci",
      opinion: "💭 Opinion / Ra'ayi"
    };

    return labels[category] || category || "Article";
  }

  function imageHTML(article, category) {
    const image = safeUrl(article.image_url);
    const badge = esc(String(category || "ARTICLE").toUpperCase());

    if (!image) {
      return `
        <div class="dynamic-placeholder">
          <span>${badge}</span>
        </div>
      `;
    }

    return `
      <img
        class="dynamic-article-image"
        src="${esc(image)}"
        alt="${esc(article.title || "Article image")}"
        loading="lazy"
      >
      <div class="dynamic-image-fallback">
        <span>${badge}</span>
      </div>
    `;
  }

  function renderArticles(data) {
    if (!data || !data.length) {
      // Keep starter cards visible if database has no published articles yet
      return;
    }

    if (none) {
      none.hidden = true;
    }

    cards.innerHTML = data.map(function (article) {
      const category = String(article.category_slug || "").toLowerCase().trim();
      const articleUrl = `article.html?id=${encodeURIComponent(article.id)}`;
      const dateStr = formatDate(article.created_at);
      const viewsNum = Number(article.views);
      const viewsStr = Number.isFinite(viewsNum) && viewsNum > 0
        ? `👁️ ${viewsNum.toLocaleString()}`
        : "";

      const metaParts = [];
      if (dateStr) metaParts.push(`<span>${esc(dateStr)}</span>`);
      if (viewsStr) metaParts.push(`<span>${esc(viewsStr)}</span>`);
      const metaHTML = metaParts.length
        ? `<div class="card-meta">${metaParts.join("<span>•</span>")}</div>`
        : "";

      return `
        <article data-cat="${esc(category)}" class="article-card">
          <a href="${articleUrl}" class="pic dynamic-pic" aria-label="${esc(article.title || "Read article")}">
            ${imageHTML(article, category)}
          </a>

          <div class="pad">
            <small>${esc(getCategoryLabel(category))}</small>

            <h3>
              <a href="${articleUrl}">${esc(article.title || "Untitled Article")}</a>
            </h3>

            ${metaHTML}

            <p>${esc(article.excerpt || "")}</p>

            <div class="card-footer">
              <a href="${articleUrl}" class="read">Read article →</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Wire image error fallbacks cleanly without inline JS handlers
    cards.querySelectorAll(".dynamic-article-image").forEach(function (img) {
      img.addEventListener("error", function () {
        img.style.display = "none";
        const fallback = img.nextElementSibling;
        if (fallback && fallback.classList.contains("dynamic-image-fallback")) {
          fallback.style.display = "flex";
        }
      });
    });

    if (window.renderHomeCards) {
      window.renderHomeCards();
    }
  }

  async function loadArticles() {
    try {
      const result = await sb
        .from("articles")
        .select("id, title, slug, excerpt, category_slug, image_url, views, created_at")
        .eq("status", "published")
        .order("created_at", { ascending: false })
        .limit(50);

      if (result.error) {
        console.error("Kardam Writes article loading error:", result.error);
        return;
      }

      renderArticles(result.data || []);
    } catch (error) {
      console.error("Kardam Writes homepage error:", error);
    }
  }

  loadArticles();
})();
