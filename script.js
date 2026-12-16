/* =====================================================
   1. YOUR CONTENT  (edit only this part)
   Each product is:  [ "Name", "Short description", "photo file name" ]
   Each gallery photo is:  [ "Title", "photo file name" ]
   ===================================================== */
const PRODUCT_FOLDER = "products&sservices/";
const GALLERY_FOLDER = "Gallery/";

const categories = [
    {
        id: "fresh", name: "Fresh Flowers", tint: "#FDE7EE",
        text: "Fresh stems for gifting, decorating, or brightening your day.",
        items: [
            ["Fresh Roses", "Classic, romantic stems.", "Fresh_roses.png"],
            ["Sunflowers", "Bright, cheerful blooms.", "Sunflower.png"],
            ["Lilies", "Elegant and fragrant.", "Lilies.png"],
            ["Gerbera Daisy", "Playful, colorful petals.", "gerbera daisy.png"]
        ]
    },
    {
        id: "bouquets", name: "Bouquets", tint: "#FFEDE8",
        text: "Hand-wrapped bouquets, ready to give.",
        items: [
            ["Rose Bouquet", "A timeless way to say I love you.", "Rose_boquet.png"],
            ["Graduation Bouquet", "Celebrate their big day.", "Graduation_flower.png"],
            ["Anniversary Bouquet", "Made to mark years of love.", "Anniversary Boquet.png"],
            ["Chocolate Bouquet", "Flowers paired with sweet treats.", "ChocolateBoq.png"]
        ]
    },
    {
        id: "money", name: "Money Bouquets", tint: "#E4F6EA",
        text: "A gift they can use, wrapped beautifully.",
        items: [
            ["Money Rose Bouquet", "Bills folded into roses.", "Money_Rose_Bouquet.png"]
        ]
    },
    {
        id: "frames", name: "Flower Frames", tint: "#FFE7E1",
        text: "Flowers and frames, made to be kept for years.",
        items: [
            ["Flower Frame 1", "Flowers framed to treasure.", "flower_frame1.png"],
            ["Flower Frame 2", "Fresh blooms in a frame to keep your memories alive.", "flower_frame2.png"],
            ["Flower Frame 3", "Beautiful preserved flowers, framed to last forever.", "flower_frame3.png"],
            ["Flower Frame 4", "A timeless frame of blooms for someone you love.", "flower_frame4.png"]
        ]
    },
    {
        id: "funeral", name: "Funeral Flowers", tint: "#ECE8F2",
        text: "Gentle arrangements to honor a loved one.",
        items: [
            ["Standing Spray", "A tall, graceful tribute.", "Standing_Spray.png"],
            ["Funeral Wreath", "A circle of remembrance.", "Funeral Wreath.png"],
            ["Sympathy Bouquet", "A quiet gesture of comfort.", "Sympathy_Bouquet.png"],
            ["Casket Spray", "A graceful tribute for the casket.", "casket spray.jpeg"]
        ]
    },
    {
        id: "custom", name: "Customized Arrangements", tint: "#F3E6FB",
        text: "Tell us your colors and budget. We design it just for you.",
        items: [
            ["Made-to-Order Bouquet", "Your colors, your flowers.", "Made_to_order.png"],
            ["Birthday Arrangement", "Fresh blooms to make their birthday special.", "birthday_arrangments.jpeg"],
            ["Flower Basket", "A cozy basket of fresh flowers.", "Flower_basket.png"],
            ["Wake Arrangement", "Flowers to honor and remember them.", "wake_arrangements.jpeg"]
        ]
    },
    {
        id: "events", name: "Event Decorations", tint: "#FFF3CF",
        text: "Floral setups for weddings, birthdays, and memorials.",
        items: [
            ["Wedding Flowers", "Bridal, aisle, and ceremony details.", "Wedding_flowers.jpg"],
            ["Birthday Setups", "A complete birthday set with fresh blooms and sweet surprises.", "Birthday_Setups.jpg"],
            ["Memorial Flowers", "Peaceful arrangements.", "Memorial_Flowers.jpg"],
            ["Stage Flowers", "Blooms for any stage or party.", "stage_decor.jpeg"]
        ]
    }
];

const gallery = [
    ["Our Shop", "misraem_establishment.webp"],
    ["Graduation Bouquet", "gallery 6.jpg"],
    ["Money Bouquet", "Birthday_Setups.jpg"],
    ["Rose Bouquet", "gallery 1.jpg"],
    ["Sympathy Wreath", "gallery 3.jpg"],
    ["Wedding Setup", "wedding.jpg"],
    ["Custom Arrangement", "gallery 5.jpg"],
    ["Sunflower Bouquet", "gallery 2.webp"],
    ["Flower Frame", "funeral_flower.webp"],
    ["Fresh Flower", "fresh_flower_1.webp"],
    ["Funeral Flowers", "gallery_7.webp"],
    ["Birthday Setup", "gallery_4.webp"],
];

function zoomBox(ids, i, closeTo, src, alt, caption = "") {
    const prev = ids[(i - 1 + ids.length) % ids.length];
    const next = ids[(i + 1) % ids.length];
    const arrows = ids.length > 1
        ? `<a class="arrow prev" href="#${prev}" aria-label="Previous photo">&#8249;</a>
           <a class="arrow next" href="#${next}" aria-label="Next photo">&#8250;</a>`
        : "";   // only one photo in the category: no arrows

    return `<div class="zoom">
                <img src="${src}" alt="${alt}">
                ${caption}
                <a class="close" href="#${closeTo}" aria-label="Close photo">&times;</a>
                ${arrows}
            </div>`;
}

