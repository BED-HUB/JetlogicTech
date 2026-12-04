document.addEventListener("DOMContentLoaded", () => {
    const featured = document.getElementById("featured-grid");
    featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0,
        4).map(productCard).join("");
        const cats = document.getElementById("category-grid");
        cats.innerHTML = CATEGORIES.map(cat => {
            const sample = PRODUCTS.find(p => p.category === cat);
            const count = PRODUCTS.filter(p => p.category === cat).length;
            const imgs = {
                HP: "images/hp.jpg",
                MACBOOK:"images/macbook2.jpg",
                DEL:"images/Dell.jpg",
                THINKPAD:"images/thinkpad.jpg",
                ZED:"images/lenovo.jpg"
            };

            return `
            <a class="category" href="shop.html?category=${encodeURIComponent(cat)}"
                style="--h:${sample.hue};
                       background-color:#333;
                       background-image: linear-gradient(to top, rgba"(0,0,0,.65), rgba(0,0,0,.1)), url('$ {imgs[cat]}');
                       backgorund-size:cover,
               <span class="category-name">${cat}</span>
               <span class="category-count">${count} items</span>
            </a>`;
        }).join("");
    });