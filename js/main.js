console.log("main.js loaded");

let allProducts = [];

// =======================
// FETCH PRODUCTS
// =======================
fetch("data/products.json")
  .then(response => response.json())
  .then(data => {
    allProducts = data;
    displayProducts(allProducts);
  })
  .catch(error => console.error("Error loading products:", error));

// =======================
// DISPLAY PRODUCTS
// =======================
function displayProducts(products) {
  const productGrid = document.getElementById("productGrid");
  productGrid.innerHTML = "";

  products.forEach(product => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p class="price">₹${product.price}</p>
      <p class="rating">⭐ ${product.rating} (${product.reviews})</p>
      <p class="sizes">Sizes: ${product.sizes.join(", ")}</p>
      <button class="enquire-btn" data-product="${product.title}">
        Enquire Now
      </button>
    `;

    productGrid.appendChild(productCard);
  });
}

// =======================
// CATEGORY FILTER
// =======================
const categoryButtons = document.querySelectorAll(".categories button");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");

    if (category === "all") {
      displayProducts(allProducts);
    } else {
      const filteredProducts = allProducts.filter(
        product => product.category === category
      );
      displayProducts(filteredProducts);
    }
  });
});

// =======================
// FETCH TESTIMONIALS
// =======================
fetch("data/testimonials.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("testimonialContainer");

    data.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("testimonial-card");

      div.innerHTML = `
        <p>"${item.feedback}"</p>
        <h4>${item.name}, ${item.age}</h4>
      `;

      container.appendChild(div);
    });
  })
  .catch(error => console.error("Error loading testimonials:", error));

// =======================
// FETCH ARTICLES
// =======================
fetch("data/articles.json")
  .then(res => res.json())
  .then(data => {
    const blogContainer = document.getElementById("blogContainer");

    data.forEach(article => {
      const div = document.createElement("div");
      div.classList.add("blog-card");

      div.innerHTML = `
        <h3>${article.title}</h3>
        <p>${article.summary}</p>
        <small>${article.readTime} • ${article.date}</small>
      `;

      blogContainer.appendChild(div);
    });
  })
  .catch(error => console.error("Error loading articles:", error));

// =======================
// DISTRIBUTOR FORM SUBMIT
// =======================
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM fully loaded");

  const form = document.getElementById("distributorForm");
  const emailInput = document.getElementById("emailInput");

  if (!form || !emailInput) {
    console.error("Distributor form or email input not found");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value;

    fetch("http://localhost:3000/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        emailInput.value = "";
      })
      .catch(err => {
        console.error("Fetch error:", err);
        alert("Submission failed");
      });
  });
});

// =======================
// ENQUIRY MODAL LOGIC
// =======================
const modal = document.getElementById("enquiryModal");
const enquiryProduct = document.getElementById("enquiryProduct");
const closeBtn = document.querySelector(".close-btn");

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("enquire-btn")) {
    const productName = e.target.getAttribute("data-product");
    enquiryProduct.textContent = `Product: ${productName}`;
    modal.style.display = "block";
  }
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

document.getElementById("sendEnquiryBtn").addEventListener("click", () => {
  const email = document.getElementById("enquiryEmail").value;

  if (!email) {
    alert("Please enter your email");
    return;
  }

  alert("Enquiry sent successfully!");
  modal.style.display = "none";
});