const productsBox = document.getElementById("products");
productsBox.innerHTML = categories.map((cat, c) => {
    const ids = cat.items.map((_, i) => cat.id + "-" + (i + 1));

    const cards = cat.items.map(([name, text, file], i) => {
        const caption = '<span class="caption">' + name + "</span>";
        const box = zoomBox(ids, i, "panel-" + cat.id, PRODUCT_FOLDER + file, name, caption);

        return `
        <article class="card" id="${ids[i]}">
            <div class="photo">
                ${box}
                <a class="open" href="#${ids[i]}" aria-label="View ${name} full screen"></a>
            </div>
            <h4>${name}</h4>
            <p>${text}</p>
        </article>`;
    }).join("");

    return `
        <div class="category" style="--tint: ${cat.tint};">
            <input type="radio" name="category" id="${cat.id}"${c === 0 ? " checked" : ""}>
            <label for="${cat.id}">${cat.name}</label>
            <div class="panel" id="panel-${cat.id}">
                <div class="intro">
                    <h3>${cat.name}</h3>
                    <p>${cat.text}</p>
                </div>
                <div class="cards">${cards}</div>
            </div>
        </div>`;
}).join("");

const photoIds = gallery.map((_, i) => "photo-" + (i + 1));

document.getElementById("gallery").innerHTML = gallery.map(([title, file], i) => {
    const credit = i === 0
        ? "© Misraem's Flowershop Location"
        : "© Misraem's Flowershop Facebook page";

    const creditHTML = `<div class="gallery-credit">${credit}</div>`;

    return `
        <figure class="tile" id="${photoIds[i]}">
            ${zoomBox(photoIds, i, "Gallery", GALLERY_FOLDER + file, title, creditHTML)}
            <a class="open" href="#${photoIds[i]}" aria-label="Open photo: ${title}"></a>
            <figcaption>Click to View</figcaption>
        </figure>`;
}).join("");

/* =====================================================
   3. ANIMATIONS  (the looks are in styles.css, section 10)
   ===================================================== */
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const random = (min, max) => min + Math.random() * (max - min);

function whenVisible(elements, threshold, action) {
    const watcher = new IntersectionObserver((entries) => {
        const seen = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
        seen.forEach((el) => watcher.unobserve(el));
        if (seen.length) action(seen);
    }, { threshold });

    elements.forEach((el) => watcher.observe(el));
}

const revealItems = document.querySelectorAll(
    "#About h2, #About .lead, .about-grid, #Products h2, #Products .lead, " +
    "#Gallery h2, #Gallery .lead, #Contact h2, #Contact .lead, .map, .footer-grid"
);
revealItems.forEach((el) => el.classList.add("reveal"));
whenVisible(revealItems, 0.15, (list) => list.forEach((el) => el.classList.add("show")));

function popIn(list) {
    if (calm) return;
    list.forEach((el, i) => {
        el.style.setProperty("--delay", i * 0.12 + "s");
        el.classList.add("pop");
        el.addEventListener("animationend", () => el.classList.remove("pop"), { once: true });
    });
}

whenVisible(document.querySelectorAll(".tile"), 0.2, popIn);
whenVisible([productsBox], 0.3, () => popIn(document.querySelectorAll(".category input:checked ~ .panel .card")));

document.querySelectorAll(".category input").forEach((radio) => {
    radio.addEventListener("change", () => popIn(radio.parentElement.querySelectorAll(".card")));
});

const bar = document.createElement("div");
bar.className = "progress";
document.body.appendChild(bar);

window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}, { passive: true });

if (!calm) {
    const layer = document.createElement("div");
    layer.className = "petal-layer";

    for (let i = 0; i < 26; i++) {
        const petal = document.createElement("span");
        const size = random(14, 26);
        petal.className = "petal";
        petal.style.cssText =
            "left:" + random(0, 100) + "%;" +
            "width:" + size + "px;height:" + size * 1.3 + "px;" +
            "--drift:" + random(-150, 150) + "px;" +
            "animation-duration:" + random(11, 20) + "s;" +
            "animation-delay:-" + random(0, 20) + "s;";
        layer.appendChild(petal);
    }
    document.body.appendChild(layer);
}

function burst(x, y, count, spread, size) {
    if (calm) return;
    for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");
        const angle = random(0, Math.PI * 2);
        const distance = random(spread * 0.4, spread);
        const s = random(size * 0.6, size);
        petal.className = "burst";
        petal.style.cssText =
            "left:" + x + "px;top:" + y + "px;width:" + s + "px;height:" + s * 1.3 + "px;" +
            "--dx:" + Math.cos(angle) * distance + "px;" +
            "--dy:" + Math.sin(angle) * distance + "px;";
        petal.addEventListener("animationend", () => petal.remove());
        document.body.appendChild(petal);
    }
}

document.addEventListener("click", (e) => {
    if (e.target.closest(".category label, .button, .socials a")) {
        burst(e.clientX, e.clientY, 12, 90, 14);
    }
});

let lastTrail = 0;
document.getElementById("Home").addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || Date.now() - lastTrail < 90) return;
    lastTrail = Date.now();
    burst(e.clientX, e.clientY, 1, 40, 10);
});

/* Menu button (the three lines) */
const header = document.querySelector("header");
const menuButton = document.querySelector(".menu-btn");

function setMenu(open) {
    header.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
document.addEventListener("click", (e) => { if (!header.contains(e.target)) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.querySelectorAll("nav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));