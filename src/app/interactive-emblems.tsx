"use client";

import { useState, type ReactNode } from "react";
import { localize, useLanguage } from "./i18n";

type InteractiveEmblem = {
  id: string;
  name: string;
  period: string;
  record: string;
  interpretation: string;
  visual: ReactNode;
};

const interactiveEmblems: InteractiveEmblem[] = [
  {
    id: "ouroboros",
    name: "Ouroboros",
    period: "Antik Mısır · Helenistik dönem",
    record: "Kendi kuyruğunu ısıran yılan ya da ejderha motifi, Mısır cenaze sanatında ve sonraki Helenistik-simyasal metinlerde görülür.",
    interpretation: "Döngü, yenilenme ve bütünlük gibi anlamlar zaman içinde birikmiştir. Tek bir evrensel anlamın değişmeden aktarıldığı varsayımı tarihsel kanıtlarla desteklenmez.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="110" cy="110" r="67" fill="none" stroke="currentColor" strokeWidth="7" strokeDasharray="280 18" />
        <path d="M176 104l20-13-4 22z" fill="currentColor" />
        <circle cx="110" cy="110" r="21" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "vesica",
    name: "Vesica Piscis",
    period: "Antik geometri · Orta Çağ sanat",
    record: "Eş yarıçaplı iki dairenin kesişimiyle oluşan mercek biçimidir. Orta Çağ Hristiyan sanatında mandorla içinde kullanılmıştır.",
    interpretation: "Geometrik olarak tanımlanabilir bir biçimdir. Kutsal oran veya gizli bir öğretiyi tek başına kanıtlamaz; anlamı sanatın bağlamına göre değişir.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="86" cy="110" r="57" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="134" cy="110" r="57" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M110 60c20 25 20 75 0 100-20-25-20-75 0-100z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "hexagram",
    name: "Süleyman'ın Mührü",
    period: "Orta Çağ · Erken modern dönem",
    record: "İç içe geçmiş üçgenlerden oluşan heksagram, farklı dinî ve kültürel geleneklerde bezeme ve tılsım biçimi olarak kullanılmıştır.",
    interpretation: "Heksagramın Süleyman'a atfedilmesi ve Davud Yıldızı adıyla kullanılması tarih boyunca farklılaşmıştır. Her örnek aynı anlamda okunamaz.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <path d="M110 26l82 145H28zM110 194 28 49h164z" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="110" cy="110" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: "templar",
    name: "Tapınakçı Mührü",
    period: "12.–14. yüzyıl",
    record: "Tapınak Şövalyeleri'nin mühürlerinde tek bir ata binen iki şövalye figürü ve 'Sigillum Militum Xpisti' yazısı bulunur.",
    interpretation: "Yoksulluk, kardeşlik veya tarikatın ortak hedefi gibi yorumlar yapılmıştır. Mührün kesin tek anlamını belgeleyen doğrudan açıklama yoktur.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="110" cy="110" r="78" fill="none" stroke="currentColor" strokeWidth="5" />
        <path d="M54 133c24-46 84-51 113-8l-20 23H73z" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="89" cy="91" r="13" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="121" cy="91" r="13" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M66 171h92" stroke="currentColor" strokeWidth="5" />
      </svg>
    ),
  },
  {
    id: "baphomet",
    name: "Baphomet",
    period: "19. yüzyıl · Éliphas Lévi",
    record: "Bugün tanınan keçi başlı figür, Éliphas Lévi'nin 1850'ler sonrası yayımlanan okült eserlerindeki tasvimdir.",
    interpretation: "Lévi figürü zıtlıkların birlikteliği olarak yorumladı. Orta Çağ Tapınakçı yargılamalarındaki Baphomet adıyla aynı görselin kullanıldığı kanıtlanmamıştır.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <path d="M110 33 48 152l62 43 62-43z" fill="none" stroke="currentColor" strokeWidth="5" />
        <path d="M64 66 39 39m117 27 25-27M86 81l24 17 24-17M87 132h46" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="110" cy="66" r="9" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "all-seeing-eye",
    name: "Her Şeyi Gören Göz",
    period: "18. yüzyıl · Hristiyan sanat ve devlet sembolü",
    record: "Üçgen içindeki göz, Hristiyan sanatında ilahi inayeti anlatır. ABD Büyük Mührü'nün arka yüzünde 1782'de kabul edildi.",
    interpretation: "Horus'un Gözü ile doğrudan bir köken bağı kurulamaz. Büyük Mühür'deki tasarım, devletin sürekliliği ve inayet düşüncesiyle ilişkilendirilir.",
    visual: (
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <path d="M110 28 28 176h164z" fill="none" stroke="currentColor" strokeWidth="5" />
        <path d="M54 119q56-55 112 0-56 55-112 0z" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="110" cy="119" r="24" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="110" cy="119" r="8" fill="currentColor" />
      </svg>
    ),
  },
];

export function InteractiveEmblemsScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = interactiveEmblems.find((item) => item.id === selectedId);

  return (
    <section className="interactive-emblems-view" aria-label={t("İnteraktif Amblemler")}>
      <header className="discovery-heading">
        <p className="archive-kicker">{t("SEMBOLLER · MÜHÜRLER · TARİHSEL KAYIT")}</p>
        <h1>{t("İnteraktif Amblemler")}</h1>
        <p>{t("Bir amblem seç; görselini, tarihsel kaydını ve yorumunu aç.")}</p>
      </header>

      <div className="interactive-emblems-layout">
        <nav className="interactive-emblem-list" aria-label={t("Amblem listesi")}>
          {interactiveEmblems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={selectedId === item.id ? "is-selected" : ""}
              onClick={() => setSelectedId(item.id)}
              aria-pressed={selectedId === item.id}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {t(item.name)}
            </button>
          ))}
        </nav>

        <article className="interactive-emblem-detail" aria-live="polite">
          {selected ? (
            <>
              <div className="interactive-emblem-visual">{selected.visual}</div>
              <p className="archive-kicker">{t(selected.period)}</p>
              <h2>{t(selected.name)}</h2>
              <h3>{t("Tarihsel kayıt")}</h3>
              <p>{t(selected.record)}</p>
              <h3>{t("Yorum")}</h3>
              <p>{t(selected.interpretation)}</p>
            </>
          ) : (
            <div className="interactive-emblem-empty">
              <span aria-hidden="true">⌖</span>
              <p>{t("Listeden bir amblem seçin.")}</p>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
