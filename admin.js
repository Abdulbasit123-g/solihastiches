// Admin Panel JavaScript
const API_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:')
    ? 'http://localhost:3000/api'
    : '/api';

// Auth Check
const token = localStorage.getItem('adminToken');
if (!token) window.location.href = 'admin-login.html';

document.getElementById('admin-user').innerText = localStorage.getItem('adminUser') || 'Admin';

// Global Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        window.location.href = 'admin-login.html';
    }
}

// Navigation Logic
function loadSection(section) {
    // Update active nav
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const navItems = document.querySelectorAll('.nav-item');

    // Correct Index Mapping based on admin.html sidebar
    // [0]=Dashboard, [1]=Orders, [2]=Products, [3]=Journal
    if (section === 'dashboard') navItems[0].classList.add('active');
    if (section === 'orders') navItems[1].classList.add('active');
    if (section === 'products') navItems[2].classList.add('active');
    if (section === 'blog') navItems[3].classList.add('active');

    // Hide all views
    document.querySelectorAll('.admin-view').forEach(el => el.style.display = 'none');

    document.getElementById('page-title').innerText =
        section === 'blog' ? 'Modesty Journal Manager' :
            section === 'products' ? 'Product Inventory' :
                section === 'orders' ? 'Order Management' : 'Dashboard Overview';

    if (section === 'blog') {
        document.getElementById('view-blog').style.display = 'block';
        loadBlog();
    } else if (section === 'products') {
        document.getElementById('view-products').style.display = 'block';
        loadProducts();
    } else if (section === 'orders') {
        // Reuse dashboard view for orders table for now, or create a specific one if needed.
        // But to keep it simple as per previous structure:
        document.getElementById('view-dashboard').style.display = 'block';
        loadDashboard();
    } else {
        document.getElementById('view-dashboard').style.display = 'block';
        loadDashboard();
    }
}

/* ================= DASHBOARD & ORDERS ================= */
async function loadDashboard() {
    try {
        const res = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();

        if (data.success) {
            const orders = data.data;
            updateStats(orders);
            renderOrdersTable(orders);
        } else {
            console.error('Failed to load data: ' + data.message);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function updateStats(orders) {
    const total = orders.reduce((sum, o) => o.status !== 'cancelled' ? sum + o.totalAmount : sum, 0);
    const pending = orders.filter(o => o.status === 'pending').length;
    const completed = orders.filter(o => o.status === 'delivered').length;

    const revEl = document.getElementById('stat-revenue');
    if (revEl) revEl.innerText = '₦' + total.toLocaleString();

    const ordersEl = document.getElementById('stat-orders');
    if (ordersEl) ordersEl.innerText = orders.length;

    const pendEl = document.getElementById('stat-pending');
    if (pendEl) pendEl.innerText = pending;

    const compEl = document.getElementById('stat-completed');
    if (compEl) compEl.innerText = completed;
}

function renderOrdersTable(orders) {
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center">No orders found</td></tr>';
        return;
    }

    tbody.innerHTML = orders.map(order => `
        <tr>
            <td>#${order.orderNumber}</td>
            <td>
                <div>${order.customer.name}</div>
                <div style="font-size:0.8rem; color:#94a3b8;">${order.customer.email}</div>
            </td>
            <td>₦${order.totalAmount.toLocaleString()}</td>
            <td>
                <span class="status-badge ${order.paymentStatus === 'paid' ? 'status-paid' : 'status-pending'}">
                    ${order.paymentStatus ? order.paymentStatus.toUpperCase() : 'PENDING'}
                </span>
            </td>
            <td>
                <span class="status-badge status-${order.status}">
                    ${order.status.toUpperCase()}
                </span>
            </td>
            <td>
                ${order.paymentStatus !== 'paid' ?
            `<button onclick="confirmPayment('${order._id}')" class="action-btn btn-confirm">Mark Paid</button>` : ''}
                ${order.status === 'pending' || order.paymentStatus === 'paid' ?
            `<button onclick="updateOrderStatus('${order._id}', 'processing')" class="action-btn">Process</button>` : ''}
                ${order.status === 'processing' ?
            `<button onclick="updateOrderStatus('${order._id}', 'shipped')" class="action-btn">Ship</button>` : ''}
            </td>
        </tr>
    `).join('');
}

async function confirmPayment(id) {
    if (!confirm('Confirm payment received for this order?')) return;
    try {
        const res = await fetch(`${API_URL}/orders/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ paymentStatus: 'paid' })
        });
        const data = await res.json();
        if (data.success) loadDashboard();
        else alert('Update failed: ' + data.message);
    } catch (e) { console.error(e); alert('Connection error'); }
}

async function updateOrderStatus(id, status) {
    try {
        const res = await fetch(`${API_URL}/orders/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ status })
        });
        if (res.ok) loadDashboard();
    } catch (e) { console.error(e); }
}

