const loadPosts = async () => {
  const container = document.getElementById("cards-container");

  container.innerHTML = `<div class="loading">⏳ Загрузка постов...</div>`;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status} ${response.statusText}`);
    }

    const posts = await response.json();

    if (!Array.isArray(posts) || posts.length === 0) {
      throw new Error("Получен пустой ответ или данные в неверном формате");
    }

    const placeholderImage =
      "https://i.pinimg.com/736x/8f/81/f1/8f81f19b8f50efe131dd920570fc1837.jpg";

    const escapeHtml = (unsafe) => {
      if (!unsafe) return "";
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const cardsHTML = posts
      .map(
        (post) => `
                    <div class="card">
                        <img 
                            class="card-image" 
                            src="${placeholderImage}" 
                            alt="Изображение к посту ${post.id}"
                            loading="lazy"
                        >
                        <div class="card-content">
                            <h3 class="card-title">${escapeHtml(post.title)}</h3>
                            <p class="card-description">${escapeHtml(post.body)}</p>
                        </div>
                    </div>
                `,
      )
      .join("");

    container.innerHTML = cardsHTML;
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);

    const escapeHtml = (unsafe) => {
      if (!unsafe) return "";
      return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    container.innerHTML = `
                    <div class="error">
                        ❌ Не удалось загрузить посты.<br>
                        <span style="font-size: 0.9rem; color: #6c757d;">${escapeHtml(error.message)}</span>
                    </div>
                `;
  }
};

loadPosts();
