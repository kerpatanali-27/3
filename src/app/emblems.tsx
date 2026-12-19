"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { CommentSection } from "@/components/ui/CommentSection";
import { localize, useLanguage } from "./i18n";

type Emblem = {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  description: string[];
  historicalFact: string;
  sources: { label: string; url: string }[];
  svg: ReactNode;
};

const emblems: Emblem[] = [
  {
    id: "blemmyes",
    title: "Blemmyes · Başsız İnsanlar",
    tagline: "Antik coğrafyadan erken modern haritaya",
    summary: "Göğsünde yüz taşıdığı anlatılan topluluk, klasik ve Orta Çağ coğrafya geleneğinde yer alır.",
    description: [
      "Blemmyes adı, Roma döneminde Mısır'ın güneyindeki bölgelerle ilişkilendirilen gerçek bir topluluğu da, daha sonraki coğrafya ve seyahat anlatılarında başsız tasvir edilen efsanevi insanları da ifade edebilir. Plinius gibi antik yazarların aktardığı olağanüstü halk motifleri, gözlem, söylenti ve edebî geleneğin birbirine karıştığı metinlerdir; bunlar göğüste yüzü olan insanların yaşadığına dair kanıt değildir.",
      "Piri Reis'in 1513 tarihli haritasındaki resimli figürlerin belirli bir efsanevi halkla özdeşleştirilmesi her zaman kesin değildir. Haritanın günümüze kalan parçası ve kenar notları, bu tür motiflerin dönemin coğrafi bilgisinde nasıl dolaştığını araştırmaya izin verir; tek başına figürün Blemmyes olduğunu kanıtlamaz."
    ],
    historicalFact: "Harita üzerindeki figürün kimliği kesin kabul edilmemeli; Blemmyes adı hem tarihsel bir topluluk hem de efsanevi tasvirler için kullanılmıştır.",
    sources: [
      { label: "Library of Congress — Piri Reis harita kataloğu", url: "https://www.loc.gov/item/2021667857/" },
      { label: "Plinius, Natural History, Book VII", url: "https://www.perseus.tufts.edu/hopper/text?doc=Plin.+Nat.+7.2" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <path d="M30 30 L70 30 L80 90 L20 90 Z" />
        <circle cx="40" cy="50" r="4" />
        <circle cx="60" cy="50" r="4" />
        <path d="M45 65 Q50 70 55 65" fill="none" stroke="black" strokeWidth="2" />
      </svg>
    )
  },
  {
    id: "cynocephali",
    title: "Cynocephali · Köpek Başlılar",
    tagline: "Antik anlatı ve Orta Çağ imgelemi",
    summary: "İnsan gövdeli, köpek başlı varlıklar; tarihsel metinlerde görülen bir canavar halkı motifi.",
    description: [
      "Cynocephali, Yunanca 'köpek başlılar' anlamına gelir. Antik coğrafya ve doğa tarihi metinlerinde dünyanın uzak bölgelerinde yaşadığı öne sürülen olağanüstü halklardan biri olarak anlatılır. Orta Çağ haritaları ve seyahat metinleri bu motifi yeniden kullandı; tasvirler, bilinmeyen coğrafyayı tanıdık kategorilerle açıklama çabasının parçasıydı.",
      "Piri Reis'in haritasında belirli bir çizimi Cynocephali diye tanımlamak için açık bir başlık veya sağlam bir kaynak bağı gerekir. Bu nedenle burada motifin uzun tarihini, haritadaki figürlerin kesin kimliğinden ayrı tutuyoruz. Aziz Kristoforos'un bazı Doğu Hristiyan ikonalarında köpek başlı gösterilmesi de farklı bir ikonografik geleneğe aittir ve antik anlatıların doğrudan devamı sayılmamalıdır."
    ],
    historicalFact: "Cynocephali metinsel ve görsel bir motiftir; tarihsel bir insan topluluğu veya haritadaki her hayvan-insan figürünün adı değildir.",
    sources: [
      { label: "Plinius, Natural History, Book VII", url: "https://www.perseus.tufts.edu/hopper/text?doc=Plin.+Nat.+7.2" },
      { label: "Library of Congress — Piri Reis harita kataloğu", url: "https://www.loc.gov/item/2021667857/" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="currentColor">
        <path d="M40 40 L60 40 L70 90 L30 90 Z" />
        <path d="M45 40 L40 20 L50 30 L60 20 L55 40" />
        <circle cx="50" cy="35" r="2" />
      </svg>
    )
  },
  {
    id: "eye-of-providence",
    title: "Her Şeyi Gören Göz",
    tagline: "İlahi inayet ve kamusal sembol",
    summary: "Üçgen içindeki gözün Hristiyan sanatındaki ve ABD Büyük Mührü'ndeki tarihini incele.",
    description: [
      "Her Şeyi Gören Göz veya İlahi İnayet Gözü, Tanrı'nın gözetimini anlatan erken modern Hristiyan sanatında görülen bir simgedir. Görsel benzerlik, onu Antik Mısır'daki Horus'un Gözü ile aynı sembol yapmaz; iki motifin tarihsel kökenlerini doğrudan birbirine bağlayan güvenilir kanıt yoktur.",
      "ABD Büyük Mührü'nün arka yüzündeki tamamlanmamış piramidin üzerindeki göz, 1782'de mühür tasarımının parçası olarak kabul edildi. Piramit ve göz birlikte yeni devletin devamlılığı ve inayet düşüncesini ifade eder. Bu tasarım 1935'ten itibaren ABD'nin bir dolarlık banknotunun arka yüzünde de yer aldı. Sonraki komplo anlatıları, sembolün tarihsel anlamını tek başına kanıtlamaz."
    ],
    historicalFact: "Büyük Mühür'deki göz ABD devlet mührü tasarımına 1782'de girdi; Horus'un Gözü'nden türediği iddiası belgelenmiş değildir.",
    sources: [
      { label: "Great Seal of the United States — Eye", url: "https://www.greatseal.com/symbols/eye.html" },
      { label: "Great Seal of the United States — Dollar bill", url: "https://www.greatseal.com/dollar/hawfdr.html" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50 20 L15 80 L85 80 Z" />
        <circle cx="50" cy="55" r="12" />
        <circle cx="50" cy="55" r="5" fill="currentColor" />
      </svg>
    )
  },
  {
    id: "ouroboros",
    title: "Ouroboros",
    tagline: "Döngü, zaman ve dönüşüm",
    summary: "Kendi kuyruğunu ısıran yılanın farklı kültürlerde değişen anlamları.",
    description: [
      "Ouroboros, kendi kuyruğunu ısırarak halka oluşturan yılan veya ejderha motifidir. Eski Mısır mezar sanatı ve metinlerinde bilinen erken örnekleri vardır; Tutankhamun'un mezarındaki bir cenaze tasvirinde de bu motif görülür. Bu, sembolün ilk kez o mezarda ortaya çıktığı anlamına gelmez.",
      "Yunan ve Helenistik dönemlerden sonraki simya yazınlarına uzanan aktarımında ouroboros; döngü, bütünlük, yenilenme veya maddenin dönüşümü gibi farklı anlamlar kazanmıştır. Bazı simya metinlerinde 'Bir olan her şeydir' anlamındaki Yunanca ifade ile birlikte görülür. Her kültür ve dönemde tek, değişmez bir anlam taşıdığı varsayılmamalıdır."
    ],
    historicalFact: "Ouroboros'un anlamı tarih boyunca değişmiştir; evrensel ve kesintisiz bir sembol sözlüğü gibi okunamaz.",
    sources: [
      { label: "Encyclopaedia Britannica — Ouroboros", url: "https://www.britannica.com/topic/ouroboros" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3">
        <circle cx="50" cy="50" r="35" strokeDasharray="200 20" />
        <path d="M85 50 L90 40 L80 40 Z" fill="currentColor" />
      </svg>
    )
  },
  {
    id: "seal-of-solomon",
    title: "Süleyman'ın Mührü",
    tagline: "Heksagramın çok katmanlı tarihi",
    summary: "İç içe geçmiş üçgenler; farklı dinî ve kültürel geleneklerde kullanılan bir biçim.",
    description: [
      "Heksagram, iki eşkenar üçgenin üst üste gelmesiyle oluşan geometrik şekildir. Bu biçim, tek bir din veya topluluğa ait olmadan farklı dönemlerde bezeme ve tılsım geleneğinde kullanılmıştır. 'Süleyman'ın Mührü' adı, Hz. Süleyman'a atfedilen mühür ve cinler üzerindeki hâkimiyet anlatılarıyla ilişkilidir; bu anlatılar tarihsel bir nesnenin varlığını kanıtlamaz.",
      "Heksagramın Yahudi topluluklarıyla ilişkisi zaman içinde gelişmiş, Davud Yıldızı daha geç dönemde Yahudi kimliğinin belirgin bir simgesi olmuştur. Bu nedenle her tarihsel heksagramı Davud Yıldızı veya Süleyman'ın Mührü diye adlandırmak doğru değildir. İslam sanatında da heksagramlar görülür; kullanımın anlamı, dönemin yazılı ve görsel bağlamına göre değerlendirilmelidir."
    ],
    historicalFact: "Süleyman'ın Mührü ile Davud Yıldızı ilişkili ama tarih boyunca her bağlamda özdeş olmayan adlandırmalardır.",
    sources: [
      { label: "Encyclopaedia Britannica — Star of David", url: "https://www.britannica.com/topic/Star-of-David" },
      { label: "Encyclopaedia Britannica — Seal of Solomon", url: "https://www.britannica.com/topic/Seal-of-Solomon" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50 15 L85 75 L15 75 Z" />
        <path d="M50 85 L15 25 L85 25 Z" />
      </svg>
    )
  },
  {
    id: "vesica-piscis",
    title: "Vesica Piscis",
    tagline: "Geometrik kesişim ve mandorla",
    summary: "Eş yarıçaplı iki dairenin kesişiminden oluşan mercek biçimi.",
    description: [
      "Vesica piscis, eş yarıçaplı iki dairenin merkezleri diğer dairenin çevresi üzerinde olacak biçimde kesişmesiyle ortaya çıkan mercek alanına verilen addır. Geometri açısından tanımlanabilir bir şekildir; tek başına gizli bir tarih öncesi öğretiyi veya belirli bir kutsal oranı kanıtlamaz.",
      "Orta Çağ Hristiyan sanatında badem biçimli mandorla içinde tasvir edilen İsa ve azizler bu şekille görsel olarak ilişkilendirilir. Ancak mandorla her zaman aynı geometrik inşayla çizilmez. Yapılarda ve resimlerde görülen kullanım, sanatçının dönemi ve eserin işlevi bağlamında değerlendirilmelidir."
    ],
    historicalFact: "Vesica piscis bir geometri terimidir; kutsal geometriye yüklenen yorumlar farklı dönemlerin sembolik okumalarıdır.",
    sources: [
      { label: "Encyclopaedia Britannica — Vesica piscis", url: "https://www.britannica.com/topic/vesica-piscis" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="40" cy="50" r="30" />
        <circle cx="60" cy="50" r="30" />
      </svg>
    )
  },
  {
    id: "templar-seal",
    title: "Tapınakçı Mührü",
    tagline: "İki şövalye ve tartışmalı yorumlar",
    summary: "Bir ata binen iki atlı figürü; tarikatın mühürlerinde yer alan tarihsel bir tasvir.",
    description: [
      "Tapınak Şövalyeleri'nin mühürlerinde iki atlı şövalyenin tek at üzerinde gösterildiği örnekler bulunur. Mühür çevresinde 'Sigillum Militum Xpisti' (Mesih'in askerlerinin mührü) ifadesi yer alır. Tasvirin kuruluş dönemindeki yoksulluğu simgelediği yaygın bir açıklamadır, ancak bu anlamı kesinleştiren doğrudan bir açıklama yoktur.",
      "Mührü keşişlik ve savaşçılığın birliği ya da kardeşlik simgesi olarak yorumlamak da mümkündür; bunlar sonraki açıklamalardır, mühürün kendisiyle aynı tür kanıt değildir. Görsel, tarikatın tarihsel kimliği hakkında ipucu verir ama ezoterik öğretilere veya gizli bir dünya düzenine kanıt oluşturmaz."
    ],
    historicalFact: "İki atlı figürünün kesin anlamı bilinmiyor; yoksulluk yorumu geleneksel olsa da doğrudan kanıtlanmış açıklama değildir.",
    sources: [
      { label: "Encyclopaedia Britannica — Knights Templar", url: "https://www.britannica.com/topic/Knights-Templar" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="50" cy="50" r="45" />
        <path d="M30 60 Q50 40 70 60" />
        <circle cx="45" cy="45" r="5" />
        <circle cx="55" cy="45" r="5" />
        <path d="M30 80 L70 80" />
      </svg>
    )
  },
  {
    id: "baphomet",
    title: "Baphomet · Éliphas Lévi",
    tagline: "19. yüzyıl okültizminin bileşik imgesi",
    summary: "Orta Çağ suçlamaları ile modern dönemde tasarlanan keçi başlı figürü ayır.",
    description: [
      "Tapınak Şövalyeleri'nin 14. yüzyıldaki yargılamalarında 'Baphomet' adı bazı itiraf ve suçlamalarda geçti. Bu ifadelerin sorgu koşulları, farklı kayıtlar ve ismin neyi anlattığı nedeniyle araştırmacılar temkinli davranır. Orta Çağ belgeleri, 19. yüzyılda ortaya çıkan keçi başlı çizimin Tapınakçılar tarafından kullanıldığını göstermez.",
      "Bugün popüler kültürde tanınan keçi başlı figür, Fransız okültist Éliphas Lévi'nin 1850'lerde yayımlanan Dogme et rituel de la haute magie eserindeki tasvirle ilişkilidir. Lévi, figürü zıtlıkların birlikteliğini anlatan sembolik bir bileşim olarak yorumladı. Bu, Lévi'nin kendi dönemine ait bir ezoterik okumadır; Antik Çağ'dan değişmeden gelen bir tasvir veya tarihsel Tapınakçı amblemi değildir."
    ],
    historicalFact: "Lévi'nin keçi başlı imgesi 19. yüzyıldandır; Tapınakçı yargılamalarındaki Baphomet adıyla özdeş olduğu kanıtlanmamıştır.",
    sources: [
      { label: "Encyclopaedia Britannica — Baphomet", url: "https://www.britannica.com/topic/Baphomet" },
      { label: "Internet Archive — Dogme et rituel de la haute magie", url: "https://archive.org/search?query=title%3A%22Dogme+et+rituel+de+la+haute+magie%22+AND+creator%3A%22L%C3%A9vi%22" }
    ],
    svg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50 30 L30 60 L50 90 L70 60 Z" />
        <path d="M35 35 L20 20 M65 35 L80 20" />
        <circle cx="50" cy="20" r="5" fill="currentColor" />
      </svg>
    )
  }
];

export function EmblemsScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const selected = emblems.find((emblem) => emblem.id === selectedId);

  function openEmblem(id: string) {
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedId(id);
  }

  function closeModal() {
    setSelectedId(null);
  }

  useEffect(() => {
    if (!selected) return;
    closeButtonRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedId(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [selected]);

  return (
    <section className="emblems-view" aria-label={t("Amblemler ve Figürler")}>
      <header className="discovery-heading">
        <p className="archive-kicker">{t("HARİTALAR · MÜHÜRLER · SİMGELER")}</p>
        <h1>{t("Amblemler & Figürler")}</h1>
        <p>{t("Tarihsel kayıtları, sonraki yorumlardan ayırarak gizemli simgelerin izini sür.")}</p>
      </header>

      <div className="emblems-grid">
        {emblems.map((emblem) => (
          <button
            key={emblem.id}
            type="button"
            className="emblem-card"
            onClick={() => openEmblem(emblem.id)}
            aria-haspopup="dialog"
          >
            <span className="emblem-svg-container" aria-hidden="true">{emblem.svg}</span>
            <h2>{t(emblem.title)}</h2>
            <p>{t(emblem.summary)}</p>
          </button>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}>
          <section
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="emblem-dialog-title"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="close-modal"
              onClick={closeModal}
              aria-label={t("Pencereyi kapat")}
            >
              <X size={24} />
            </button>
            <div className="modal-body">
              <header className="modal-header">
                <span className="emblem-svg-container" aria-hidden="true">{selected.svg}</span>
                <h2 id="emblem-dialog-title">{t(selected.title)}</h2>
                <p className="tagline">{t(selected.tagline)}</p>
              </header>
              <div className="modal-description">
                {selected.description.map((paragraph, index) => (
                  <p key={`${selected.id}-${index}`}>{t(paragraph)}</p>
                ))}
              </div>
              <aside className="modal-info-box">
                <h3>{t("Kaynak notu")}</h3>
                <p>{t(selected.historicalFact)}</p>
              </aside>
              <ul className="trace-sources emblem-sources" aria-label={t("Kaynaklar")}>
                {selected.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">{t(source.label)} ↗</a>
                  </li>
                ))}
              </ul>
              <CommentSection contentId={`emblem-${selected.id}`} />
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