/* ================= PRODUCTS LOGIC ================= */
async function loadProducts() {
    try {
        const res = await fetch(`${API_URL}/products?limit=100`); // Fetch 100 for admin
        const data = await res.json();

        const container = document.getElementById('products-list');
        if (!data.success || !data.data.length) {
            container.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No products found.</p>';
            return;
        }

        container.innerHTML = data.data.map(p => `
            <div style="background:white; border-radius:12px; padding:1rem; box-shadow:0 2px 5px rgba(0,0,0,0.05);">
                <img src="${p.images[0] || 'assets/placeholder.jpg'}" style="width:100%; height:200px; object-fit:cover; border-radius:8px; margin-bottom:1rem;">
                <h4 style="margin-bottom:0.5rem;">${p.name}</h4>
                <p style="color:var(--accent-gold); font-weight:600; margin-bottom:0.5rem;">₦${p.price.toLocaleString()}</p>
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap: wrap; gap: 0.5rem;">
                    <span class="status-badge ${p.inStock ? 'status-paid' : 'status-pending'}">${p.inStock ? 'In Stock' : 'Out of Stock'}</span>
                    <div style="display:flex; gap: 0.5rem;">
                         <button onclick="shareOnWhatsApp('${p._id}', '${p.name.replace(/'/g, "\\'")}', ${p.price})" style="background:#25D366; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size: 0.8rem;">Share</button>
                        <button onclick="deleteProduct('${p._id}')" style="color:red; background:none; border:none; cursor:pointer;">Delete</button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) { console.error(e); }
}

function shareOnWhatsApp(id, name, price) {
    // Generate Public Link
    // Assuming the site is hosted at root or similar. If local, this link won't work for others, 
    // but the user can use it to post.
    const siteUrl = 'https://solihastiches.vercel.app'; // Replace with actual live URL if known, or use window.origin for now but that breaks if local.
    // Ideally user provides live URL. For now let's assume they want the link to work.
    // If they are local, they can only test. 

    const productLink = `${siteUrl}/product.html?id=${id}`;
    const text = `Assalamu Alaikum! Check out our new ${name} for ₦${price.toLocaleString()}! ✨ \n\nOrder here: ${productLink}`;

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
}

// Modal Functions
function showAddProductModal() { document.getElementById('product-modal').style.display = 'block'; }
function closeProductModal() { document.getElementById('product-modal').style.display = 'none'; }

// Image Preview
function previewImages(event) {
    const container = document.getElementById('image-preview-container');
    container.innerHTML = '';
    const files = event.target.files;

    for (const file of files) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.style.width = '80px';
            img.style.height = '80px';
            img.style.objectFit = 'cover';
            img.style.borderRadius = '4px';
            container.appendChild(img);
        };
        reader.readAsDataURL(file);
    }
}

// Save Product
async function saveProduct(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = 'Saving...';
    btn.disabled = true;

    try {
        const formData = new FormData();
        formData.append('name', document.getElementById('product-name').value);
        formData.append('price', document.getElementById('product-price').value);
        formData.append('category', document.getElementById('product-category').value);
        formData.append('description', document.getElementById('product-description').value);
        formData.append('stockQuantity', document.getElementById('product-stock').value);
        formData.append('sizes', document.getElementById('product-sizes').value.split(',').map(s => s.trim()));
        formData.append('colors', document.getElementById('product-colors').value.split(',').map(s => s.trim()));
        formData.append('tags', document.getElementById('product-tags').value.split(',').map(s => s.trim()));
        formData.append('featured', document.getElementById('product-featured').checked);
        formData.append('inStock', document.getElementById('product-instock').checked);

        const files = document.getElementById('product-images').files;
        for (let i = 0; i < files.length; i++) {
            formData.append('images', files[i]);
        }

        const res = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
        });

        const data = await res.json();

        if (data.success) {
            closeProductModal();
            e.target.reset();
            document.getElementById('image-preview-container').innerHTML = '';
            loadProducts();

            if (confirm('Product Saved! Do you want to share this to WhatsApp now?')) {
                // We need the ID of the new product. 
                // The API needs to return the new product, let's hope it does in data.data or similar.
                // Checking controller... createProduct returns { success: true, data: product }
                if (data.data && data.data._id) {
                    shareOnWhatsApp(data.data._id, data.data.name, data.data.price);
                } else {
                    alert('Saved, but could not retrieve ID for sharing. Please share from the list.');
                }
            }
        } else {
            alert('Error: ' + (Array.isArray(data.error) ? data.error.join(', ') : data.error));
        }
    } catch (err) {
        console.error(err);
        alert('Failed to save product. Server error.');
    } finally {
        btn.innerText = originalText;
        btn.disabled = false;
    }
}

async function deleteProduct(id) {
    if (!confirm('Delete this product?')) return;
    try {
        const res = await fetch(`${API_URL}/products/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success) loadProducts();
        else alert(data.error);
    } catch (e) { alert('Error deleting'); }
}

