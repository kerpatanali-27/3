"use client";

import { useState } from "react";
import { localize, useLanguage } from "./i18n";

type Trace = {
  id: string;
  title: string;
  x: number;
  y: number;
  place: string;
  sourceNote: string;
  meaning: string;
  sources: { label: string; url: string }[];
};

const traces: Trace[] = [
  {
    id: "blemmyes",
    title: "Başsız insanlar / Blemmyes",
    x: 552,
    y: 331,
    place: "Afrika'nın doğusu ve Kızıldeniz çevresine yerleştirilen klasik coğrafya motifi.",
    sourceNote: "Plinius'un Naturalis Historia'sı ve daha sonraki seyahat/coğrafya metinlerinde başsız, yüz özellikleri göğüste anlatılan halklardan söz edilir. Bu anlatı tarihsel bir topluluğun doğrulanmış tasviri değildir. Piri Reis haritasındaki figür, dönemin metin ve resim geleneği içinde okunmalıdır.",
    meaning: "Harita kenarındaki olağanüstü halk tasvirleri, erken modern coğrafyanın gözlem, eski otorite ve aktarılan söylentileri aynı yüzeyde bir araya getirebildiğini gösterir.",
    sources: [
      { label: "Piri Reis harita kataloğu — Library of Congress", url: "https://www.loc.gov/item/2021667857/" },
      { label: "Plinius, Natural History, Book VII", url: "https://www.perseus.tufts.edu/hopper/text?doc=Plin.+Nat.+7.2" },
    ],
  },
  {
    id: "horned",
    title: "Boynuzlu yaratık anlatıları",
    x: 614,
    y: 270,
    place: "Orta Çağ ve erken modern seyahat yazınındaki uzak diyar tasvirleri.",
    sourceNote: "Boynuzlu ya da insan-dışı özellikleri olan figürler, farklı metinlerde birbirinden ayrı anlatılardır. Tek ve değişmez bir “harita canavarı” türü oldukları söylenemez; belirli bir figürün kimliği, eşlik eden yazı ve kaynağıyla birlikte değerlendirilmelidir.",
    meaning: "Bu işaret, haritalardaki resimlerin yalnızca dekor olmadığını; dönemin okurunun bilinmeyen coğrafyayı nasıl hayal ettiğine dair ipuçları sunduğunu hatırlatır.",
    sources: [
      { label: "Piri Reis harita kataloğu — Library of Congress", url: "https://www.loc.gov/item/2021667857/" },
      { label: "Library of Congress — Map Collections", url: "https://www.loc.gov/maps/" },
    ],
  },
  {
    id: "south",
    title: "Güney kıyısındaki tartışmalı çizgi",
    x: 302,
    y: 442,
    place: "Piri Reis haritasının elde kalan güneybatı kenarı; kıyının kesin coğrafi karşılığı tartışmalıdır.",
    sourceNote: "Haritanın bu bölgesinin Antarktika'nın buzsuz Queen Maud Land kıyısını gösterdiği iddiası kanıtlanmış bir sonuç değildir. Harita parçası eksiktir; kıyı çizimi Güney Amerika'nın devamı, Terra Australis fikri ve dönemin ölçek/projeksiyon sorunlarıyla birlikte ele alınır.",
    meaning: "Bu nokta, haritada gerçekten görülen çizgi ile daha sonra ona yüklenen yorumları birbirinden ayırmak için seçildi.",
    sources: [
      { label: "Piri Reis harita kataloğu — Library of Congress", url: "https://www.loc.gov/item/2021667857/" },
    ],
  },
  {
    id: "islands",
    title: "Atlantik'in hayalî adaları",
    x: 354,
    y: 320,
    place: "Atlantik haritalarında, Avrupa ile Karayipler arasındaki açık deniz kuşağı.",
    sourceNote: "Antillia ve benzeri adalar, Kolomb öncesi Avrupa harita geleneğinde değişen konum ve biçimlerle görülür. Her haritada bulunmazlar; 1513 Piri Reis haritasında belirli bir adayı “kayıp kıta” diye tanımlamadan önce haritanın kendi çizimi ve notu kontrol edilmelidir.",
    meaning: "Adalar, denizcilerin gerçek seyir bilgisi ile kopyalanan harita geleneklerinin nasıl iç içe geçtiğini gösteren bir araştırma başlığıdır.",
    sources: [
      { label: "Piri Reis harita kataloğu — Library of Congress", url: "https://www.loc.gov/item/2021667857/" },
      { label: "Encyclopaedia Britannica — Antillia", url: "https://www.britannica.com/place/Antillia" },
    ],
  },
  {
    id: "gobekli",
    title: "Göbeklitepe'nin akbaba kabartması",
    x: 558,
    y: 260,
    place: "Göbeklitepe, Şanlıurfa; Dikilitaş 43 üzerindeki kabartma ve işaretler.",
    sourceNote: "Göbeklitepe'nin T biçimli taşlarında akbaba dâhil çeşitli hayvan kabartmaları bulunur. Dikilitaş 43, yaygın olarak “Akbaba Taşı” diye anılır; sahnelerin anlamı konusunda yorumlar vardır, ancak tek bir kesin açıklama üzerinde uzlaşma yoktur.",
    meaning: "Kabartma, Çanak Çömleksiz Neolitik toplulukların sembolik taş işçiliğine dair maddi kanıttır; kendi başına belirli bir kehanet ya da astronomi teorisini doğrulamaz.",
    sources: [
      { label: "UNESCO World Heritage Centre — Göbekli Tepe", url: "https://whc.unesco.org/en/list/1572/" },
      { label: "German Archaeological Institute — Göbekli Tepe", url: "https://www.dainst.org/project/89758" },
    ],
  },
  {
    id: "horus",
    title: "Horus'un Gözü / Wadjet",
    x: 527,
    y: 307,
    place: "Eski Mısır ikonografisi; mezar, tapınak ve koruyucu muska bağlamları.",
    sourceNote: "Horus'un Gözü olarak bilinen işaret, koruma ve bütünlenme fikirleriyle ilişkilendirilir. Sol gözün Ay'la, sağ gözün Güneş'le eşleştirilmesi yaygın bir açıklamadır; anlatıların ve dönemlerin farklılıkları nedeniyle bunu her kullanım için değişmez bir kural saymamak gerekir.",
    meaning: "İşaret, mitolojik anlatının yanı sıra koruyucu sembol ve tılsım olarak da kullanılmıştır. Bu yüzden tek bir gizli mesajın şifresi gibi sunulamaz.",
    sources: [
      { label: "The Metropolitan Museum of Art — Eye of Horus", url: "https://www.metmuseum.org/toah/hd/egam/hd_egam.htm" },
    ],
  },
  {
    id: "sea-serpent",
    title: "Deniz canavarı tasvirleri",
    x: 405,
    y: 372,
    place: "Deniz haritalarının açık deniz alanları; belirli konum haritaya göre değişir.",
    sourceNote: "Deniz canavarı resimleri Orta Çağ ve erken modern haritalarda farklı biçimlerde kullanılmıştır. Her tasvir belirli bir gözlem kaydı değildir; bazıları bilinmeyen denizi görsel olarak işaretler, bazıları kopyalanan resim geleneğini sürdürür.",
    meaning: "Bir gravürün anlamını bulmak için haritanın tarihi, üretim amacı, kenar yazıları ve önceki örnekleri birlikte karşılaştırılmalıdır.",
    sources: [
      { label: "Library of Congress — Map Collections", url: "https://www.loc.gov/maps/" },
    ],
  },
  {
    id: "map-note",
    title: "Kaynak notlarının izi",
    x: 501,
    y: 218,
    place: "1513 haritasının Osmanlıca açıklama ve kenar notları.",
    sourceNote: "Piri Reis, haritasını hazırlarken farklı harita ve coğrafya kaynaklarından yararlandığını not eder; Kolomb'la ilişkilendirdiği bir kaynak da bunlar arasındadır. Söz konusu haritaların tümü bugün elimizde değildir, bu nedenle her birini bağımsız olarak doğrulamak mümkün olmaz.",
    meaning: "Haritanın en önemli tarihsel özelliklerinden biri yalnızca neyi çizdiği değil, kartografın bilgi kaynaklarını nasıl kayda geçirdiğidir.",
    sources: [
      { label: "Piri Reis harita kataloğu — Library of Congress", url: "https://www.loc.gov/item/2021667857/" },
    ],
  },
];

