/**
 * TURKPIN ÜRÜN VERİTABANI (products.js)
 * Tüm oyun içi paralar, epinler ve dijital kodların listesi
 */

const products = [
    {
        id: 1,
        name: "League of Legends 400 RP",
        category: "League of Legends",
        price: 120.00,
        image: "assets/img/alt/lol.jpg",
        badge: "Popüler",
        description: "League of Legends hesabınızda kostüm, şampiyon ve diğer içerikleri almak için kullanabileceğiniz Riot Points kodu."
    },
    {
        id: 2,
        name: "Valorant 600 VP",
        category: "Valorant",
        price: 95.00,
        image: "assets/img/alt/valo.jpg",
        badge: "%10 İndirim",
        description: "Valorant mağazasından silah kaplamaları ve ajan kontratları satın almak için kullanılan Valorant Puanı."
    },
    {
        id: 3,
        name: "PUBG Mobile 60 UC",
        category: "PUBG Mobile",
        price: 45.00,
        image: "assets/img/alt/pubg.jpg",
        badge: "Yeni",
        description: "PUBG Mobile Royale Pass veya kasa açmak için kullanılan Unknown Cash dijital kodu."
    },
    {
        id: 4,
        name: "Zula 3.000 Altın",
        category: "Zula",
        price: 25.00,
        image: "assets/img/alt/zula.jpg",
        badge: "En Ucuz",
        description: "Türkiye'nin en popüler FPS oyunu Zula'da ekipmanlarınızı güçlendirmek için Zula Altını."
    },
    {
        id: 5,
        name: "Steam 10 USD Cüzdan Kodu",
        category: "Steam",
        price: 340.00,
        image: "assets/img/alt/rdr.jpg",
        badge: "Dövizli",
        description: "Steam hesabınıza bakiye yükleyerek dilediğiniz oyunu satın almanızı sağlayan dijital hediye kartı."
    },
    {
        id: 6,
        name: "Metin2 100 Ejder Parası",
        category: "Metin2",
        price: 85.00,
        image: "assets/img/alt/metin2.jpg",
        badge: "Klasik",
        description: "Metin2 Nesne Market üzerinden alışveriş yapmanızı sağlayan Ejder Parası (EP) kodu."
    },
    {
        id: 7,
        name: "Point Blank 1.000 TG",
        category: "Point Blank",
        price: 30.00,
        image: "assets/img/alt/pointblack.jpg",
        badge: "Fırsat",
        description: "Point Blank karakterinizi özelleştirmek için ihtiyacınız olan TG kodu."
    },
    {
        id: 8,
        name: "Bigo Live 100 Elmas",
        category: "Sosyal Medya",
        price: 65.00,
        image: "assets/img/alt/bigo.jpg",
        badge: "Hızlı Gönderim",
        description: "Bigo Live platformunda yayıncıları desteklemek için kullanılan elmas yüklemesi."
    }
];

/**
 * Yardımcı Fonksiyon: ID'ye göre ürün getir
 */
function getProductById(id) {
    return products.find(p => p.id === id);
}

/**
 * Yardımcı Fonksiyon: Kategoriye göre filtrele
 */
function getProductsByCategory(category) {
    return products.filter(p => p.category === category);
}