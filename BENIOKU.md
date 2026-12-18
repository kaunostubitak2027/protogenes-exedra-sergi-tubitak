# Kaunos Protogenes Exedrası – sanal sergi sitesi

## Klasörler

| Klasör | İçinde ne var | Ne zaman değişecek |
|---|---|---|
| `gorseller/` | Giriş arka planı, heykel kartları, karşılaştırma görselleri | Giriş arka planı Kaunos'ta çekilen fotoğrafla değişecek |
| `video/` | `agora.mp4` (48,9 saniyelik 2D animasyon, senin sesinle), `altyazi_tr.vtt` (altyazı) ve `betimleme_tr.vtt` (sesli betimleme) | Anlatım metni kesinleşince |
| `ses/` | Boş. Diğer bölümlerin seslendirmeleri buraya gelecek | Kayıtlar hazır olunca |
| `panorama/` | `bugun/` ve `gecmis/` klasörleri, her biri altı yüzlü yüksek çözünürlüklü 360° görüntü (şimdilik 3D taramadan) | Orijinal yerin 360° çekiminden sonra |
| `icerik.js` | Sitedeki bütün yazılar | Metinler değiştikçe |
| `index.html` | Sitenin kodu | Dokunmana gerek yok |

## Dosya adları

Yeni dosya yüklerken adı **aynen** eskisiyle aynı olsun (ör. `agora.mp4`). Böylece kodu değiştirmeden site yeni dosyayı kullanır.

## GitHub'a yükleme

1. github.com'da hesap aç, sağ üstteki **+** → **New repository**. Ad: örneğin `kaunos-exedra`. **Public** seç → **Create repository**.
2. **uploading an existing file** bağlantısına tıkla. Bu klasördeki her şeyi (klasörlerle birlikte) sürükleyip bırak → **Commit changes**.
3. **Settings → Pages** → Branch: **main**, klasör **/(root)** → **Save**.
4. 1–2 dakika sonra site şu adreste açılır: `https://KULLANICIADIN.github.io/kaunos-exedra/`

Not: Tarayıcıdan yüklenen her dosya 25 MB'tan küçük olmalı.
