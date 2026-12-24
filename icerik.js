/*
  SİTENİN BÜTÜN YAZILARI BURADA.
  Bir yazıyı değiştirmek için sadece tırnak işaretleri ' ' arasındaki metni değiştir.
  Tırnakları, virgülleri ve süslü parantezleri silme.
*/
window.ICERIK = {

  // Geçici görüntüler kullanıldığı sürece true kalsın. Pazar günkü fotoğraflar yüklenince false yap.
  gecici: false,

  // Video kendi içinde seslendirmeyi taşıyor (sesli betimleme altyazıları ayrıca okumaz)
  videoSesli: true,

  baslik: "Agora'yı keşfetmeye hazır mısın?",
  altBaslik: 'Kaunos · Protogenes Exedrası',
  evetButonu: 'Evet',

  // Sitenin en altında görünür. Boş bırakılırsa o satır gizlenir.
  hazirlayan: 'Deniz Özsoy, Defne Güven, Ezgi Çalış',
  danisman: 'Fatma Köklü',

  // 360° görüntüler (panorama klasörüne konur)
  panorama: {
    // Tek bir 360° fotoğraf için: 'panorama/foto.jpg'
    // Altı yüzlü yüksek çözünürlük için: [ön, sağ, arka, sol, üst, alt] sırasıyla altı dosya
    bugun: ['panorama/bugun/on.jpg','panorama/bugun/sag.jpg','panorama/bugun/arka.jpg','panorama/bugun/sol.jpg','panorama/bugun/ust.jpg','panorama/bugun/alt.jpg'],
    gecmis: ['on.jpg','sag.jpg','arka.jpg','sol.jpg','ust.jpg','alt.jpg'],   // heykelli hâli; yoksa '' yaz, "Geçmiş" düğmesi gizlenir
    // Görme engelli ziyaretçiler için ekran okuyucunun okuyacağı betimlemeler
    bugunBetimleme: "Exedranın bugünkü hâli. Yarım daire biçiminde, gri ve beyaz kireçtaşı bloklardan bir oturma bankı var. Bankın arkasındaki kaideler yer yer kırık ve üzerlerinde heykel yok. Arkada büyük kesme taşlarla ve küçük taş dolgularla örülmüş yüksek, yıkık duvarlar yükseliyor. Bankın önündeki zemin yosunlu ve otlu.",
    gecmisBetimleme: "Geçmiş görünümü: exedra, Kaunos'taki asıl yerinde, beş bronz heykeliyle canlandırıldı. Çimenlik bir alanda duruyor; çevrede çıplak ağaçlar, solda taş duvarlı bir su havuzu, ileride kayalık bir tepe var. Heykeller soldan sağa Kydias, Lysias, Protogenes, Euanthis ve Oulias. Etrafına bakmak için görüntüyü sürükleyebilir ya da heykel düğmelerini kullanabilirsin.",
    bugunFoto: 'gorseller/bugun.jpg',   // "Bugün" düğmesinde 360° yerine bu fotoğraf görünür; '' yazılırsa yine 360° olur
    baslangicYon: 105,                 // ilk açılışta bakılan yön (derece)
    baslangicEgim: 4
  },

  exedra: {
    metin: [
      "Exedra, yarım daire biçiminde, oturma bankı olan açık bir yapıdır. Kaunos agorasındaki bu exedrayı Protogenes yaptırdı ve banka bitişik beş kaidenin üzerine bronz heykeller dikti.",
      "Heykellerin hiçbiri günümüze ulaşmadı. Kaidelerdeki kurşun döküm yatakları ve ayak izleri, heykellerin yaklaşık gerçek boyutta olduğunu ve nasıl durduklarını gösteriyor. Bu sitedeki heykeller, bu izlere ve kaidelerdeki yazıtlara dayanan bir canlandırmadır."
    ],
    rakamlar: [
      { deger: '5', aciklama: 'bronz heykel kaidesi' },
      { deger: 'MÖ 4.–3. yy', aciklama: 'yazıtların harf biçimlerine göre tarih' },
      { deger: '32 cm', aciklama: 'yapının planında kullanılan ayak ölçüsü' }
    ]
  },

  // Heykeller: yaw ve pitch, 360° görüntüde noktanın yeri (Pazar'dan sonra güncellenecek)
  heykeller: [
    {
      no: 'P1', ad: '[Ky]dias', kim: "Lysias'ın oğlu",
      gorsel: 'gorseller/heykel_P1.jpg', ses: 'p1.mp3',
      agizSes: 'p1_agiz.mp3',
      yaw: 74.3, pitch: 10.3, yuzYaw: 74.8, yuzPitch: 17.8,
      gorunus: "Genç bir erkek. Uzun bir himationa sarınmış, kumaş sol omzundan dolanıp aşağı iniyor. Gövdesi izleyiciye doğru yarı dönük, ağırlığı sol ayağında, sağ ayağı geride.",
      agzindan: "Ben Lysias'ın oğluyum. Adımın ilk harfleri taşta silindi; bilginler bana Kydias diyor. Bak, bedenim sana dönük. Sol ayağımın üstünde duruyorum, sağ ayağım geride, yalnızca parmaklarım yere değiyor. Sanki yürümeye hazırım. Yazıtım, bu ünlü heykelin adımı yıpranmaz taşta koruduğunu söyler. Bronzum kayboldu ama ayak izlerim hâlâ burada.",
      metin: "Adının baş harfleri kayıp; yayın en uygun okuma olarak Kydias adını önerir. Ayak izleri kaidenin eksenine göre 45° döner: heykel izleyiciye doğru dönüktür. Sol ayağı üzerinde durur, sağ ayağı geride ve yalnızca parmak kökleriyle yere basar.",
      yazit: "Lysias'ın oğlu [...]dias'ın bu ünlü heykeli, adını yıpranmaz taşta korur."
    },
    {
      no: 'P2', ad: 'Lysias', kim: "Artemes'in oğlu",
      gorsel: 'gorseller/heykel_P2.jpg', ses: 'p2.mp3',
      agizSes: 'p2_agiz.mp3',
      yaw: 90.3, pitch: 7.7, yuzYaw: 90.0, yuzPitch: 13.9,
      gorunus: "Saçında sarmaşık yapraklarından bir çelenk olan bir erkek. Himationu bedenini sarıyor, kollarından biri kumaşı göğsünün önünde tutuyor. İki ayağıyla yere sağlam basıyor.",
      agzindan: "Ben Artemes'in oğlu Lysias'ım. Yanımda duran oğlum. Bir zamanlar sarı buklelerimin üstüne taze sarmaşıktan bir çelenk koydum. Halkım beni kentin prytanisi olarak övdü ve heykelimi koroların efendisi Dionysos'a adadı. İki ayağımla sağlam basıyorum, sağ bacağım biraz geride. Protogenes beni dostu olarak bu banka aldı.",
      metin: "Yazıt onu saçlarına sarmaşık çelengi takmış biri olarak anar; halk onu kentin prytanisi olarak övmüş ve heykelini koroların efendisine (Dionysos) adamıştır. İki ayağı birbirine yakın, sağlam basar; sağ bacağı hafifçe geridedir. Delphi'deki Agias heykeline benzer bir duruş düşünülür.",
      yazit: "Olgun yapraklardan topladığın sarmaşığı sarı buklelerinin üstüne koydun, Artemes oğlu Lysias."
    },
    {
      no: 'P3', ad: 'Protogenes', kim: 'Anıtı yaptıran',
      gorsel: 'gorseller/heykel_P3.jpg', ses: 'p3.mp3',
      agizSes: 'p3_agiz.mp3',
      yaw: 106.1, pitch: 7.4, yuzYaw: 105.6, yuzPitch: 13.3,
      gorunus: "Kısa saçlı, sakalsız bir erkek. Exedranın tam ortasında, girişe doğru bakıyor. Himationuna sarınmış, dik ve sakin duruyor.",
      agzindan: "Ben Protogenes'im, bu exedrayı ben yaptırdım. Bankın tam ortasında, girişin karşısında duruyorum. Ayaklarım yere sağlam basıyor. Bu anıtları annemin, babamın, kendimin ve sevgili dostlarımın hatırasına bütün tanrılara adadım. Belki beni Rodos'taki resimlerimden tanıyorsun; bilginler öyle düşünüyor. Otur bankıma, biraz dinlen.",
      metin: "Heykeli bankın tam ekseninde, girişin karşısında durur. Sol ayağı ön kenarla aynı hizada, sağ ayak ucu hafifçe dışa dönüktür; sağlam bir duruş. Yayının yazarları onu, Rodos'ta çalışan ünlü Kaunoslu ressam Protogenes ile özdeşleştirmeyi önerir.",
      yazit: "Protogenes bu anıtları anne babasının, kendisinin ve sevgili arkadaşlarının hatırasına bütün tanrılara adadı."
    },
    {
      no: 'P4', ad: 'Euanthis', kim: "Protogenes'in annesi, Melanthos'un kızı",
      gorsel: 'gorseller/heykel_P4.jpg', ses: 'p4.mp3',
      yaw: 122.5, pitch: 8.9, yuzYaw: 122.7, yuzPitch: 15.2,
      gorunus: "Başı ve omuzları bir örtüyle örtülü bir kadın. Kucağında kundaklı bebeğini tutup emziriyor. Giysisi uzun ve bol kıvrımlı, ayakta duruyor.",
      agizSes: 'p4_agiz.mp3',
      agzindan: "Ben Melanthos'un kızı, Protogenes'in annesi Euanthis'im. Oğlum beni onurlandırmak için bu heykeli dikti. Kucağımda çocuğumu emziriyorum. Büyük bronz heykellerde böyle bir anne pek görülmez. Yazıtım sana seslenir: Ey kadın, bu heykeli görünce sen de çocuğunu dizlerine al. Kaidemdeki üç oyuk, öbürlerinden farklı durduğumu anlatır.",
      metin: "Yazıt, çocuğunu dizine alıp emziren bir anneyi anlatır. Yayın bunu, büyük heykel sanatında çok nadir görülen bir çocuk besleyen anne (kurotrophos) tasviri olarak yorumlar. Kaidesinde diğerlerinden farklı üç büyük oyuk vardır. Bu canlandırmada ayakta emziren bir anne olarak gösterildi.",
      yazit: "Bu heykeli gören kadın, çocuğunu dizlerine alsın ve sevgili göğsünü dudaklarına versin."
    },
    {
      no: 'P5', ad: 'Oulias', kim: 'Yazıtta oğluyla birlikte anılır',
      gorsel: 'gorseller/heykel_P5.jpg', ses: 'p5.mp3',
      yaw: 136.3, pitch: 15.0, yuzYaw: 136.0, yuzPitch: 21.5,
      gorunus: "Gür sakallı, yaşça büyük bir erkek. Himationa sarınmış, bir eliyle yere dayalı uzun bir asa tutuyor.",
      agizSes: 'p5_agiz.mp3',
      agzindan: "Ben Oulias'ım. Adım, şifa veren Apollon'un bir sıfatından gelir. Yazıtım beni göksel tanrılara bir armağan olarak anar ve sana şöyle seslenir: Yabancı, beni ve oğlumu tanı. Ayaklarım dışa dönük, elimde bir asa var. Sol ayağımın önündeki yuvarlak delik onu tutuyordu. Ömrümü yaşadım, şimdi bronzum oğlumun yanında duruyor.",
      metin: "Ayak izleri, P1'deki gibi hafifçe dışa dönüktür; ayaklar neredeyse paraleldir. Sol ayak ucunun hemen önündeki 5,5 cm çaplı yuvarlak delik bir asa, baston ya da mızrağı tutmuş olabilir. Bu canlandırmada sakallı ve asalı gösterildi.",
      yazit: "Oulias'ın bu heykeli göksel tanrılara bir armağandır. Yabancı, onu ve oğlunu tanı."
    }
  ],

  konum: {
    enlem: 36.826389,
    boylam: 28.621389,
    ara: 'Kaunos Antik Kenti, Dalyan',   // Google Haritalar'da aranan yer adı
    yer: "Kaunos Antik Kenti, Çandır, Köyceğiz – Muğla. Dalyan'ın karşı kıyısında.",
    not: "Exedra şu anda antik kentin ziyarete açık olmayan bölümünde tutuluyor."
  },

  // Bölümlerin "Dinle" düğmeleri. Kaydı olmayan bölümde '' bırak, düğme görünmez.
  bolumSesleri: {
    giris: 'giris.mp3',
    tur_bugun: 'tur_bugun.mp3',
    tur_gecmis: 'tur_gecmis.mp3',
    exedra: 'exedra.mp3',
    karsilastirma: 'karsilastirma.mp3',
    konum: 'konum_ses.mp3',
    kapanis: 'kapanis.mp3'
  },

  kaynaklar: [
    "Akduru, H. E. (2022). Antik Çağda ticaret: Karıa bölgesinde bir araştırma. *Academic Knowledge*, *5*(1), 156–166.",
    "Bulba, M. (1994). *Kaunos Tapınak Terasından ele geçen amfora dipleri* [Yüksek lisans tezi, Akdeniz Üniversitesi].",
    "Çakmaklı, Ö. D. (2012). *Karia Bölgesi Roma Dönemi cam kap tipolojisi* [Doktora tezi, Ankara Üniversitesi].",
    "Çelik, B. G. (2021). *1970-2011 yılları arasında Kaunos kazılarında ele geçen Rhodos sikkeleri* [Yüksek lisans tezi, Ankara Üniversitesi].",
    "Çörtük, U. (2012). *Kaunos Liman Agorası anıtları* [Doktora tezi, Ege Üniversitesi].",
    "Çörtük, U. (2013). Kaunos’ta M.Ö. IV. ve III. yüzyıldaki siyasal değişimlere genel bir bakış. *Mediterranean Journal of Humanities*, *3*(2), 81–90.",
    "Diler, A. (1990). *Kaunos Kutsal Alanı* [Doktora tezi, Atatürk Üniversitesi].",
    "Işık, C., & Marek, C. (1997). *Das Monument des Protogenes in Kaunos* (Asia Minor Studien, Bd. 26). Dr. Rudolf Habelt.",
    "Kart, E. (2008). *Anadolu’da Isis Sarapis kültü ve bunun Kaunos’ta izleri* [Yüksek lisans tezi, Muğla Üniversitesi].",
    "Meke, A. (2022). *Köyceğiz Dalyan kanallarında turizm sektöründe faaliyet gösteren teknelerin sera gazı emisyonları ve iklim değişikliğine olan etkilerinin belirlenmesi, sıfır salımlı ulaşımın gerçekleştirilmesi için alt yapı oluşturulması* [Yüksek lisans tezi, Muğla Sıtkı Koçman Üniversitesi].",
    "Takmer, B. (2006). *Lex Portorii Provinciae Lyciae: Lykia Eyaleti Gümrük Yasası* [Doktora tezi, Akdeniz Üniversitesi].",
    "Tayçu, Z. (2016). *Tarihi öneme sahip yerlerin şehir markası imajına etkileri: Muğla örneği* [Yüksek lisans tezi, Muğla Sıtkı Koçman Üniversitesi]."
  ],
  // Kaynakçanın altında görünen açıklamalar
  kaynakNotlari: [
    "Işık ve Marek (1997) çalışmasının Türkçe çevirisi proje kapsamında yapılmıştır.",
    "Heykel görselleri: yapay zekâ ile üretilen görsellerden 3D modele dönüştürüldü ve exedranın fotogrametri modeline yerleştirildi."
  ]
};
