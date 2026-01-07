
import { FaSprayCan, FaCarCrash, FaTools, FaShieldAlt, FaHammer, FaWrench } from 'react-icons/fa';

export const services = [
  {
    id: 'oto-boya',
    title: 'Fırınlı Oto Boya',
    icon: <FaSprayCan />,
    image: 'https://images.unsplash.com/photo-EAtvvvC_6Mg?auto=format&fit=crop&q=80',
    description: `Aracınızın boyası zamanla güneş, kuş pisliği ve dış etkenlerle matlaşır. ARK Auto Garage olarak, son teknoloji fırınlı boya kabinimizde, tozsuz ve steril bir ortamda boyama işlemini gerçekleştiriyoruz.`,
    features: ['Bilgisayarlı Renk Tespiti', 'Tozsuz Fırınlı Kabin', '3 Yıl Boya Garantisi', 'Orijinal Vernik ve Astar Kullanımı'],
    whyUs: [
      '20 yılı aşkın tecrübe ile binlerce aracı fabrika kalitesinde boyadık.',
      'Almanya\'dan ithal edilen son teknoloji fırınlı boya kabini kullanıyoruz.',
      'Bilgisayarlı renk tespit cihazı ile %100 renk uyumu sağlıyoruz.',
      '3 yıl yazılı boya garantisi veriyoruz.',
      'Orijinal Spies Hecker ve Standox boyaları kullanıyoruz.'
    ],
    process: [
      { step: 1, title: 'Hasar Tespiti', desc: 'Aracınız detaylı incelenir, hasarlı bölgeler belirlenir ve fotoğraflanır.' },
      { step: 2, title: 'Yüzey Hazırlığı', desc: 'Eski boya ve pas temizlenir, yüzey zımparalanır ve düzeltilir.' },
      { step: 3, title: 'Astar Uygulaması', desc: 'Korozyona karşı koruyucu astar katmanları uygulanır.' },
      { step: 4, title: 'Renk Tespiti', desc: 'Bilgisayarlı cihazla aracınızın orijinal renk kodu analiz edilir.' },
      { step: 5, title: 'Boyama', desc: 'Tozsuz fırınlı kabinde profesyonel tabancalarla boya uygulanır.' },
      { step: 6, title: 'Fırınlama & Vernik', desc: '60°C\'de fırınlama ile boya sertleştirilir, ardından vernik katmanı eklenir.' },
      { step: 7, title: 'Polisaj & Kontrol', desc: 'Son polisaj yapılır, kalite kontrol sonrası araç teslim edilir.' }
    ],
    deliveryTime: 'Standart parça boyama işlemleri 2-3 iş günü içinde tamamlanır. Komple boya işlemleri araç durumuna göre 5-7 iş günü sürebilir.',
    scope: [
      'Hasar tespiti ve raporlama',
      'Yüzey hazırlığı ve zımparalama',
      'Astar ve dolgu uygulaması',
      'Bilgisayarlı renk eşleştirme',
      'Profesyonel boya uygulaması',
      'Fırınlama ve vernik',
      'Final polisaj ve parlatma',
      'Kalite kontrol ve garanti belgesi'
    ],
    policy: 'Tüm boyama işlemlerinde Avrupa menşeli orijinal boyalar (Spies Hecker, Standox, Glasurit) kullanılmaktadır. Boya garantisi 3 yıl olup, solma, kabuklanma ve renk sapmasını kapsar. Garanti kapsamı dışındakiler: Dış etkenlere bağlı çizikler, kaza hasarları, doğal afetler.',
    serviceArea: 'İstanbul Avrupa ve Anadolu yakası genelinde hizmet vermekteyiz. Araç alım-teslim hizmeti mevcuttur. Şehir dışından gelen müşterilerimiz için özel taşıma çözümleri sunuyoruz.',
    faq: [
      { q: 'Boya işlemi ne kadar sürer?', a: 'Tek parça boyama 1-2 gün, komple boya 5-7 iş günü sürer.' },
      { q: 'Orijinal renk tutturulabilir mi?', a: 'Evet, bilgisayarlı renk tespit sistemimiz ile %100 orijinal renk uyumu sağlıyoruz.' },
      { q: 'Boya garantisi var mı?', a: 'Evet, tüm boya işlemlerimiz 3 yıl yazılı garantilidir.' },
      { q: 'İkame araç veriliyor mu?', a: 'Evet, onarım süresince ücretsiz ikame araç sağlıyoruz.' },
      { q: 'Sigorta ile anlaşmalı mısınız?', a: 'Evet, tüm büyük sigorta şirketleri ile anlaşmalıyız.' }
    ]
  },
  {
    id: 'kaporta',
    title: 'Kaporta Onarımı',
    icon: <FaCarCrash />,
    image: 'https://images.unsplash.com/photo-Lz-oN14zJ_4?auto=format&fit=crop&q=80',
    description: `Kaza sonrası aracınızın şasisinde veya kaportasında oluşan hasarları, fabrika standartlarına uygun şekilde onarıyoruz.`,
    features: ['Şasi Robotu ile Milimetrik Düzeltme', 'Orijinal Parça Değişimi', 'Alüminyum ve Çelik Gövde Onarımı', 'Puntalama Teknolojisi'],
    whyUs: [
      'Car-O-Liner marka şasi düzeltme robotumuz milimetrik hassasiyet sağlar.',
      'Tüm büyük markaların orijinal yedek parçalarına erişimimiz var.',
      'Alüminyum gövdeli araçlar için özel ekipman ve eğitimli personel.',
      'Kaynak ve puntalama işlemlerinde fabrika standartları.'
    ],
    process: [
      { step: 1, title: 'Hasar Analizi', desc: 'Araç detaylı incelenir, şasi ölçümü yapılır.' },
      { step: 2, title: 'Sökme İşlemi', desc: 'Hasarlı parçalar dikkatli şekilde sökülür.' },
      { step: 3, title: 'Şasi Düzeltme', desc: 'Şasi robotu ile milimetrik düzeltme yapılır.' },
      { step: 4, title: 'Parça Değişimi', desc: 'Onarılamayacak parçalar orijinal yedek parçalarla değiştirilir.' },
      { step: 5, title: 'Kaynak & Montaj', desc: 'Profesyonel kaynak ve montaj işlemleri uygulanır.' },
      { step: 6, title: 'Boyama', desc: 'Onarılan bölgeler fırınlı boya kabininde boyanır.' },
      { step: 7, title: 'Kalite Kontrol', desc: 'Final kontrol ve test sürüşü yapılır.' }
    ],
    deliveryTime: 'Kaporta onarım süreleri hasar büyüklüğüne göre değişir. Küçük hasarlar 3-5 gün, orta hasarlar 1-2 hafta, ağır kaza onarımları 2-4 hafta sürebilir.',
    scope: ['Şasi ölçüm ve düzeltme', 'Parça sökme ve montaj', 'MIG/MAG kaynak işlemleri', 'Puntalama', 'Parça değişimi', 'Boyama ve vernik', 'Son ayar ve kalibrasyon'],
    policy: 'Parça değişimlerinde müşteri tercihine göre orijinal veya eşdeğer parça kullanılabilir. Orijinal parça tercihinde parça garantisi üretici garantisi kapsamındadır. Eşdeğer parçalarda 1 yıl işçilik garantisi verilmektedir.',
    serviceArea: 'İstanbul genelinde hizmet vermekteyiz. Ağır hasarlı araçlar için çekici hizmeti mevcuttur.',
    faq: [
      { q: 'Şasi çekimi sonrası araç güvenli mi?', a: 'Evet, robotik sistemle fabrika ölçülerine getirilir ve güvenlidir.' },
      { q: 'Orijinal parça mı kullanıyorsunuz?', a: 'Müşteri tercihine göre orijinal veya kaliteli eşdeğer parça kullanıyoruz.' },
      { q: 'Tramer kaydı oluşur mu?', a: 'Sigortalı hasarlarda tramer kaydı oluşur, değer kaybı davası için destek veriyoruz.' },
      { q: 'Çekici hizmeti var mı?', a: 'Evet, 7/24 çekici hizmetimiz mevcuttur.' }
    ]
  },
  {
    id: 'lokal-boya',
    title: 'Lokal Boya & Mini Onarım',
    icon: <FaHammer />,
    image: 'https://images.unsplash.com/photo-R_QnrWxhuI4?auto=format&fit=crop&q=80',
    description: `Küçük sürtmeler ve çizikler için parça boyatmaya gerek yok. Lokal boya tekniklerimizle sadece hasarlı bölgeyi onarıyoruz.`,
    features: ['Değer Kaybı Önleme', 'Hızlı Onarım Süreci', 'Ekonomik Çözümler', 'Mikron Boya Tekniği'],
    whyUs: [
      'Sadece hasarlı bölge onarılır, parça boyalı statüsüne girmez.',
      'Aynı gün teslim imkanı.',
      'Komple boyamaya göre %60 daha ekonomik.',
      'Değer kaybı yaratmaz.'
    ],
    process: [
      { step: 1, title: 'Hasar İnceleme', desc: 'Çizik veya sürtme detaylı incelenir.' },
      { step: 2, title: 'Temizlik', desc: 'Bölge temizlenir ve hazırlanır.' },
      { step: 3, title: 'Dolgu', desc: 'Gerekirse mikro dolgu uygulanır.' },
      { step: 4, title: 'Lokal Boyama', desc: 'Airbrush tekniği ile hassas boyama yapılır.' },
      { step: 5, title: 'Vernik & Polisaj', desc: 'Vernik ve polisaj ile işlem tamamlanır.' }
    ],
    deliveryTime: 'Lokal boya işlemleri genellikle aynı gün veya ertesi gün tamamlanır.',
    scope: ['Küçük çizik onarımı', 'Sürtme izleri giderme', 'Kapı kenarı ve tampon köşesi onarımları', 'Taş izleri düzeltme'],
    policy: 'Lokal boya işlemlerinde de orijinal boyalar kullanılmaktadır. İşlem garantisi 1 yıldır.',
    serviceArea: 'İstanbul genelinde mobil lokal boya hizmeti de sunulmaktadır.',
    faq: [
      { q: 'Lokal boya belli olur mu?', a: 'Hayır, uzman işçilik ile orijinalinden ayırt edilemez.' },
      { q: 'Her çizik lokal boyanabilir mi?', a: 'Yüzeysel çizikler uygundur, derin hasarlar parça boyası gerektirebilir.' },
      { q: 'Ne kadar sürer?', a: 'Çoğu işlem 2-4 saat içinde tamamlanır.' }
    ]
  },
  {
    id: 'gocuk',
    title: 'Boyasız Göçük Düzeltme (PDR)',
    icon: <FaTools />,
    image: 'https://images.unsplash.com/photo-hXrrM4MtQvI?auto=format&fit=crop&q=80',
    description: `Dolu hasarı, kapı çarpması gibi boyanın zarar görmediği göçüklerde, özel PDR çubukları ile boyasız onarım yapıyoruz.`,
    features: ['Boyasız İşlem', 'Tramer Kaydı Oluşmaz', 'Orijinallik Korunur', 'Kısa Sürede Teslim'],
    whyUs: [
      'Boya gerektirmez, orijinal boya korunur.',
      'Tramer kaydı oluşmaz.',
      'İşlem süresi çok kısa.',
      'Ekonomiktir.'
    ],
    process: [
      { step: 1, title: 'Göçük Tespiti', desc: 'Yansıma panosu ile göçükler tespit edilir.' },
      { step: 2, title: 'Erişim', desc: 'Göçüğe arkadan erişim sağlanır.' },
      { step: 3, title: 'PDR İşlemi', desc: 'Özel çubuklar ile masaj tekniği uygulanır.' },
      { step: 4, title: 'Kontrol', desc: 'Yansıma panosu ile kontrol edilir.' }
    ],
    deliveryTime: 'Tek göçük 30 dakika -1 saat, dolu hasarı 1-3 gün sürebilir.',
    scope: ['Dolu hasarı onarımı', 'Kapı çarpması göçükleri', 'Park göçükleri', 'Küçük ezikler'],
    policy: 'PDR işlemi sadece boya hasarı olmayan göçüklere uygulanabilir. Boya çatlamış veya dökülmüşse boyalı onarım gerekir.',
    serviceArea: 'İstanbul genelinde. Mobil PDR hizmeti de mevcuttur.',
    faq: [
      { q: 'Her göçük PDR ile düzeltilebilir mi?', a: 'Boya hasarı yoksa evet, aksi halde boyama gerekir.' },
      { q: 'Tramer kaydı oluşur mu?', a: 'Hayır, PDR işlemi tramer kaydı gerektirmez.' },
      { q: 'Dolu hasarı ne kadar sürer?', a: 'Göçük sayısına göre 1-3 gün arasında.' }
    ]
  },
  {
    id: 'koruma',
    title: 'Pasta Cila & Seramik Kaplama',
    icon: <FaShieldAlt />,
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80',
    description: `Aracınızı ilk günkü parlaklığına kavuşturuyoruz. Seramik kaplama ile 3 yıla kadar koruma sağlıyoruz.`,
    features: ['Profesyonel Detailing', 'Hidrofobik Seramik Kaplama', 'Hare ve Çizik Giderme', 'Motor ve Jant Temizliği'],
    whyUs: [
      '9H sertliğinde seramik kaplama.',
      '3 yıla kadar koruma garantisi.',
      'Hidrofobik özellik ile kolay temizlik.',
      'UV ışınlarına karşı koruma.'
    ],
    process: [
      { step: 1, title: 'Yıkama', desc: 'Detaylı yıkama ve demir tozu temizliği.' },
      { step: 2, title: 'Kil Uygulaması', desc: 'Yüzeydeki kirler kil ile alınır.' },
      { step: 3, title: 'Pasta Cila', desc: 'Hareler ve çizikler giderilir.' },
      { step: 4, title: 'Polisaj', desc: 'Showroom parlaklığı sağlanır.' },
      { step: 5, title: 'Seramik Kaplama', desc: 'Çok katmanlı seramik uygulanır.' },
      { step: 6, title: 'Kürleşme', desc: '24 saat kürleşme süresi.' }
    ],
    deliveryTime: 'Pasta cila 1 gün, seramik kaplama 2-3 gün (kürleşme dahil).',
    scope: ['Dış yüzey temizliği', 'Demir tozu ve kil', 'Pasta cila ve polisaj', 'Seramik kaplama', 'Motor ve jant temizliği', 'İç temizlik'],
    policy: 'Seramik kaplama garantisi 2-3 yıl olup, düzenli bakım şartına bağlıdır. 6 ayda bir kontrol önerilir.',
    serviceArea: 'Atölyemizde hizmet verilmektedir. VIP müşterilerimiz için araç alım-teslim mevcuttur.',
    faq: [
      { q: 'Seramik kaplama ne işe yarar?', a: 'Boyanızı çiziklere, kire ve UV ışınlarına karşı korur.' },
      { q: 'Ne kadar dayanır?', a: 'Bakıma bağlı olarak 2-3 yıl.' },
      { q: 'Araç yıkanabilir mi?', a: 'Evet, 7 gün sonra normal yıkama yapılabilir.' }
    ]
  },
  {
    id: 'sigorta',
    title: 'Sigorta Hasar Onarımı',
    icon: <FaWrench />,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80',
    description: `Tüm sigorta şirketleri ile anlaşmalıyız. Kaza süreçlerinizi sizin adınıza takip ediyoruz.`,
    features: ['Tüm Sigortalarla Anlaşmalı', 'Dosya Takibi', 'İkame Araç Temini', 'Hukuki Danışmanlık'],
    whyUs: [
      '20+ sigorta şirketi ile anlaşmalıyız.',
      'Tüm evrak işlerini sizin adınıza yapıyoruz.',
      'Onarım süresince ücretsiz ikame araç.',
      'Değer kaybı davası için hukuki destek.'
    ],
    process: [
      { step: 1, title: 'Kaza Bildirimi', desc: 'Bizi arayın, tüm süreci biz yönetelim.' },
      { step: 2, title: 'Dosya Açılışı', desc: 'Sigorta şirketine dosya açılır.' },
      { step: 3, title: 'Ekspertiz', desc: 'Eksper incelemesi koordine edilir.' },
      { step: 4, title: 'Onarım', desc: 'Onay sonrası onarım başlar.' },
      { step: 5, title: 'Teslim', desc: 'Onarım tamamlanır ve araç teslim edilir.' }
    ],
    deliveryTime: 'Sigorta süreçleri genellikle 1-2 hafta sürer. Onarım süresi hasar büyüklüğüne bağlıdır.',
    scope: ['Kaza tutanağı desteği', 'Sigorta dosya takibi', 'Ekspertiz koordinasyonu', 'Onarım işlemleri', 'Değer kaybı başvurusu'],
    policy: 'Sigortalı onarımlarda orijinal parça kullanımı sigorta şartlarına bağlıdır. Müşteri farkı ödeyerek orijinal parça talep edebilir.',
    serviceArea: 'İstanbul genelinde. 7/24 kaza ihbar hattımız mevcuttur.',
    faq: [
      { q: 'Hangi sigortalarla anlaşmalısınız?', a: 'Allianz, Axa, Anadolu, Mapfre, Aksigorta ve 20+ sigorta şirketi.' },
      { q: 'İkame araç ücretsiz mi?', a: 'Evet, onarım süresince ücretsiz ikame araç sağlıyoruz.' },
      { q: 'Değer kaybı davası açabilir miyim?', a: 'Evet, anlaşmalı avukatlarımız ile destek sağlıyoruz.' },
      { q: 'Evrak işleriyle ilgileniyor musunuz?', a: 'Evet, tüm sigorta evrak sürecini biz yönetiyoruz.' }
    ]
  }
];
