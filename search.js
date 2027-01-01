document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("header-search-input");
    if (!searchInput) return;

    // 1. Poori Website ke Pages aur Products ka Data
    const storeItems = [
        // Pages / Sections
        { name: "Gift Cards & E-Vouchers", cat: "Gift Cards Page", priceStr: "Rs. 2,000 - 25,000", priceNum: 5000, img: "./img/klapna.jpg", link: "./giftcard.html", keywords: "gift card voucher present" },
        { name: "All Collections 2026", cat: "Collections Page", priceStr: "Explore", priceNum: 0, img: "./img/winter-banner.jpg", link: "./collection.html", keywords: "collection winter festive streetwear" },
        { name: "Mega Flash Deals & Discounts", cat: "Deals Page", priceStr: "Up to 50% OFF", priceNum: 0, img: "./img/deal1.jpg", link: "./deals.html", keywords: "deal sale offer discount off" },
        { name: "Creators & Style Icons", cat: "Creators Page", priceStr: "Shop Looks", priceNum: 0, img: "./img/creator1.jpg", link: "./creators.html", keywords: "creator influencer look style" },
        { name: "All Categories (Shoes, Fashion, Tech)", cat: "Categories Page", priceStr: "Browse All", priceNum: 0, img: "./img/shoes1.jpg", link: "./categories.html", keywords: "category categories all items" },

        // Products across all files
        { name: "Sport Running Sneakers", cat: "Categories • Shoes", priceStr: "Rs. 3,499", priceNum: 3499, img: "./img/shoes1.jpg", link: "./categories.html?search=sneakers", keywords: "shoes sneakers footwear running" },
        { name: "Classic Urban Trainers", cat: "Categories • Shoes", priceStr: "Rs. 4,200", priceNum: 4200, img: "./img/shoes2.jpg", link: "./categories.html?search=trainers", keywords: "shoes trainers footwear" },
        { name: "White Platform Sneakers", cat: "Creators Pick • Shoes", priceStr: "Rs. 3,800", priceNum: 3800, img: "./img/shoes1.jpg", link: "./creators.html?search=sneakers", keywords: "shoes sneakers ayesha" },
        { name: "Wireless Studio Headphones", cat: "Categories • Electronics", priceStr: "Rs. 6,500", priceNum: 6500, img: "./img/headphone1.jpg", link: "./categories.html?search=headphones", keywords: "headphones audio wireless tech" },
        { name: "Smart Fitness Watch Pro", cat: "Categories • Electronics", priceStr: "Rs. 4,999", priceNum: 4999, img: "./img/watch1.jpg", link: "./categories.html?search=watch", keywords: "watch smartwatch fitness" },
        { name: "Woolen Overcoat & Scarf Set", cat: "Collections • Winter", priceStr: "Rs. 6,900", priceNum: 6900, img: "./img/winter1.jpg", link: "./collections.html?search=overcoat", keywords: "winter coat jacket scarf collection" },
        { name: "Embroidered Velvet Clutch", cat: "Collections • Festive", priceStr: "Rs. 3,200", priceNum: 3200, img: "./img/festive1.jpg", link: "./collections.html?search=clutch", keywords: "bag clutch wedding festive collection" },
        { name: "Pro Running Sneakers (50% OFF)", cat: "Flash Deals", priceStr: "Rs. 3,000", priceNum: 3000, img: "./img/deal1.jpg", link: "./deals.html?search=sneakers", keywords: "deal shoes discount" },
        { name: "Hydrating Glow Serum", cat: "Categories • Beauty", priceStr: "Rs. 1,850", priceNum: 1850, img: "./img/beauty1.jpg", link: "./categories.html?search=serum", keywords: "beauty skincare serum glow" },
        { name: "Modern Velvet Accent Chair", cat: "Categories • Home", priceStr: "Rs. 12,500", priceNum: 12500, img: "./img/home1.jpg", link: "./categories.html?search=chair", keywords: "home decor chair furniture" }
    ];

    // 2. Agar doosre page se ?search=... ke saath aaye hain, toh us page par woh product highlight/filter karein
    const urlParams = new URLSearchParams(window.location.search);
    const incomingQuery = urlParams.get("search");
    if (incomingQuery) {
        searchInput.value = incomingQuery;
        const pageCards = document.querySelectorAll(".product-card");
        if (pageCards.length > 0) {
            pageCards.forEach(function (card) {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(incomingQuery.toLowerCase()) ? "" : "none";
            });
        }
    }

    // 3. Search Bar ke neeche Live Dropdown Box
    const searchBox = searchInput.closest(".search-box");
    searchBox.style.position = "relative";

    const dropdown = document.createElement("div");
    dropdown.style.cssText = `
        position: absolute;
        top: 52px;
        left: 0;
        width: 100%;
        max-height: 360px;
        overflow-y: auto;
        background: #FFFFFF;
        color: #0B0E26;
        border-radius: 12px;
        box-shadow: 0 12px 30px rgba(0,0,0,0.25);
        border: 1px solid #E2E8F0;
        display: none;
        z-index: 9999;
    `;
    searchBox.appendChild(dropdown);

    // 4. Typing par Results Dikhayein + Enter dabane par Direct us File par Bhejein
    searchInput.addEventListener("keyup", function (e) {
        const query = searchInput.value.toLowerCase().trim();

        if (query === "") {
            dropdown.style.display = "none";
            return;
        }

        const matches = storeItems.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.cat.toLowerCase().includes(query) ||
            item.keywords.toLowerCase().includes(query)
        );

        // Agar user ENTER dabaye toh seedha pehle matching page/file par le jaye
        if (e.key === "Enter") {
            if (matches.length > 0) {
                window.location.href = matches[0].link;
            } else {
                window.location.href = "./categories.html?search=" + encodeURIComponent(query);
            }
            return;
        }

        // Dropdown mein matches show karein
        dropdown.innerHTML = "";
        dropdown.style.display = "block";

        if (matches.length === 0) {
            dropdown.innerHTML = `<div style="padding:16px; text-align:center; color:#64748B; font-size:13.5px;">Press <strong>Enter</strong> to search "${searchInput.value}" in Categories</div>`;
            return;
        }

        matches.forEach(function (item) {
            const row = document.createElement("a");
            row.href = item.link;
            row.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 10px 14px;
                border-bottom: 1px solid #F1F5F9;
                text-decoration: none;
                color: #0B0E26;
                gap: 10px;
            `;
            row.innerHTML = `
                <div style="display:flex; align-items:center; gap:10px;">
                    <img src="${item.img}" style="width:42px; height:42px; object-fit:cover; border-radius:6px; background:#F1F5F9;">
                    <div>
                        <div style="font-size:13.5px; font-weight:700;">${item.name}</div>
                        <div style="font-size:11.5px; color:#2563EB; font-weight:600;">${item.cat} • ${item.priceStr}</div>
                    </div>
                </div>
                <i class="fa-solid fa-arrow-right" style="color:#94A3B8; font-size:13px;"></i>
            `;
            row.addEventListener("mouseenter", () => row.style.background = "#F8FAFC");
            row.addEventListener("mouseleave", () => row.style.background = "#FFFFFF");
            dropdown.appendChild(row);
        });
    });

    // Bahar click karne par dropdown band karein
    document.addEventListener("click", function (e) {
        if (!searchBox.contains(e.target)) {
            dropdown.style.display = "none";
        }
    });
});
