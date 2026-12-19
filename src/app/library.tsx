"use client";

import { useState } from "react";
import { CommentSection } from "@/components/ui/CommentSection";
import { localize, useLanguage } from "./i18n";

type Manuscript = {
  id: string;
  title: string;
  period: string;
  tag: string;
  summary: string;
  facts: string[];
  note: string;
  sources: { label: string; url: string }[];
  fullArticle: string[];
};

const manuscripts: Manuscript[] = [
  {
    id: "voynich",
    title: "Voynich El Yazması",
    period: "15. yüzyıl sonu / 16. yüzyıl · Beinecke MS 408",
    tag: "Çözülememiş yazı",
    summary: "Bilinmeyen bir yazı sistemi, bitki ve gök çizimleri; fakat içeriği hakkında kabul edilmiş bir çözüm yok.",
    facts: [
      "Yale Beinecke Kütüphanesi eseri MS 408 olarak korur. Parşömen örneklerinin radyokarbon ölçümleri 1404–1438 aralığını verir; bu, yazının uygulandığı tarihi tek başına kesinleştirmez.",
      "Sayfalar botanik, astrolojik, banyo sahneleri ve kozmolojik diyagramlar içerir.",
      "1912'de Wilfrid Voynich tarafından satın alınmıştır.",
    ],
    fullArticle: [
      "Voynich El Yazması, Yale Üniversitesi Beinecke Nadir Kitaplar ve El Yazmaları Kütüphanesi'nde MS 408 numarasıyla korunan resimli bir kodekstir. Metin, henüz çözülememiş bir yazı sistemiyle yazılmıştır; yazarının, dilinin ve amacının ne olduğu kesin olarak bilinmez. Beinecke kataloğu eseri Orta Avrupa'da 15. yüzyıl sonu veya 16. yüzyılda üretilmiş olarak niteler. Parşömen örneklerinin radyokarbon ölçümü yaklaşık 1404–1438 aralığını verir; parşömenin tarihi, yazının ne zaman yazıldığını tek başına belirlemez.",
      "Yazı soldan sağa uzanan satırlar hâlindedir ve araştırmacılar işaretleri geçici olarak 'Voynichese' diye adlandırır. Bu ad çözüm anlamına gelmez. İstatistiksel düzenliliklerin bulunması, metnin doğal bir dil olduğu sonucunu tek başına kanıtlamaz; şifre, yapay dil veya başka açıklamalar üzerinde uzlaşı yoktur. Bugüne kadar yayımlanmış çözümler, uzmanlarca kabul edilmiş ve bütün metne tutarlı biçimde uygulanmış bir deşifre sağlamamıştır.",
      "Çizimler geleneksel olarak bitkisel, astronomik/astrolojik, banyo sahneleri, kozmolojik diyagramlar, farmasötik ve kısa metinli bölümler diye sınıflandırılır. Bu başlıklar sayfaların görünüşünü tarif eder; metnin içeriğini açıklamaz. Birçok bitki tanımlanamamıştır ve çizimlerin yazıyla ilişkisi belirsizdir. El yazmasını 'uzaylı kitabı' veya kesin biçimde kayıp bir doğal dil olarak sunmak kanıtın ötesine geçer.",
      "Eserin bilinen tarihi, 17. yüzyıldaki sahiplik kayıtları ve Johannes Marcus Marci'nin 1665/1666 tarihli mektubuyla daha görünür hâle gelir. Marci, kodeksi Cizvit bilgini Athanasius Kircher'e göndermiştir. 1912'de kitapçı Wilfrid Voynich eseri İtalya'daki bir Cizvit koleksiyonundan satın aldı; daha eski provenansın bazı halkaları belgelidir, bazıları ise sonraki anlatımlara dayanır. Bugünkü araştırmalar dijital sayfalar, paleografi, malzeme analizi ve kod çözme yöntemlerini birlikte kullanır."
    ],
    note: "Yazı için önerilen çözümler bağımsız, tutarlı ve tüm metne uygulanabilir kanıt sunmadıkça çözülmüş sayılmaz.",
    sources: [
      { label: "Yale Beinecke — The Voynich Manuscript", url: "https://beinecke.library.yale.edu/beinecke/collections/beinecke-cipher-voynich-manuscript" },
    ],
  },
  {
    id: "codex-gigas",
    title: "Codex Gigas",
    period: "13. yüzyıl başları · Bohemya",
    tag: "Dev kodeks",
    summary: "Büyük boyutlu bir Orta Çağ el yazması; içindeki Şeytan tasviri nedeniyle sonradan “Şeytan İncili” adıyla tanındı.",
    facts: [
      "Kodeks, Eski ve Yeni Ahit metinlerinin yanı sıra tarih, tıp ve takvim içerikleri barındırır.",
      "El yazması 13. yüzyıl başlarında Bohemya'da üretildi; bugün İsveç Millî Kütüphanesi'nde korunur.",
      "Dünyanın en büyük Orta Çağ el yazmasıdır (92 cm boyunda).",
    ],
    fullArticle: [
      "Codex Gigas, 13. yüzyılın başlarında Bohemya'da hazırlanmış büyük boyutlu Latince bir kodekstir. İsveç Millî Kütüphanesi'nde korunan eser yaklaşık 92 santimetre yüksekliğinde, 50 santimetre genişliğinde ve 75 kilogram ağırlığındadır. Üretildiği manastır ve kesin tarih hakkında araştırmalar sürse de Podlažice'deki Benediktin manastırıyla ilişkilendirilmesi tarihsel kayıtlara dayanır. Kullanılan deri yaprakların hayvan türü ve toplam hayvan sayısı için verilen rakamlar tahmindir.",
      "El yazması, adını büyük boyutundan alır. İçinde Latince Vulgata İncil'i, Flavius Josephus'un Yahudi tarihi, Sevilla'lı Isidorus'un Etymologiae adlı derlemesi, Praglı Cosmas'ın Bohemya kroniği, takvim ve tıp metinleri gibi farklı eserler bulunur. Bu içerik, kodeksin yalnızca bir İncil olmadığını ve Orta Çağ'da ansiklopedik derlemelerin nasıl düzenlendiğini gösterir.",
      "Şeytan tasviri, eserin en tanınan sayfalarından biridir; 'Şeytan İncili' adı bu görselden kaynaklanan sonraki bir lakaptır. Bir keşişin kitabı tek gecede yazmak için Şeytan'la anlaşma yaptığı öyküsü ise tarihsel kayıt değil, kodeksin etrafında gelişen efsanedir. Yazı ve düzenin büyük ölçüde tek bir elden çıkmış olması, eserin tamamlanmasının uzun ve disiplinli bir çalışma gerektirdiğini düşündürür; efsaneyi doğrulamaz.",
      "1648'de Otuz Yıl Savaşları sırasında İsveç kuvvetleri Prag'dan çok sayıda değerli nesneyle birlikte kodeksi Stockholm'e götürdü. Eser bugün Kungliga biblioteket'te korunur. 1697'deki saray yangınında pencereden atılarak kurtarıldığına ilişkin anlatı da kütüphanenin aktardığı tarihsel gelenek içinde yer alır; dramatik ayrıntılar, kodeksin maddi özellikleriyle aynı kanıt düzeyinde değerlendirilmemelidir."
    ],
    note: "Ölçüleri ve tek elden yazıldığına dair paleografik değerlendirmeler, üretim süresine ilişkin tahminlere dayanak olur; şeytan öyküsünü doğrulamaz.",
    sources: [
      { label: "National Library of Sweden — Codex Gigas", url: "https://www.kb.se/eng/the-codex-gigas.html" },
    ],
  },
  {
    id: "dead-sea",
    title: "Ölü Deniz Parşömenleri",
    period: "MÖ 3. yüzyıl – MS 1. yüzyıl",
    tag: "Çöl mağaraları",
    summary: "Kumran ve çevresindeki mağaralarda bulunan, farklı Yahudi metinlerini ve topluluk belgelerini içeren geniş bir el yazması külliyatı.",
    facts: [
      "1947'den itibaren Kumran yakınındaki mağaralarda bulunmuştur.",
      "İbranice Kitabı Mukaddes kitaplarının bilinen en eski nüshaları arasında örnekler içerir.",
      "Metinler İbranice, Aramice ve Yunanca dillerindedir.",
    ],
    fullArticle: [
      "Ölü Deniz Parşömenleri, 1947'den başlayarak Ölü Deniz'in kuzeybatısındaki Kumran çevresinde ve daha geniş çöl bölgesindeki mağaralarda bulunan el yazmalarıdır. Buluntular 1947–1956 arasında farklı aşamalarda ortaya çıkarıldı. Koleksiyon, çoğu parça hâlinde korunmuş yüzlerce yazmayı kapsar; '900 kitap' gibi bir ifade, parça ve yazma sayımı arasındaki farkı göz ardı eder.",
      "Metinler yaklaşık MÖ 3. yüzyıldan MS 1. yüzyıla uzanan dönemde yazılmıştır. İbranice, Aramice ve Yunanca örnekler arasında İbranice Kitabı Mukaddes kitaplarının nüshaları, o dönemde kutsal veya öğretici kabul edilen başka eserler ve Kumran topluluğuyla ilişkilendirilen kurallar, yorumlar ve ilahiler bulunur. Koleksiyon tek bir topluluğun tek tip kütüphanesi olarak görülmemeli; buluntuların üretim ve kullanım bağlamları çeşitlidir.",
      "Büyük İşaya Parşömeni, Kitabı Mukaddes metinlerinin antik dönemdeki tanıkları arasında özellikle önemlidir. Bu metinler, yazma aktarımının tarihini ve farklı metin biçimlerini karşılaştırmaya imkân verir; sonraki metinlerin 'hiç değişmediğini' kanıtlamaz. Karşılaştırma hem süreklilikleri hem de yazım, ifade ve düzen farklılıklarını ortaya çıkarır.",
      "Bakır Parşömen diğer buluntulardan farklı olarak bakır levhalara kazınmıştır ve çeşitli yerlerde saklı hazineleri tarif eder. Listenin gerçek bir hazineyi mi anlattığı, yoksa başka bir işlev mi taşıdığı kesin değildir; bugüne dek listedeki zenginlikleri doğrulayan bir keşif yapılmamıştır. El yazmaları Kudüs'teki kurumlarda korunur ve önemli bir bölümü dijital koleksiyonlarda araştırmacılara açıktır. Buluntu bağlamı, yazı malzemesi ve metin farklılıkları birlikte incelendiğinde koleksiyon, antik Yahudilik tarihine dair olağanüstü bir kaynak oluşturur."
    ],
    note: "Bazı parşömenlerin yazı ve tarihlemesi konusunda tartışmalar sürse de ana koleksiyonun tarihsel bağlamı çok sayıda fiziksel ve metinsel kanıta dayanır.",
    sources: [
      { label: "Israel Antiquities Authority — Dead Sea Scrolls Digital Library", url: "https://www.deadseascrolls.org.il/" },
    ],
  },
  {
    id: "nag-hammadi",
    title: "Nag Hammadi Kütüphanesi",
    period: "MS 4. yüzyıl · Yukarı Mısır",
    tag: "Gnostik metinler",
    summary: "4. yüzyıldan kalma Kıpti papirüs kodeksleri; erken Hristiyanlığın farklı metin ve düşünce çevrelerine tanıklık eder.",
    facts: [
      "1945 yılında Yukarı Mısır'daki Nag Hammadi kasabası yakınlarında bir köylü tarafından bulunmuştur.",
      "13 deri ciltli papirüs kodeksten oluşur.",
      "Tomas İncili gibi çok önemli erken dönem metinlerini barındırır.",
    ],
    fullArticle: [
      "Nag Hammadi kodeksleri, 1945'te Yukarı Mısır'da Nag Hammadi yakınlarında bulunan 13 papirüs kodeksinden oluşur. Kodekslerin dili Kıpticedir; içerikleri çoğunlukla daha eski Yunanca metinlerin çevirileridir. Buluntunun nasıl ortaya çıktığına ilişkin anlatımlar farklı ayrıntılar içerdiğinden, keşif öyküsünü kesinleşmiş tek bir sahne gibi aktarmamak gerekir.",
      "Külliyat, yaklaşık 52 metin veya metin parçası içerir; bazı eserler birden fazla nüsha hâlinde bulunur. Tomas İncili, İsa'ya atfedilen 114 sözden oluşan bir derlemedir ve kanonik İncillerdeki gibi kesintisiz bir yaşam öyküsü anlatmaz. Metinlerin tarihi ve oluşum çevreleri birbirinden farklıdır; koleksiyon tek bir yazarın veya ortak bir öğreti sisteminin ürünü değildir.",
      "Yuhanna'nın Apokrifonu, Hakikat İncili ve Filip İncili gibi eserler, erken Hristiyanlık çevrelerinde dolaşan kozmoloji, kurtuluş ve dinî otorite tartışmalarına ışık tutar. Modern araştırmalarda 'Gnostik' terimi kullanılsa da bu metinlerin hepsini aynı inanç altında toplamak tartışmalıdır. Metinlerden hareketle dönemin bütün Hristiyan toplulukları hakkında genelleme yapmak doğru olmaz.",
      "Kodekslerin neden ve kim tarafından gömüldüğü kesin olarak bilinmiyor. Bir manastır kütüphanesinden veya yakın bir topluluktan saklanmak üzere çıkarılmış olabilecekleri öne sürülür; bu, doğrudan belgelenmiş açıklama değildir. Koleksiyonun büyük bölümü Kahire'deki Kıpti Müzesi'nde korunur. Önemi, tek bir 'gizli öğretiyi' ortaya çıkarmasından değil, antik ve geç antik dönemdeki metinsel çeşitliliğe birincil tanıklık sunmasından gelir."
    ],
    note: "“Gnostik” etiketi modern araştırmalarda kullanılır; kodekslerdeki metinler tek bir öğretiyi temsil etmez.",
    sources: [
      { label: "Encyclopaedia Britannica — Nag Hammadi library", url: "https://www.britannica.com/topic/Nag-Hammadi-library" },
    ],
  },
  {
    id: "popol-vuh",
    title: "Popol Vuh",
    period: "16. yüzyıl (K'iche' geleneği) · Guatemala",
    tag: "Maya Yaratılış Destanı",
    summary: "K'iche' Maya yaratılış anlatıları, kahraman ikizler ve hanedan tarihini bir araya getiren temel metin.",
    facts: [
      "K'iche' dilinde yazılmış ancak Latin alfabesi kullanılmıştır.",
      "Tanrıların insanı yaratma denemelerini (balçık, odun ve mısır) anlatır.",
      "İkiz Kahramanlar Hunahpu ve Xbalanque'nin yeraltı dünyası Xibalba'daki maceralarını içerir.",
    ],
    fullArticle: [
      "Popol Vuh, K'iche' Maya halkının yaratılış anlatılarını, kahramanlık öykülerini ve hanedan tarihini bir araya getiren önemli bir metindir. Koloni döneminde K'iche' dilinde Latin harfleriyle kayda geçirilen daha eski sözlü ve yazılı gelenekleri içerir. Bugün bilinen metin, 18. yüzyıl başlarında Dominiken rahip Francisco Ximénez'in hazırladığı K'iche'ce-İspanyolca nüsha aracılığıyla korunmuştur; Ximénez'in el yazması daha sonra Newberry Library koleksiyonuna girmiştir.",
      "Anlatı, dünyanın ve canlıların yaratılışını, insanın oluşturulmasına yönelik denemeleri ve mısırdan insanların meydana gelişini aktarır. Gucumatz ve Tepew gibi adlar metnin K'iche' kozmolojisine özgü bağlamında değerlendirilmelidir; çevirilerde adların yazımı değişebilir. Yaratılış bölümü, yalnızca mitolojik bir başlangıç değil, topluluğun dünyayla ve temel tarım ürünü mısırla ilişkisini de anlatır.",
      "Metnin en tanınan bölümlerinden birinde Hunahpu ve Xbalanque adlı kahraman ikizler, Xibalba'nın yöneticileriyle karşılaşır. Öyküde sınavlar, oyun ve kurnazlık önemli yer tutar. İkizlerin Güneş ve Ay'a dönüşmesi şeklindeki kısa özet, metindeki ayrıntılı anlatıyı basitleştirir; farklı çevirilerde olay örgüsünün tonu ve adlandırmaları değişebilir.",
      "Popol Vuh'un son bölümleri K'iche' soy çizgileri, yerleşimler ve siyasi tarih üzerine bilgi verir. Bu yüzden eser hem edebî/mitolojik bir metin hem de koloni dönemi öncesi toplumsal hafızaya dair bir kaynak olarak incelenir. Latin harfleriyle yazılmış olması, Maya hiyerogliflerinin tümden yasaklandığı anlamına gelmez; farklı yazı gelenekleri ve yerel koşulların bulunduğu tarihsel bağlamı göz önünde tutmak gerekir."
    ],
    note: "Popol Vuh'un yaratılış anlatısında önceki denemelerden sonra insanlar mısırdan meydana getirilir.",
    sources: [
      { label: "Encyclopaedia Britannica — Popol Vuh", url: "https://www.britannica.com/topic/Popol-Vuh" },
    ],
  },
  {
    id: "picatrix",
    title: "Picatrix (Ghayat al-Hakim)",
    period: "10-11. yüzyıl (Arapça) · Endülüs",
    tag: "Majik El Yazması",
    summary: "Arapça astroloji ve tılsım metinlerinin Orta Çağ Latin dünyasına aktarımında etkili bir derleme.",
    facts: [
      "Orijinal adı 'Ghayat al-Hakim' (Bilgenin Hedefi) olan Arapça bir eserdir.",
      "Kastilya Kralı X. Alfonso tarafından 1256'da Latinceye çevrilmiştir.",
      "Gezegenlerin enerjilerini yeryüzündeki maddelere çekme sanatını anlatır.",
    ],
    fullArticle: [
      "Ghayat al-Hakim (Bilgenin Amacı), Avrupa'da Picatrix adıyla bilinen Arapça bir astroloji ve tılsım derlemesidir. Eserin yazarı kesin olarak belirlenmemiştir; onu Endülüslü bilgin Maslama el-Mecriti'ye bağlayan gelenek tartışmalıdır. Metin genellikle 10. veya 11. yüzyıl İslam dünyasının ilmî ve okült yazını içinde değerlendirilir.",
      "Kitap, göksel hareketlerin ve yeryüzündeki maddelerin ilişkisini dönemin astrolojik çerçevesi içinde ele alır. Bölümlerde gezegenlere ilişkin tasvirler, tılsım yapımına dair talimatlar, maddeler ve ritüeller bulunur. Bu içerik, modern anlamda bilimsel olarak doğrulanmış bir enerji aktarımı tarif etmez; dönemin doğa felsefesi ve astrolojik düşüncesini yansıtır.",
      "Eser 13. yüzyılda Kastilya sarayındaki çeviri faaliyetleri sırasında Latinceye aktarıldı; Latince çevirinin 1256'da tamamlandığı kabul edilir. Böylece Arapça bilim ve felsefe metinlerinin Avrupa'daki dolaşımına katıldı. Metin, yalnızca büyü başlığıyla değil, ortaçağ astrolojisi, çeviri tarihi ve kültürler arası bilgi aktarımı bağlamında da incelenir.",
      "Picatrix etrafındaki popüler anlatılar, onu Lovecraft'ın kurgusal Necronomicon'una doğrudan kaynak veya Kilise tarafından tek bir kararla yasaklanmış kitap gibi sunabilir. Bu iddialar için sağlam tarihsel kanıt gösterilmez. Daha güvenilir yaklaşım, metnin nüshalarını, çeviri tarihini ve kendi dönemindeki kavramları inceleyerek, sonraki okült yorumları ayrı bir katman olarak değerlendirmektir."
    ],
    note: "“Kitab el-Azif” H. P. Lovecraft'ın kurgusal Necronomicon'unda kullanılan addır; Picatrix'in diğer adı değildir.",
    sources: [
      { label: "Warburg Institute — Picatrix Resources", url: "https://warburg.sas.ac.uk/research/research-projects/picatrix" },
    ],
  },
  {
    id: "emerald-tablet",
    title: "Zümrüt Tablet",
    period: "Arapça simya yazınından Latince Orta Çağ geleneğine",
    tag: "Hermetik metin",
    summary: "Hermes Trismegistos'a atfedilen kısa simya metni; bilinen aktarım tarihi, efsanevi köken iddialarından ayrılmalı.",
    facts: [
      "Metin, antik Mısır'dan kalma bir fiziksel tablet olarak günümüze ulaşmamıştır.",
      "Latince çevirileri Orta Çağ'da Avrupa simya metinleri arasında dolaşıma girdi.",
      "Hermes Trismegistos'a atfedilir.",
    ],
    fullArticle: [
      "Tabula Smaragdina, Hermes Trismegistos'a atfedilen kısa bir simya metnidir. Efsanevi anlatılarda zümrüt levha üzerine kazınmış olarak sunulsa da, antik Mısır'dan kalma fiziksel bir tablet bilinmemektedir. Metnin en eski bilinen tanıkları Arapça simya yazınında yer alır; Orta Çağ'da Latince çevirileriyle Avrupa'da dolaşıma girmiştir.",
      "Metnin farklı dillerdeki nüshaları sözcük seçimi ve cümle sayısı bakımından değişir. Bu nedenle onu her nüshada aynı olan belirli sayıda cümleye veya tek bir felsefi sisteme indirgememek gerekir. 'Yukarıdaki aşağıdakine benzer' biçiminde tanınan ifade, sonraki Hermetik gelenekte mikrokozmos ve makrokozmos arasındaki benzerliği açıklamak için sıkça yorumlanmıştır.",
      "Tablet; Güneş, Ay, rüzgâr ve ateş gibi imgelerle bir dönüşüm sürecini anlatır. Simyacılar bu dili kendi dönemlerinin madde anlayışı içinde yorumladılar. Metin doğrudan modern kimyanın bir el kitabı değildir ve metalleri altına çevirme ya da ölümsüzlük iksiri için doğrulanmış bir yöntem sunmaz.",
      "Zümrüt Tablet'in Avrupa düşünce tarihindeki etkisi, kısa metnin çok sayıda yorum üretmesinden kaynaklanır. Isaac Newton'un el yazmaları arasında metnin İngilizce çevirisi de bulunur; bu, Newton'un simya metinlerine ilgisini gösterir, ancak tabletin bilimsel bir kuramı kanıtladığı anlamına gelmez. Efsanevi köken anlatıları ile yazılı aktarımın izlenebilen tarihi ayrı tutulmalıdır."
    ],
    note: "“Yukarıdaki aşağıdakine benzer” şeklinde bilinen özdeyiş, metnin sonraki Hermetik yorumlarında merkezi bir ilkeye dönüştü.",
    sources: [
      { label: "Encyclopaedia Britannica — Emerald Tablet", url: "https://www.britannica.com/topic/Emerald-Tablet" },
    ],
  },
  {
    id: "sibylline",
    title: "Sibylline Kehanetleri",
    period: "Antik Roma ve geç antik dönem",
    tag: "Kehanet geleneği",
    summary: "Roma'nın devlet kaderini belirleyen Sibylline Kitapları ile daha sonraki külliyatların hikayesi.",
    facts: [
      "Roma'da devletçe danışılan Sibylline Kitapları, geleneksel olarak Cumae Sibyl'iyle ilişkilendirilir.",
      "MÖ 83'teki yangında yok olduğu anlatılır.",
      "Yunanca Sibylline Oracles ise Yahudi ve Hristiyan unsurları içeren bir külliyattır.",
    ],
    fullArticle: [
      "Roma'nın Sibylline Kitapları, devletin kriz ve dinî kararlarında başvurduğu kehanet koleksiyonuydu. Kuruluşlarına ilişkin Tarquinius Superbus'a dokuz kitap sunan Sibyl efsanesi, koleksiyonun kökenini anlatan antik bir gelenektir; tarihsel olarak doğrulanmış bir satış tutanağı değildir. Kitapların korunması ve danışılması rahipler kurulunun gözetimindeydi.",
      "Koleksiyonun işlevi, çoğu anlatıda geleceği ayrıntılı biçimde haber vermekten çok, olağanüstü olaylar karşısında hangi dinî uygulamaların yapılacağına ilişkin yönlendirme sağlamaktı. Roma makamları, savaş, salgın veya alametler karşısında kitaplara danışabiliyordu. Bununla birlikte, her belirli tarihsel krizde ne okunduğunu ve alınan kararın doğrudan bu kitaplardan kaynaklandığını söylemek için ayrı kanıt gerekir.",
      "Capitol'deki yangında koleksiyonun MÖ 83'te yok olduğu aktarılır. Ardından Roma yönetimi İtalya ve çevresinden başka kehanet metinleri toplatarak yeni bir derleme oluşturdu. Bu süreç, kayıp ilk koleksiyonun aynen yeniden üretildiği anlamına gelmez. Devlet koleksiyonunun sonraki tarihi ile bugün 'Sibylline Oracles' adıyla bilinen Yunanca şiir külliyatı birbirinden ayrılmalıdır.",
      "Yunanca Sibylline Oracles, farklı dönemlerde yazılmış Yahudi ve Hristiyan unsurlu şiirleri bir araya getirir; Roma'nın devlet arşivindeki kitapların kopyası değildir. Hristiyan yazarlar Sibyl figürlerini zaman zaman peygamberlikle ilişkilendirmiş, Rönesans sanatında da kullanmıştır. Aynı adın farklı metin ve geleneklere uygulanması, bu konudaki popüler karışıklıkların başlıca nedenidir."
    ],
    note: "Roma'nın devletçe saklanan Sibylline Kitapları ile sonraki Yunanca Sibylline Oracles aynı külliyat değildir.",
    sources: [
      { label: "Encyclopaedia Britannica — Sibylline Books", url: "https://www.britannica.com/topic/Sibylline-Books" },
    ],
  },
  {
    id: "ripley-scroll",
    title: "Ripley Scroll",
    period: "15.–17. yüzyıl · İngiliz simya geleneği",
    tag: "Simyasal parşömen",
    summary: "Renkli alegorik imgeler ve kısa metinlerle maddenin dönüşümünü anlatan, farklı nüshalarda korunmuş simya parşömeni.",
    facts: [
      "Nüshalar İngiltere'deki çeşitli kütüphanelerde korunur; en eski örnekler 15. yüzyılın sonlarına ait olabilir.",
      "Metinler ve imgeler, simyacı George Ripley'ye atfedilen gelenek içinde dolaşır.",
      "Kopyalar birbirinden küçük ayrıntılarla farklılaşır; tek bir standart nüsha yoktur.",
    ],
    fullArticle: [
      "Ripley Scroll, 15. yüzyılın sonlarından 17. yüzyıla uzanan dönemde kopyalanmış simyasal parşömenlerdir. Adını İngiliz simyacı George Ripley'den alır; ancak günümüze gelen nüshaların tümünü Ripley'nin elinden çıktığına dair kanıt yoktur.",
      "Görsellerde başlangıç maddesinden altına uzanan dönüşümün alegorik aşamaları; hayvanlar, güneş-ay sembolleri, yılanlar, fırınlar ve insan figürleriyle temsil edilir. Temsil biçimleri nüshalarda değişir.",
      "Ripley'nin yazılarında simya hem maddi dönüşüm hem ruhsal olgunlaşma anlamlarında yorumlanmıştır. Parşömenler, metinleri görselleştiren bir araç olarak kullanılmış olabilir; altın yapma işinin başarıyla uygulanmış olduğunu kanıtlamaz.",
      "British Library, Science Museum ve farklı özel koleksiyonlarda korunmuş nüshalar birbirlerine benzer fakat ayrıntı bakımından farklıdır. Bu farklar, kopyalama geleneğinin sabit bir kitabı değil, yeniden üretilen bir görsel diziyi gösterir.",
      "Modern okültizmde Ripley Scroll gizli bir şifre veya evrenin tüm sırrını açan harita olarak sunulabilir. Gerçek tarihsel kayıt, rulo türünün simya el kitaplarının görsel geleneği içinde yer aldığını gösterir.",
      "Ruloların maddi koruması; pigmentler, mürekkep ve bağlama biçimi üzerinden üretim atölyesi ve tarihlendirme hakkında ipuçları verir.",
      "Ripley Scroll'un çağdaş çekiciliği, renkli simgesel anlatımdan ve gizemli bir bilginin aktarımı fikrinden gelir. Belgeyi tarihsel bağlamında okumak, modern yorumlarla erken modern simya pratiklerini ayırmayı sağlar.",
    ],
    note: "Rulo, simya geleneğinin görsel bir anlatısıdır; altın üretimi veya gizli evrensel şifre için doğrulanmış kanıt değildir.",
    sources: [
      { label: "British Library — Collections", url: "https://www.bl.uk/" },
      { label: "Science Museum Group — Alchemy Collection", url: "https://collection.sciencemuseumgroup.org.uk/" },
    ],
  },
  {
    id: "dresden-codex",
    title: "Dresden Codex",
    period: "11.–12. yüzyıl · Maya",
    tag: "Maya kodeksi",
    summary: "Maya takvimleri, gök olayları ve ritüellerini gösteren, günümüze ulaşan en kapsamlı Maya el yazmalarından biri.",
    facts: [
      "Dresden Kütüphanesi'nde saklanır ve yaklaşık 74 sayfadan oluşan katlanır bir kodekstir.",
      "Venüs döngüsü, tutulmalar, mevsimler ve ritüel takvimleri hakkında ayrıntılı kayıtlar içerir.",
      "Maya hiyeroglifleri ve renkli figürler, çalışma için karşılıklı olarak incelenmelidir.",
    ],
    fullArticle: [
      "Dresden Codex, günümüze ulaşan Maya kodekslerinin en kapsamlı örneklerinden biridir. Katlanır ekran biçimindeki parşömen, Dresden Devlet Sanat Koleksiyonları'nda korunur.",
      "Kodeks; 260 günlük ritüel takvimi Tzolk'in, 365 günlük Haab takvimi, Venüs'ün görünürlük döngüsü ve tutulma olasılıkları gibi konuları ele alır.",
      "Venüs tabloları gezegenin görünürlük ve kayboluş dönemlerini belirli zaman aralıklarıyla kaydeder. Tutulma tabloları da ay ve güneş hareketlerini tahmin etmeye yönelik hesaplara işaret eder.",
      "Eserin farklı bölümleri tanrılar, ritüel törenler, hava ve tarım ile ilgili olayları gösterir. İmgeler, yazıyla birlikte okunmalı; tek bir figürün anlamı sayfanın takvim dizisinden ayrılarak belirlenmemelidir.",
      "Dresden Codex'in Avrupa'daki tarihi, 18. yüzyılın başlarında Dresden'e gelmesiyle görünür olur. 1945'te Dresden'in bombalanması sırasında hasar görmüş; sonraki koruma çalışmalarıyla korunmuştur.",
      "Kodeksin Maya takvimleri ve hiyeroglifleri, 20. yüzyılda J. Eric S. Thompson gibi araştırmacılar tarafından kataloglanarak karşılaştırma zemini oluşturdu.",
      "Popüler anlatılarda Dresden Codex sıkça Dünya'nın sonunu anlatan bir kitap olarak sunulur. 2012'nin sona ermesi iddiası Maya uzun sayım takviminin yanlış yorumlarına dayanır.",
      "Yazma, Maya gökbilimi, ritüeli ve zaman kavramına dair birincil kanıt sunar. İçeriği, takvimlerin birbirini nasıl tamamladığı ve hiyerogliflerin bağlamı birlikte incelenerek anlaşılmalıdır.",
    ],
    note: "Dresden Codex bir kıyamet kitabı değildir; takvim, gök olayları ve ritüel kayıtlarını içeren Maya kodeksidir.",
    sources: [
      { label: "Sächsische Landesbibliothek — Dresden Codex", url: "https://digital.slub-dresden.de/werkansicht/dlf/425774/1" },
      { label: "World Digital Library — Dresden Codex", url: "https://www.wdl.org/en/item/11621/" },
    ],
  },
  {
    id: "bower-manuscript",
    title: "Bower Manuscript",
    period: "5.–6. yüzyıl · Kuzey Hindistan",
    tag: "Budist el yazması",
    summary: "Buddhist Sanskrit'te tıp, büyü ve gündelik yaşam metinlerini bir araya getiren erken parşömen parçaları.",
    facts: [
      "Kuzey Hindistan'da 1890'da bulunmuş; günümüzde British Library'de korunur.",
      "Huş ağacı kabuğundan yapılmış yapraklar üzerine Brahmi yazısıyla yazılmıştır.",
      "Tıp reçeteleri, büyü metinleri ve çeşitli anlatılar birlikte bulunur.",
    ],
    fullArticle: [
      "Bower Manuscript, 1890'da Kuzey Hindistan'ın Kucha yakınlarındaki bir yerde bulunan, 5. veya 6. yüzyıla tarihlenen bir el yazmasıdır. Adını buluntuya ilişkin raporları yayımlayan Hamilton Bower'dan alır.",
      "Koleksiyonda tıbbi reçeteler, hastalıklar, bitkisel ilaçlar ve bedenin işleyişine dair öğretiler bulunur. Aynı zamanda büyü ve koruyucu formüller, Budist öğretiler ve farklı anlatılar da yer alır.",
      "Bower Manuscript'in tıbbi bölümleri, antik Güney Asya'da hekimlik bilgisinin nasıl aktarıldığına dair önemli kanıt sunar. İçerik modern tıbbi doğruluk ölçütleriyle değerlendirilmemeli.",
      "Metinlerdeki büyüsel formüller, tıp ve dini uygulamanın ayrışmadığı bir bağlama işaret eder. Dönemin hekimleri ve rahipleri hastalıkların fiziksel nedenlerini kutsal koruma ve ritüellerle birlikte ele alabilirdi.",
      "El yazmasının dili Budist Sanskritçe olarak nitelendirilir; metinler farklı yazım ve dil katmanları içerir. Farklı parçaların yazım tarihi ve yaprakların sıralanışı araştırmacılar için önemli sorunlardır.",
      "Buluntu bağlamı, yazma yapraklarının bir mezar veya saklama yeriyle ilişkili olup olmadığı konusunda tartışmalar taşır. 1890'daki keşif anlatıları modern arkeolojik kazı standartlarına göre kaydedilmedi.",
      "Bower Manuscript, Çinistan ve Orta Asya'yla ilişkili erken dönem Sanskritçe metinleriyle karşılaştırıldığında Budist ve tıbbi geleneğin geniş coğrafyada nasıl dolaştığını gösterir.",
      "Yazma gizemli bir 'kayıp tıp' kitabı olarak sunulmamalıdır. Elinde kalan parçalar, tıbbi bilgi ve dini-büyüsel uygulamaların birlikte bulunduğu tarihsel bir koleksiyondur.",
    ],
    note: "Bower Manuscript, tıp, büyü ve Budist metinlerin aynı koleksiyonda bulunduğu erken dönem bir yazmadır.",
    sources: [
      { label: "British Library — Bower Manuscript", url: "https://www.bl.uk/collection-items/bower-manuscript" },
      { label: "British Library — Collections", url: "https://www.bl.uk/" },
    ],
  },
  {
    id: "madrid-codex",
    title: "Madrid Codex",
    period: "Yaklaşık 15. yüzyıl · Maya",
    tag: "Tro-Cortesianus",
    summary: "Takvim, ritüel, tarım ve gök olaylarını içeren, Maya kodekslerinden en uzun olanı.",
    facts: [
      "Madrid'deki Amerika Müzesi'nde korunur ve iki ayrı bölümün bir araya gelmesiyle oluşmuş olabilir.",
      "Maya takvimleri, ritüelleri, tarım ve ticaret konularını ele alır.",
      "Kırmızı ve siyah mürekkeplerle çizilmiş renkli figürler içerir.",
    ],
    fullArticle: [
      "Madrid Codex, Tro-Cortesianus adıyla da bilinen Maya el yazmasıdır. Madrid'deki Amerika Müzesi'nde korunur ve Maya kodeksleri arasında en uzun olanıdır.",
      "Kodeks, takvimler, ritüeller, tarım, ticaret, gök olayları ve tanrılarla ilgili bölümler içerir. 260 günlük ritüel takvimi ile 365 günlük güneş takvimini bir araya getiren diziler belirli günlerin ritüel anlamlarını gösterir.",
      "Ritüel bölümlerde rahipler, tanrılar ve sunu nesneleri gösterilir. Bazı sayfalarda bal arısı, yağmur, tarım ve ava ilişkin işaretler yer alır.",
      "Koleksiyonun iki bölümünün birleşme biçimi, kodeksin zaman içinde yeniden düzenlendiğini düşündürür. Sayfa sıralaması ve kodlama, tüm bölümlerin tek bir amaçla yazılmış olduğunu kanıtlamaz.",
      "Madrid Codex'in Avrupa'daki tarihsel yolu, 1866'da Madrid'deki bir koleksiyondan bulunmasıyla izlenir. Provenansın erken aşamaları eksik olduğundan, Kolomb öncesi Maya dünyasından Avrupa'ya gelişini kesin biçimde anlatmak güçtür.",
      "Kodeksin resimleri, 15. yüzyıl Maya sanatının son dönemine ait özellikler taşır. Renkli figürler, takvim işaretleri ve tanrı tasvirleri diğer Maya kodeksleriyle karşılaştırılarak çözülür.",
      "Popüler kaynaklarda Madrid Codex'in gizli bir kâhinlik kitabı olduğu söylense de, eserin gerçek içeriği takvim ve ritüel kayıtlarıyla daha iyi açıklanır.",
      "Kodeks, Maya yazısı ve ikonografisinin çözülmesine katkı sağlar. Değeri, gizemli bir şifreyi çözmesi değil, Kolomb öncesi Maya toplumunun ritüel ve takvimsel dünyasına tanıklık sunmasındadır.",
    ],
    note: "Madrid Codex, takvim ve ritüel kayıtlarının yanı sıra tarım ve ticaret konularını içeren bir Maya kodeksidir.",
    sources: [
      { label: "Museo de América — Códice Tro-Cortesianus", url: "https://museodeamerica.mcu.es/" },
      { label: "World Digital Library — Madrid Codex", url: "https://www.wdl.org/en/item/11622/" },
    ],
  },
];

