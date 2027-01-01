document.addEventListener("DOMContentLoaded", function () {
    // ==========================================
    // 1. CATEGORY BAR SLIDER & ACTIVE BORDER
    // ==========================================
    const track = document.getElementById("slider-track");
    const moreBtns = document.querySelectorAll(".more-btn");
    const categoryItems = document.querySelectorAll(".category-item:not(.more-btn)");
    let slideIndex = 0;

    moreBtns.forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            if (slideIndex === 0) {
                slideIndex = 1;
            } else if (slideIndex === 1) {
                slideIndex = 2;
            } else {
                slideIndex = 0;
            }
            if (track) {
                track.style.transform = "translateX(-" + (slideIndex * 100) + "%)";
            }
        });
    });

    categoryItems.forEach(function (item) {
        item.addEventListener("click", function (e) {
            e.preventDefault();
            categoryItems.forEach(function (el) {
                el.classList.remove("active");
            });
            item.classList.add("active");
        });
    });

    // ==========================================
    // 2. COLLECTIONS SLIDER & CARD IMAGE ARROWS
    // ==========================================
    const colTrack = document.getElementById("collections-track");
    const colMoreBtn = document.getElementById("collections-more-btn");
    const colBtnText = document.getElementById("collections-btn-text");
    let colSlideIndex = 0;

    if (colMoreBtn && colTrack) {
        colMoreBtn.addEventListener("click", function (e) {
            e.preventDefault();
            if (colSlideIndex === 0) {
                colSlideIndex = 1;
                colBtnText.innerText = "More";
            } else if (colSlideIndex === 1) {
                colSlideIndex = 2;
                colBtnText.innerText = "Back";
            } else {
                colSlideIndex = 0;
                colBtnText.innerText = "View All";
            }
            colTrack.style.transform = "translateX(-" + (colSlideIndex * 100) + "%)";
        });
    }

    const collectionCards = document.querySelectorAll(".collection-card");
    collectionCards.forEach(function (card) {
        const nextBtn = card.querySelector(".card-next-btn");
        const cardImg = card.querySelector(".card-img");
        const dataImages = card.getAttribute("data-images");
        if (nextBtn && cardImg && dataImages) {
            const imageList = dataImages.split(",");
            let imgIndex = 0;

            nextBtn.addEventListener("click", function (e) {
                e.stopPropagation();
                if (imgIndex < imageList.length - 1) {
                    imgIndex++;
                } else {
                    imgIndex = 0;
                }
                cardImg.style.opacity = "0.4";
                setTimeout(function () {
                    cardImg.src = imageList[imgIndex].trim();
                    cardImg.style.opacity = "1";
                }, 150);
            });
        }
    });

    // ==========================================
    // 3. RECOMMENDED PRODUCTS SLIDER & WISHLIST HEART
    // ==========================================
    const prodTrack = document.getElementById("products-track");
    const prodMoreBtn = document.getElementById("products-more-btn");
    const prodBtnText = document.getElementById("products-btn-text");
    let prodSlide = 0;

    if (prodMoreBtn && prodTrack) {
        prodMoreBtn.addEventListener("click", function (e) {
            e.preventDefault();
            if (prodSlide === 0) {
                prodSlide = 1;
                prodBtnText.innerText = "Back";
            } else {
                prodSlide = 0;
                prodBtnText.innerText = "See More";
            }
            prodTrack.style.transform = "translateX(-" + (prodSlide * 100) + "%)";
        });
    }

    const wishlistBtns = document.querySelectorAll(".wishlist-btn");
    wishlistBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const icon = btn.querySelector("i");
            if (icon.classList.contains("fa-regular")) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
                icon.style.color = "#FF6B6B";
            } else {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
                icon.style.color = "#475569";
            }
        });
    });

    // ==========================================
    // 4. TRENDING NOW SLIDER & FLASH TIMER
    // ==========================================
    const trendingTrack = document.getElementById("trending-track");
    const trendingBtn = document.getElementById("trending-see-all");
    let trendingStep = 0;

    if (trendingBtn && trendingTrack) {
        trendingBtn.addEventListener("click", function (e) {
            e.preventDefault();
            if (trendingStep === 0) {
                trendingStep = 1;
                trendingBtn.innerText = "Back";
            } else {
                trendingStep = 0;
                trendingBtn.innerText = "See All";
            }
            trendingTrack.style.transform = "translateX(-" + (trendingStep * 100) + "%)";
        });
    }

    const hrsEl = document.getElementById("flash-hrs");
    const minsEl = document.getElementById("flash-mins");
    const secsEl = document.getElementById("flash-secs");
    let totalSeconds = (2 * 3600) + (45 * 60) + 18;

    if (hrsEl && minsEl && secsEl) {
        setInterval(function () {
            if (totalSeconds > 0) {
                totalSeconds--;
                let hrs = Math.floor(totalSeconds / 3600);
                let mins = Math.floor((totalSeconds % 3600) / 60);
                let secs = totalSeconds % 60;

                hrsEl.innerText = hrs < 10 ? "0" + hrs : hrs;
                minsEl.innerText = mins < 10 ? "0" + mins : mins;
                secsEl.innerText = secs < 10 ? "0" + secs : secs;
            }
        }, 1000);
    }

    const shopSaleBtn = document.getElementById("shop-sale-btn");
    const productsSection = document.querySelector(".products-section");

    if (shopSaleBtn && productsSection) {
        shopSaleBtn.addEventListener("click", function () {
            productsSection.scrollIntoView({ behavior: "smooth" });
        });
    }

    // ==========================================
    // 5. REVIEWS & NEWSLETTER FORMS
    // ==========================================
    const viewReviewsBtn = document.getElementById("view-reviews-btn");
    const extraReviews = document.querySelectorAll(".extra-review");

    if (viewReviewsBtn) {
        viewReviewsBtn.addEventListener("click", function (e) {
            e.preventDefault();
            if (viewReviewsBtn.innerText === "View All Reviews") {
                extraReviews.forEach(function (card) {
                    card.style.display = "flex";
                });
                viewReviewsBtn.innerText = "Show Less";
            } else {
                extraReviews.forEach(function (card) {
                    card.style.display = "none";
                });
                viewReviewsBtn.innerText = "View All Reviews";
            }
        });
    }

    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterEmail = document.getElementById("newsletter-email");

    if (newsletterForm && newsletterEmail) {
        newsletterForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (newsletterEmail.value.trim() !== "") {
                alert("Thank you for subscribing to KALPNA! Check your inbox for your 15% discount code.");
                newsletterEmail.value = "";
            } else {
                alert("Please enter a valid email address.");
            }
        });
    }

    const loopForm = document.getElementById("loop-form");
    const loopEmail = document.getElementById("loop-email");
    const loopBtn = document.getElementById("loop-btn");
    const loopMsg = document.getElementById("loop-msg");

    if (loopForm && loopEmail) {
        loopForm.addEventListener("submit", function (e) {
            e.preventDefault();
            if (loopEmail.value.trim() !== "") {
                loopMsg.style.color = "#059669";
                loopMsg.innerText = "Subscribed! Use code KALPNA15 for 15% off.";
                loopBtn.innerHTML = 'Subscribed <i class="fa-solid fa-check"></i>';
                loopBtn.style.background = "#059669";
                loopEmail.value = "";
            } else {
                loopMsg.style.color = "#DC2626";
                loopMsg.innerText = "Please enter a valid email address.";
            }
        });
    }

    // ==========================================
    // 6. HEADER LOGO, HEART, USER & ADD TO ORDER
    // ==========================================
    const brandLogo = document.getElementById("brand-logo") || document.querySelector(".logo");
    const userIconBtn = document.getElementById("user-icon-btn");
    const headerHeartBtn = document.getElementById("heart-icons");
    const bagBadge = document.getElementById("bag-badge");
    const allProductCards = document.querySelectorAll(".product-card");
    const addBtns = document.querySelectorAll(".add-cart-btn");

    // LocalStorage se saved items load karein
    let myBag = JSON.parse(localStorage.getItem("kalpnaBag")) || [];
    if (bagBadge) {
        bagBadge.innerText = myBag.length;
    }

    // Logo Click -> Top Scroll & Reset Product Cards
    if (brandLogo) {
        brandLogo.addEventListener("click", function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            const searchInput = document.getElementById("header-search-input");
            if (searchInput) {
                searchInput.value = "";
            }
            allProductCards.forEach(function (card) {
                card.style.display = "block";
            });
        });
    }

    // Header Heart Icon Toggle
    if (headerHeartBtn) {
        headerHeartBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const icon = headerHeartBtn.querySelector("i");
            if (icon.classList.contains("fa-regular")) {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
                icon.style.color = "#FF6B6B";
            } else {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
                icon.style.color = "#FFFFFF";
            }
        });
    }

  

    // Add Product (Shoes etc.) to Order / Cart
    addBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const card = btn.closest(".product-card");
            const name = card.querySelector("h4").innerText;
            const priceStr = card.querySelector(".new-price").innerText;
            const img = card.querySelector(".product-img img").src;
            const priceNum = parseInt(priceStr.replace(/[^0-9]/g, ""));

            myBag.push({ name: name, priceStr: priceStr, priceNum: priceNum, img: img });
            
            // Next page (card.html) par dikhane ke liye save karein
            localStorage.setItem("kalpnaBag", JSON.stringify(myBag));
            
            if (bagBadge) {
                bagBadge.innerText = myBag.length;
            }

            btn.innerHTML = '<i class="fa-solid fa-check"></i>';
            btn.style.backgroundColor = "#059669";
            setTimeout(function () {
                btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
                btn.style.backgroundColor = "#0B0E26";
            }, 800);
        });
    });
});