/* ================= BLOG LOGIC ================= */
async function loadBlog() {
    try {
        const res = await fetch(`${API_URL}/blog/admin/all`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success) renderBlogTable(data.data);
    } catch (e) { console.error(e); }
}

function renderBlogTable(posts) {
    const tbody = document.getElementById('blog-table-body');
    if (!tbody) return;

    if (posts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center">No posts found</td></tr>';
        return;
    }

    tbody.innerHTML = posts.map(post => `
        <tr>
            <td style="font-weight: 500;">${post.title}</td>
            <td>${post.isPublished ?
            '<span class="status-badge status-paid">Published</span>' :
            '<span class="status-badge status-pending">Draft</span>'}</td>
            <td>${post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '-'}</td>
            <td>
                <div style="display:flex; gap: 0.5rem;">
                    ${post.isPublished ? `<button onclick="sharePostOnWhatsApp('${post.slug}', '${post.title.replace(/'/g, "\\'")}')" style="background:#25D366; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size: 0.8rem;">Share</button>` : ''}
                    <button onclick="deletePost('${post._id}')" class="action-btn" style="color: red; border-color: red;">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function sharePostOnWhatsApp(slug, title) {
    const siteUrl = 'https://solihastiches.vercel.app'; // Adjust to real URL
    const postLink = `${siteUrl}/post.html?slug=${slug}`;
    const text = `Assalamu Alaikum! Read our latest story on the Modesty Journal: "${title}" ✨ \n\nRead here: ${postLink}`;

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
}

function showCreatePost() { document.getElementById('create-post-form').style.display = 'block'; }
function hideCreatePost() { document.getElementById('create-post-form').style.display = 'none'; }

async function submitPost(e) {
    e.preventDefault();
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const excerpt = document.getElementById('post-excerpt').value;
    const isPublished = document.getElementById('post-publish').checked;

    try {
        const res = await fetch(`${API_URL}/blog`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
            body: JSON.stringify({ title, content, excerpt, isPublished })
        });
        const data = await res.json();
        if (data.success) {
            hideCreatePost();
            e.target.reset();
            loadBlog();

            if (data.data && data.data.isPublished && confirm('Post published! Do you want to share it to WhatsApp now?')) {
                sharePostOnWhatsApp(data.data.slug, data.data.title);
            } else if (data.success) {
                alert('Post saved successfully!');
            }
        } else {
            alert('Error: ' + data.error);
        }
    } catch (err) { console.error(err); }
}

async function deletePost(id) {
    if (!confirm('Are you sure you want to delete this post?')) return;
    try {
        await fetch(`${API_URL}/blog/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        loadBlog();
    } catch (e) { alert('Error deleting'); }
}

// Logout function
function logout() {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = 'admin-login.html';
}

// Initial session check
if (!token) {
    window.location.href = 'admin-login.html';
}

// Initialize
loadDashboard();