function caesarCipher(text: string, shift: number) {
  return text.replace(/[a-z]/gi, (character) => {
    const base = character >= "a" && character <= "z" ? 97 : 65;
    return String.fromCharCode(((character.charCodeAt(0) - base + shift) % 26) + base);
  });
}

export function DarkLibraryScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [selectedId, setSelectedId] = useState(manuscripts[0].id);
  const [phrase, setPhrase] = useState("MEMENTO MORI");
  const [shift, setShift] = useState(3);
  const [showNote, setShowNote] = useState(false);
  const selected = manuscripts.find((item) => item.id === selectedId) ?? manuscripts[0];

  function chooseItem(item: Manuscript) {
    setSelectedId(item.id);
    setShowNote(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="library-view" aria-label={t("Karanlık Kütüphane")}>
      <header className="discovery-heading">
        <p className="archive-kicker">{t("EL YAZMALARI · METİNLER · AKTARIM")}</p>
        <h1>{t("Karanlık Kütüphane")}</h1>
        <p>{t("Gizemli metinleri efsaneden değil, elde kalan nüsha ve kaynaklardan oku.")}</p>
      </header>
      <div className="library-layout">
        <nav className="library-shelf" aria-label={t("Kütüphane eserleri")}>
          {manuscripts.map((item, index) => (
            <button
              key={item.id}
              className={`library-shelf-item ${selectedId === item.id ? "selected" : ""}`}
              onClick={() => chooseItem(item)}
              aria-current={selectedId === item.id ? "page" : undefined}
            >
              <span className="library-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="library-shelf-copy"><strong>{t(item.title)}</strong><small>{t(item.period)}</small></span>
            </button>
          ))}
        </nav>
        <article className="library-reading" aria-live="polite">
          <div className="library-cover">
            <span className="library-cover-mark" aria-hidden="true">⌘</span>
            <span>{t(selected.tag)}</span>
            <small>{t(selected.period)}</small>
          </div>
          <p className="archive-kicker">{t(selected.tag)}</p>
          <h2>{t(selected.title)}</h2>
          <p className="library-summary">{t(selected.summary)}</p>
          
          <div className="library-article-content">
            {selected.fullArticle.map((para, i) => (
              <p key={i} className="library-para">{t(para)}</p>
            ))}
          </div>

          <div className="library-quick-facts">
            <h3>{t("Hızlı Bilgiler")}</h3>
            <ol className="library-facts">
              {selected.facts.map((fact, index) => <li key={`${selected.id}-${index}`}>{t(fact)}</li>)}
            </ol>
          </div>

          <button className="library-note-toggle" onClick={() => setShowNote((open) => !open)} aria-expanded={showNote}>
            {showNote ? t("Notu gizle") : t("Arşiv notunu aç")}
          </button>
          {showNote && <p className="archive-note" role="note">{t(selected.note)}</p>}
          <ul className="trace-sources">
            {selected.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{t(source.label)} ↗</a></li>)}
          </ul>

          <CommentSection contentId={`library-${selected.id}`} />
        </article>
      </div>
      <section className="cipher-lab" aria-labelledby="cipher-title">
        <div>
          <p className="archive-kicker">{t("KÜÇÜK ŞİFRE LABORATUVARI")}</p>
          <h2 id="cipher-title">{t("Sezar kaydırması")}</h2>
          <p>{t("Bu, klasik harf kaydırmasını gösteren bir örnektir; Voynich yazısını veya başka bir tarihî metni çözmez.")}</p>
        </div>
        <div className="cipher-controls">
          <label htmlFor="cipher-input">{t("Deneme metni")}</label>
          <input id="cipher-input" value={phrase} onChange={(event) => setPhrase(event.target.value)} maxLength={60} />
          <label htmlFor="cipher-shift">{t("Kaydırma")}: {shift}</label>
          <input id="cipher-shift" type="range" min="1" max="25" value={shift} onChange={(event) => setShift(Number(event.target.value))} />
          <output htmlFor="cipher-input cipher-shift">{caesarCipher(phrase, shift)}</output>
        </div>
      </section>
    </section>
  );
}
