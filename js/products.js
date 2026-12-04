// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
    {id: 1, name: "Hp pavillion", category: "HP", price: 195, image: "images/hp.jpg",
hue: 24, featured: false, description: "intel i7, Fingerprint ,x360 touchscreen"
    },
    {id:2,  name: "HP elitebook", category: "HP", price: 180, image: "images/Dell.jpg",
hue: 140, featured: false, description: "intel i8,Fingerprint  RAM:DDR5 16GB TOUCHSCREEN, ."
    },
    {id: 3, name: "Hp zbook", category: "HP", price: 160, image:"images/hp360.jpg",
hue: 32, featured: false, description: "Core i7, 360,Fingerprint, rounded,x360 RAM:DDR5 TOUCHSCREEN",
},
    { id: 4, name: "MACBOOK PRO", category: "MACBOOK", price: 260, image:"images/macbook2.jpg",
hue: 210, featured: true, description: "PRO14 M5 2026, FACEID, X360,Full HDMI."
},
    { id: 5, name: "Del latitude 2in1 ", category: "DEL", price: 180, image:"images/Zed.jpg",
hue: 10, featured: false, description: "intel corei5, Fingerprint, 8thgeneration, RAM:8GB DDR4." },
    { id: 6, name: "MACBOOK PRO", category: "MACBOOK", price: 250, image:"images/macbook6.jpg",
hue: 45, featured: true, description: "PRO14 M5 2026, FACEID Graphics:intel uhd."
},
    { id: 7, name: "Del x180", category: "DEL", price: 195, image:"images/Del2.jpg",
hue: 38, featured: false, description: "intel core18 10thGen,fingerprint."
},
    { id: 8, name: "Del x360", category: "DEL", price: 190, image:"images/lenovo.jpg",
hue: 330, featured: false, description: "Touchscreen, intelcore17 10gen,fingerprint."
},
    { id: 9, name: "Thinkpad T14", category: "THINKPAD", price: 180, image:"images/thinkpad2.jpg",
hue: 190, featured: false, description: "intelcorei5, touchscrren,x360."
},
    { id: 10, name: "Lenovo thinkpad t14s Gen4", category: "THINKPAD", price: 190, image:"images/thinkpad3.jpg",
hue: 260, featured: false, description: "RAM:16GB DDR5, HARDDRIVE:512GB, GRAPHICS:AMD."
},
    { id: 11, name: "Zed", category: "ZED", price: 200, image:"images/Zed1.jpg",
hue: 90, featured: false, description: "ram:16gb, touchscreen." },
    { id: 12, name: "Zed", category: "ZED", price: 220, image:"images/Zed1.jpg",
hue: 16, featured: true, description: "X360,FHD DISPLAY,touchscreen, FINGERPRINT." },
    { id: 13, name: "Zed", category: "ZED", price: 210, image:"images/Zed.jpg",
hue: 50, featured: true, description: " intel corei8, keyboardlight,x360,touchscreen ."
},
    { id: 14, name: "Lenovo thinkpad T15s Gen4", category: "THINKPAD", price: 200, image:"images/thinkpad lenovo.jpg",
hue: 110, featured: false, description: "intelcorei8, 4thGen,touchscreen."
},
]

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
return "$" + n.toFixed(2);
}


// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
    return `
    <article class="card">
    <div class="card-media">${productMedia(p)}</div>
    <div class="card-body">
    <p class="card-cat">${p.category}</p>
    <h3 class="card-title">${p.name}</h3>
    <p class="card-desc">${p.description}</p>
    <div class="card-foot">
    <span class="price">${formatPrice(p.price)}</span>
    <button class="btn btn-small" data-add="${p.id}">Add to
    cart</button>
    </div>
    </div>
    </article>`;
}