/**
 * TURKPIN SEPET SİSTEMİ
 * Ürün yönetimi, miktar güncellemeleri ve LocalStorage entegrasyonu
 */

const Cart = {
    // Sepeti LocalStorage'dan getir
    get: function() {
        return JSON.parse(localStorage.getItem('turkpin_cart')) || [];
    },

    // Sepeti LocalStorage'a kaydet
    save: function(cart) {
        localStorage.setItem('turkpin_cart', JSON.stringify(cart));
        // main.js içindeki sayaçları güncellemek için event tetikle
        window.dispatchEvent(new Event('cartUpdated'));
    },

    // Sepete Ürün Ekle
    add: function(productId, productName, productPrice, productImage, quantity = 1) {
        let cart = this.get();
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += Number(quantity);
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: parseFloat(productPrice),
                image: productImage,
                quantity: Number(quantity)
            });
        }

        this.save(cart);
        this.showToast(`${productName} sepete eklendi!`);
    },

    // Ürün Miktarını Güncelle
    updateQuantity: function(productId, newQty) {
        let cart = this.get();
        const item = cart.find(item => item.id === productId);

        if (item) {
            item.quantity = Number(newQty);
            if (item.quantity <= 0) {
                this.remove(productId);
            } else {
                this.save(cart);
            }
        }
    },

    // Ürünü Sepetten Kaldır
    remove: function(productId) {
        let cart = this.get();
        cart = cart.filter(item => item.id !== productId);
        this.save(cart);
        // Eğer cart.html sayfasındaysak listeyi tekrar render et
        if (typeof renderCartPage === 'function') renderCartPage();
    },

    // Sepeti Tamamen Boşalt
    clear: function() {
        localStorage.removeItem('turkpin_cart');
        window.dispatchEvent(new Event('cartUpdated'));
    },

    // Toplam Tutarı Hesapla
    getTotal: function() {
        const cart = this.get();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // Bildirim Mesajı (Toast)
    showToast: function(message) {
        // Eğer sayfada toast alanı yoksa oluştur
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
};

// Sayfa Yüklendiğinde Cart Sayfası Fonksiyonları
document.addEventListener('DOMContentLoaded', () => {
    // Eğer cart.html sayfasındaysak listeyi bas
    const cartTable = document.querySelector('#cartItems');
    if (cartTable) {
        renderCartPage();
    }
});

// Sepet Sayfasını Render Etme Fonksiyonu
function renderCartPage() {
    const container = document.querySelector('#cartItems');
    const totalEl = document.querySelector('#cartTotal');
    if (!container) return;

    const cart = Cart.get();
    
    if (cart.length === 0) {
        container.innerHTML = '<tr><td colspan="5" style="padding:50px; text-align:center;">Sepetiniz şu an boş.</td></tr>';
        if(totalEl) totalEl.textContent = '0.00 TL';
        return;
    }

    container.innerHTML = cart.map(item => `
        <tr class="cart-row">
            <td><img src="${item.image}" width="60" style="border-radius:8px;"></td>
            <td><strong>${item.name}</strong></td>
            <td>${item.price.toFixed(2)} TL</td>
            <td>
                <div class="qty-control">
                    <button onclick="Cart.updateQuantity(${item.id}, ${item.quantity - 1}); renderCartPage();">-</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="Cart.updateQuantity(${item.id}, ${item.quantity + 1}); renderCartPage();">+</button>
                </div>
            </td>
            <td><strong>${(item.price * item.quantity).toFixed(2)} TL</strong></td>
            <td><button class="remove-btn" onclick="Cart.remove(${item.id})">❌</button></td>
        </tr>
    `).join('');

    if(totalEl) totalEl.textContent = Cart.getTotal().toFixed(2) + ' TL';
}
/**
 * TURKPIN SEPET SİSTEMİ
 */

const cart = {
    // Sepetteki ürünleri al
    get: () => {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },

    // Ürün Ekle
    add: (id, name, price, image, qty = 1) => {
        let cart = Cart.get();
        
        // Ürün zaten var mı kontrol et
        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.qty += qty;
        } else {
            cart.push({ id, name, price, image, qty });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Bildirim Göster (Auth.js'deki toast sistemini kullanıyoruz)
        if (typeof Auth !== 'undefined' && Auth.showToast) {
            Auth.showToast(`${name} sepete eklendi! 🛒`, 'success');
        } else {
            alert(`${name} sepete eklendi!`);
        }

        // Header'daki sepet sayısını güncelle
        Cart.updateBadge();
    },

    // Sepet Sayısını Güncelle (Sağ üstteki 0 yazan yer)
    updateBadge: () => {
        const badge = document.querySelector('.cart-count');
        if (badge) {
            const cart = Cart.get();
            const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
            badge.innerText = totalItems;
        }
    },

    // Sepetten Sil
    remove: (id) => {
        let cart = Cart.get();
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('cart', JSON.stringify(cart));
        Cart.updateBadge();
        // Eğer sepet sayfasındaysak sayfayı yenile
        if(window.location.pathname.includes('cart.html')) location.reload();
    }
};

// Sayfa yüklendiğinde sepet sayısını göster
document.addEventListener('DOMContentLoaded', () => {
    Cart.updateBadge();
});