// 
document.addEventListener("DOMContentLoaded", function () {
    const megaGrid = document.getElementById("mega-40-grid");
    const megaTabs = document.querySelectorAll(".mega-tab");
    const loadMoreBtn = document.getElementById("mega-load-more-btn");

    if (!megaGrid) return;

    // 40 Products ka Complete Data (Apni ./img/ photos ke naam yahan lagayein)
    const catalog40 = [
        // 1 - 10 (Shuru mein ye 10 show honge)
        { name: "AirStride Running Sneakers", cat: "Shoes", price: 3499, img: "./img/shoes.jpg" },
        { name: "Classic White Court Trainers", cat: "Shoes", price: 4200, img: "./img//shoestwo.jpg" },
        { name: "Premium Winter Trench Coat", cat: "Fashion", price: 5800, img: "./img//jacket boys.jpg" },
        { name: "Wireless Studio ANC Headphones", cat: "Electronics", price: 6500, img: "./img/headphonetwo.jpg" },
        { name: "Smart Fitness Watch Pro", cat: "Electronics", price: 4999, img: "./img//smartwatch.jpg" },
        { name: "Leather Crossbody Handbag", cat: "Fashion", price: 2950, img: "./img/Leather Crossbody Handbag.jpg" },
        { name: "Vitamin C Brightening Glow Serum", cat: "Beauty", price: 1850, img: "./img/beautycram.jpg" },
        { name: "Modern Velvet Accent Lounge Chair", cat: "Home", price: 12500, img: "./img/chairone.jpg" },
        { name: "Suede Chelsea Ankle Boots", cat: "Shoes", price: 5400, img: "./img/girlsshoestwo.jpg" },
        { name: "Portable Bass Bluetooth Speaker", cat: "Electronics", price: 3999, img: "./img/airbirdsthree.jpg" },

        // 11 - 20 (Pehli baar Load More dabane par ye 10 aayenge)
        { name: "Crystal Embellished Block Heels", cat: "Shoes", price: 4800, img: "./img/girlsheelone.jpg" },
        { name: "Oversized Fit Denim Jacket", cat: "Fashion", price: 4500, img: "./img/jackettwo.jpg" },
        { name: "Quilted Chain Shoulder Bag", cat: "Fashion", price: 4100, img: "./img/handbag.jpg" },
        { name: "True Wireless Noise-Free Earbuds", cat: "Electronics", price: 3400, img: "img/airbuds.jpg" },
        { name: "24K Gold Hydrating Face Elixir", cat: "Beauty", price: 2100, img: "./img/facecream.jpg" },
        { name: "Nordic Ceramic Table Lamp", cat: "Home", price: 3400, img: "./img/chairtwo.jpg" },
        { name: "Urban High-Top Street Sneakers", cat: "Shoes", price: 4500, img: "./img/shoesfive.jpg" },
        { name: "Embroidered Velvet Party Clutch", cat: "Fashion", price: 3200, img: "./img/PartyClutch.jpg" },
        { name: "AMOLED Calling Smartwatch Ultra", cat: "Electronics", price: 5900, img: "./img/AMOLED Calling Smartwatch Ultra.jpg" },
        { name: "Matte Velvet Lip Tint Collection", cat: "Beauty", price: 1600, img: "./img/Matte Velvet Lip Tint Collection.jpg" },

       
    ];

    let currentCategory = "all";
    let visibleLimit = 10; // Shuru mein screen par 10 products show honge

    function renderMega40() {
        megaGrid.innerHTML = "";

        const filtered = currentCategory === "all"
            ? catalog40
            : catalog40.filter(item => item.cat === currentCategory);

        const itemsToShow = filtered.slice(0, visibleLimit);

        itemsToShow.forEach(function (item) {
            const priceStr = "Rs. " + item.price.toLocaleString();
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <div class="product-img">
                    <span class="mega-badge">${item.cat}</span>
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="mega-info">
                    <span class="product-cat">${item.cat}</span>
                    <h4>${item.name}</h4>
                    <div class="mega-bottom">
                        <span class="new-price">${priceStr}</span>
                        <button type="button" class="mega-add-btn" title="Add to Bag">
                            <i class="fa-solid fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            `;

            // Direct Shopping Bag (card.html) mein add karne ka logic
            card.querySelector(".mega-add-btn").addEventListener("click", function () {
                let bag = JSON.parse(localStorage.getItem("kalpnaBag")) || [];
                bag.push({ name: item.name, priceStr: priceStr, priceNum: item.price, img: item.img });
                localStorage.setItem("kalpnaBag", JSON.stringify(bag));

                const badge = document.getElementById("bag-badge");
                if (badge) badge.innerText = bag.length;

                this.innerHTML = '<i class="fa-solid fa-check"></i>';
                this.style.backgroundColor = "#059669";
                setTimeout(() => {
                    this.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
                    this.style.backgroundColor = "#0B0E26";
                }, 800);
            });

            megaGrid.appendChild(card);
        });

        // Button update karein
        if (loadMoreBtn) {
            if (visibleLimit >= filtered.length) {
                loadMoreBtn.style.display = "none";
            } else {
                loadMoreBtn.style.display = "inline-flex";
                const remaining = filtered.length - visibleLimit;
                const nextBatch = remaining >= 10 ? 10 : remaining;
                loadMoreBtn.innerHTML = `Load More Products (+${nextBatch}) <i class="fa-solid fa-chevron-down"></i>`;
            }
        }
    }

    // Pehli baar 10 products load karein
    renderMega40();

    // Button click par +10 aur show karein
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener("click", function () {
            visibleLimit += 10;
            renderMega40();
        });
    }

    // Category Tabs click par filter + reset to 10
    megaTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            megaTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentCategory = tab.getAttribute("data-cat");
            visibleLimit = 10;
            renderMega40();
        });
    });
});
