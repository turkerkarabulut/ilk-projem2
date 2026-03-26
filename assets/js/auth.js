/**
 * TURKPIN AUTH ENGINE - ULTIMATE FIX
 */

const Auth = {
    // EKRANIN ORTASINDAKİ MODAL (Pop-up)
    showModal: (mesaj, tip) => {
        const oldModal = document.getElementById('authModal');
        if (oldModal) oldModal.remove();

        const modalOverlay = document.createElement('div');
        modalOverlay.id = 'authModal';
        modalOverlay.className = 'auth-modal-overlay';

        const icon = tip === 'success' ? '✅' : '❌';
        
        modalOverlay.innerHTML = `
            <div class="auth-modal-card ${tip}">
                <div class="modal-icon">${icon}</div>
                <h2>${tip === 'success' ? 'Başarılı!' : 'Hata!'}</h2>
                <p>${mesaj}</p>
                <button onclick="document.getElementById('authModal').remove()" class="modal-btn">Tamam</button>
            </div>
        `;
        document.body.appendChild(modalOverlay);
    },

    // GİRİŞ YAPMA
    login: (email, password) => {
        // Hafızadaki kullanıcıları al
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Boşlukları temizle
        const cleanEmail = email.trim().toLowerCase();
        const cleanPass = password.trim();

        // Kullanıcıyı ara
        const user = users.find(u => u.email.toLowerCase() === cleanEmail && u.password === cleanPass);

        if (user) {
            localStorage.setItem('userSession', JSON.stringify(user));
            Auth.showModal("Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz.", "success");
            setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        } else {
            // Hata durumunda kayıtlı kullanıcı var mı kontrol et (Debug için)
            if(users.length === 0) {
                Auth.showModal("Sistemde hiç kayıtlı kullanıcı yok! Lütfen önce Üye Ol sayfasından kayıt olun.", "error");
            } else {
                Auth.showModal("E-posta veya şifre hatalı! Lütfen bilgilerinizi kontrol edin.", "error");
            }
        }
    },

    // KAYIT OLMA
    register: (userData) => {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        
        // E-posta kontrolü
        if (users.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            Auth.showModal("Bu e-posta adresi zaten kullanımda!", "error");
            return;
        }

        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        Auth.showModal("Üyeliğiniz başarıyla oluşturuldu! Şimdi giriş yapabilirsiniz.", "success");
        
        setTimeout(() => { window.location.href = 'login.html'; }, 2000);
    }
};

// --- FORMLARI BAĞLA ---
document.addEventListener('DOMContentLoaded', () => {
    // Giriş Formu
    const lForm = document.getElementById('loginForm');
    if (lForm) {
        lForm.onsubmit = (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPass').value;
            Auth.login(email, pass);
        };
    }

    // Kayıt Formu
    const rForm = document.getElementById('registerForm');
    if (rForm) {
        rForm.onsubmit = (e) => {
            e.preventDefault();
            const userData = {
                name: document.getElementById('regName').value,
                email: document.getElementById('regEmail').value,
                password: document.getElementById('regPass').value,
                balance: 250.00, // Denemen için 250 TL bakiye tanımladım
                orders: []
            };
            Auth.register(userData);
        };
    }
});