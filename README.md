# Market Pulse

Profesyonel ekonomi ve döviz piyasası takip platformu. Modern, minimalist tasarım ve güçlü altyapı ile gerçek zamanlı piyasa verilerini takip edin.

## Özellikler

- 🌍 **30+ Global Döviz** - Dünyanın önde gelen para birimlerini anlık takip
- 📊 **Canlı Veriler** - 5 saniyede bir güncellenen gerçek zamanlı kurlar
- 📈 **Detaylı Grafikler** - 7 gün, 1 ay, 3 ay, 6 ay ve 1 yıllık geçmiş veriler
- 🔍 **Gelişmiş Arama** - Kod veya isimle döviz arama
- 📱 **Responsive Tasarım** - Mobil, tablet ve masaüstü uyumlu
- 🎨 **Modern UI/UX** - Profesyonel ve güven verici tasarım

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build
```

## Teknolojiler

- **React 18** - Modern UI kütüphanesi
- **Vite** - Hızlı build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Grafik kütüphanesi
- **Lucide React** - İkon kütüphanesi
- **Frankfurter API** - Döviz kuru verileri (ECB)

## Yapı

```
market-pulse/
├── src/
│   ├── components/     # UI bileşenleri
│   │   ├── CurrencyCard.jsx
│   │   ├── Layout.jsx
│   │   └── StatsCard.jsx
│   ├── pages/          # Sayfa bileşenleri
│   │   ├── Dashboard.jsx
│   │   ├── Markets.jsx
│   │   └── CurrencyDetail.jsx
│   ├── hooks/          # Custom React hooks
│   │   └── useCurrencyData.js
│   ├── services/       # API servisleri
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## API

Uygulama, [Frankfurter API](https://www.frankfurter.app/) kullanmaktadır. Bu API, Avrupa Merkez Bankası (ECB) tarafından yayınlanan döviz kurlarını sağlar.

- Ücretsiz ve açık kaynak
- API key gerektirmez
- 30+ para birimi desteği
- Geçmiş veri erişimi

## Ekran Görüntüleri

### Dashboard
- Anlık döviz kurları grid görünümü
- Piyasa istatistikleri (yükselen/düşen sayısı, ortalama değişim)
- Canlı ticker bar

### Kur Detay
- İnteraktif fiyat grafiği
- Periyot seçimi (7G, 1A, 3A, 6A, 1Y)
- İstatistikler (yüksek, düşük, ortalama, volatilite)
- Geçmiş veri tablosu

### Piyasalar
- Tam liste görünümü
- Sıralama (kod, isim, kur, değişim)
- Filtreleme (yükselenler, düşenler)

## Lisans

MIT
