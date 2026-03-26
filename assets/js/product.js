/**
 * TURKPIN ÜRÜN DETAY MOTORU (product.js)
 * URL'den ID okuma, ürün bilgilerini basma ve sepete ekleme
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. URL'DEN ÜRÜN ID'SİNİ AL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    // 2. ÜRÜNÜ VERİTABANINDAN (products.js içindeki products array'i) BUL
    // Not: Bu dosyanın çalışması için html'de products.js'in daha üstte çağrılması gerekir.
    if (typeof products === 'undefined') {
        console.error("Hata: Ürün veritabanı (products.js) yüklenemedi!");
        return;
    }

    const product = products.find(p => p.id === productId);

    // Eğer ürün bulunamazsa 404 sayfasına veya ana sayfaya yönlendir
    if (!product) {
        document.body.innerHTML = `<div style="text-align:center; padding:100px;">
            <h1>Ürün Bulunamadı</h1>
            <p>Aradığınız ürün yayından kaldırılmış olabilir.</p>
            <a href="index.html">Ana Sayfaya Dön</a>
        </div>`;
        return;
    }

    // 3. SAYFA İÇERİĞİNİ DOLDUR
    renderProductDetails(product);

    // 4. ADET (QUANTITY) KONTROLLERİ
    initQuantityControls();

    // 5. SEPETE EKLE BUTONU
    const addBtn = document.querySelector('#addToCartBtn');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            const qtyInput = document.querySelector('#productQty');
            const quantity = parseInt(qtyInput.value) || 1;
            
            // Cart.js (modülümüz) içindeki add fonksiyonunu çağırıyoruz
            Cart.add(
                product.id, 
                product.name, 
                product.price, 
                product.image, 
                quantity
            );
        });
    }
});

/**
 * Ürün bilgilerini HTML elementlerine yerleştirir
 */
function renderProductDetails(product) {
    // Sayfa başlığını güncelle (SEO)
    document.title = `${product.name} Satın Al | Turkpin`;

    // Resim
    const imgEl = document.querySelector('#mainProductImg');
    if (imgEl) imgEl.src = product.image;

    // İsim ve Kategori
    const nameEl = document.querySelector('#productTitle');
    const catEl = document.querySelector('#productCat');
    if (nameEl) nameEl.textContent = product.name;
    if (catEl) catEl.textContent = product.category;

    // Fiyat
    const priceEl = document.querySelector('#productPrice');
    if (priceEl) priceEl.textContent = `${product.price.toFixed(2)} TL`;

    // Açıklama (Eğer products.js içinde description varsa)
    const descEl = document.querySelector('#productDesc');
    if (descEl) descEl.textContent = product.description || "Bu ürün için detaylı açıklama bulunmamaktadır.";
}

/**
 * Ürün adet artırma/azaltma butonlarını yönetir
 */
function initQuantityControls() {
    const qtyInput = document.querySelector('#productQty');
    const plusBtn = document.querySelector('#qtyPlus');
    const minusBtn = document.querySelector('#qtyMinus');

    if (!qtyInput || !plusBtn || !minusBtn) return;

    plusBtn.onclick = () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
    };

    minusBtn.onclick = () => {
        const current = parseInt(qtyInput.value);
        if (current > 1) {
            qtyInput.value = current - 1;
        }
    };
}