// Product Data Array
const products = [
    { id: 1, name: "Premium Gang Ped Pack", category: "peds", price: "$25.00", img: "https://via.placeholder.com/300x200" },
    { id: 2, name: "Custom MLO Mansion", category: "maps", price: "$40.00", img: "https://via.placeholder.com/300x200" },
    { id: 3, name: "Drift Handling Script", category: "scripts", price: "$15.00", img: "https://via.placeholder.com/300x200" },
];

// Load Products
function loadProducts(items) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = items.map(pd => `
        <div class="product-card">
            <img src="${pd.img}" class="product-img">
            <div class="product-info">
                <h3>${pd.name}</h3>
                <p class="price">${pd.price}</p>
                <p style="font-size: 0.8rem; color: #888;">Complete purchase via Discord Ticket</p>
                <a href="https://discord.gg/4bvUap8YxH" target="_blank" class="btn-buy">Buy via Discord</a>
            </div>
        </div>
    `).join('');
}

// Filter Logic
function filterProducts() {
    const search = document.getElementById('searchBar').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value;
    
    const filtered = products.filter(p => {
        return (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(search);
    });
    loadProducts(filtered);
}

// Modal Toggle
function toggleModal(id) {
    const m = document.getElementById(id);
    m.style.display = (m.style.display === "block") ? "none" : "block";
}

// SECURITY: Disable DevTools Shortcuts
document.onkeydown = function(e) {
    if(e.keyCode == 123) return false; // F12
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false; // Ctrl+Shift+I
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) return false; // Ctrl+Shift+C
    if(e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false; // Ctrl+Shift+J
    if(e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false; // Ctrl+U
};

// Initial Load
window.onload = () => loadProducts(products);