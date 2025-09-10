// Sample Product Data
const products = [
    { name: "T-Shirt", category: "Clothing" },
    { name: "Jeans", category: "Clothing" },
    { name: "Headphones", category: "Electronics" },
    { name: "Smartphone", category: "Electronics" },
    { name: "Novel", category: "Books" },
    { name: "Cookbook", category: "Books" }
  ];
  
  const productList = document.getElementById("productList");
  const categorySelect = document.getElementById("category");
  
  // Function to Display Products
  function displayProducts(filter) {
    productList.innerHTML = ""; // Clear list first
  
    const filteredProducts = products.filter(product =>
      filter === "All" || product.category === filter
    );
  
    if (filteredProducts.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No products available.";
      productList.appendChild(li);
    } else {
      filteredProducts.forEach(product => {
        const li = document.createElement("li");
        li.textContent = product.name;
        productList.appendChild(li);
      });
    }
  }
  
  // Event Listener for Dropdown
  categorySelect.addEventListener("change", () => {
    displayProducts(categorySelect.value);
  });
  
  // Initial Display
  displayProducts("All");
  