export function TracesScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [selectedId, setSelectedId] = useState(traces[0].id);
  const selected = traces.find((trace) => trace.id === selectedId) ?? traces[0];

  function chooseTrace(trace: Trace) {
    setSelectedId(trace.id);
  }

  return (
    <section className="traces-view" aria-label={t("Kadim İzler harita keşfi")}>
      <header className="discovery-heading">
        <p className="archive-kicker">{t("1513 · HARİTALARIN KENARINDA")}</p>
        <h1>{t("Kadim İzler")}</h1>
        <p>{t("Harita, kabartma ve eski metinlerdeki izleri seç; kanıtla efsaneyi birbirinden ayır.")}</p>
      </header>
      <div className="trace-workspace">
        <div className="trace-map-panel">
          <div className="trace-map-meta"><span>{t("ATLANTİK TASVİRİ")}</span><span>{t("08 İZ")}</span></div>
          <svg className="trace-map" viewBox="0 0 840 620" role="group" aria-label={t("Tarihi harita üzerinde seçilebilir sekiz iz")}>
            <defs>
              <pattern id="map-grid" width="38" height="38" patternUnits="userSpaceOnUse">
                <path d="M38 0H0V38" fill="none" stroke="#847345" strokeOpacity=".12" strokeWidth=".7" />
              </pattern>
              <radialGradient id="map-glow">
                <stop offset="0" stopColor="#d4af37" stopOpacity=".14" />
                <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x="18" y="18" width="804" height="584" fill="url(#map-grid)" />
            <ellipse cx="420" cy="310" rx="350" ry="250" fill="url(#map-glow)" stroke="#836d35" strokeOpacity=".65" />
            <g className="map-lines" fill="none" stroke="#987d3f" strokeOpacity=".65">
              <ellipse cx="420" cy="310" rx="270" ry="250" />
              <ellipse cx="420" cy="310" rx="165" ry="250" />
              <path d="M72 310h696M100 210h640M100 410h640M420 60v500" />
              <path d="M100 135Q420 310 740 485M100 485Q420 310 740 135" strokeDasharray="4 8" />
            </g>
            <g className="map-land">
              <path d="M159 128 206 103 250 111 282 138 272 168 293 187 281 211 300 229 274 253 260 290 240 321 223 347 213 380 188 375 175 345 160 323 166 293 144 270 152 238 133 212 142 184 125 158Z" />
              <path d="m295 344 27 9 23 26-9 42-19 38-13 51-20 23-19-20 6-39-15-34 7-41 19-28Z" />
              <path d="m386 126 36-22 49 9 27-16 46 12 28-8 39 22 17 34-28 15-6 28-28 9-7 32-32 10-13 31-37 5-28-21-26 13-27-13-7-32-32-17-10-28Z" />
              <path d="m489 306 34-20 51 9 28 27-11 38-23 23-7 51-27 53-32-10-7-43-25-30 6-35-27-32Z" />
              <path d="m614 410 42-21 56 13 29 30-22 34-53 8-38-21Z" />
            </g>
            <g className="map-labels" aria-hidden="true">
              <text x="169" y="278">{t("AMERİCA")}</text>
              <text x="493" y="275">{t("AFRİCA")}</text>
              <text x="493" y="160">{t("AVRUPA")}</text>
              <text x="326" y="495">{t("TERRA AUSTRALIS?")}</text>
              <text x="90" y="575">{t("PİRİ REİS · 1513")}</text>
            </g>
            <g className="map-compass" aria-hidden="true" transform="translate(714 105)">
              <circle r="34" />
              <path d="M0-29 5-4 0 0-5-4ZM29 0 4 5 0 0 4-5ZM0 29-5 4 0 0 5 4ZM-29 0-4-5 0 0-4 5Z" />
              <circle r="4" />
              <text x="-3" y="-42">N</text>
            </g>
            {traces.map((trace, index) => (
              <g
                key={trace.id}
                className={`trace-marker ${selectedId === trace.id ? "is-selected" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`${index + 1}. ${t("iz")}: ${t(trace.title)}`}
                aria-pressed={selectedId === trace.id}
                onClick={() => chooseTrace(trace)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    chooseTrace(trace);
                  }
                }}
              >
                <circle className="trace-marker-halo" cx={trace.x} cy={trace.y} r="23" />
                <circle className="trace-marker-core" cx={trace.x} cy={trace.y} r="11" />
                <text x={trace.x} y={trace.y + 4}>{index + 1}</text>
              </g>
            ))}
          </svg>
          <p className="trace-map-caption">{t("Şematik keşif görünümü · Noktalar kaynak haritaların ölçekli koordinatları değildir.")}</p>
        </div>
        <article className="trace-detail" aria-live="polite">
          <p className="archive-kicker">{t("İZ")} {String(traces.findIndex((trace) => trace.id === selected.id) + 1).padStart(2, "0")} / 08</p>
          <h2>{t(selected.title)}</h2>
          <h3>{t("Haritadaki yeri")}</h3>
          <p>{t(selected.place)}</p>
          <h3>{t("Tarihsel kaynak")}</h3>
          <p>{t(selected.sourceNote)}</p>
          <h3>{t("Yorum")}</h3>
          <p>{t(selected.meaning)}</p>
          <ul className="trace-sources">
            {selected.sources.map((source) => (
              <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{t(source.label)} ↗</a></li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
