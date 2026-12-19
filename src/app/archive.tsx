"use client";

import { useState, type FormEvent } from "react";
import { archiveArticles } from "@/data/archive";
import { CommentSection } from "@/components/ui/CommentSection";
import { localize, useLanguage } from "./i18n";

export function ArchiveScreen() {
  const { language } = useLanguage();
  const t = (text: string) => localize(language, text);
  const [selectedId, setSelectedId] = useState(archiveArticles[0].id);
  const [showNote, setShowNote] = useState(false);
  const [code, setCode] = useState("");
  const [vaultOpen, setVaultOpen] = useState(false);
  const article = archiveArticles.find((item) => item.id === selectedId) ?? archiveArticles[0];

  function selectArticle(id: string) {
    setSelectedId(id);
    setShowNote(false);
    document.getElementById("archive-reading")?.scrollTo({ top: 0, behavior: "smooth" });
  }

  function unlockVault(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = code.toLowerCase().replace(/[\s-]/g, "");
    setVaultOpen(normalized === "369" || normalized === "1513");
  }

  return (
    <section className="archive-view" aria-label={t("Gizli Arşiv ve Teoriler")}>
      <aside className="archive-topics">
        <p className="archive-kicker">{t("GİZLİ ARŞİV")}</p>
        <h2>{t("İçindekiler")}</h2>
        <nav aria-label={t("Arşiv konuları")}>
          {archiveArticles.map((item, index) => (
            <button
              key={item.id}
              className={selectedId === item.id ? "selected" : ""}
              onClick={() => selectArticle(item.id)}
              aria-current={selectedId === item.id ? "page" : undefined}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {t(item.title)}
            </button>
          ))}
        </nav>
      </aside>

      <div className="archive-reading" id="archive-reading" role="region" aria-label={t("Seçili arşiv makalesi")} tabIndex={-1}>
        <article className="archive-article" aria-live="polite">
          <p className="archive-kicker">{t(article.date)}</p>
          <h1>{t(article.title)}</h1>
          <p className="archive-introduction">{t(article.introduction)}</p>
          <div className="archive-paragraphs">
            {article.paragraphs.map((paragraph, index) => (
              <p key={`${article.id}-${index}`}>{t(paragraph)}</p>
            ))}
          </div>
          <div className="archive-easter-egg">
            <button
              className="archive-symbol"
              onClick={() => setShowNote((open) => !open)}
              aria-expanded={showNote}
              aria-label={`${t(article.title)} ${t("için gizli arşiv notunu")} ${showNote ? t("gizle") : t("göster")}`}
            >
              {article.symbol}
            </button>
            <span>{t("Sembolü incele")}</span>
          </div>
          {showNote && <aside className="archive-note" role="note">{t(article.hiddenNote)}</aside>}
          <section className="archive-sources" aria-labelledby="archive-sources-title">
            <h2 id="archive-sources-title">{t("Kaynaklar")}</h2>
            <ul>
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer">{t(source.label)}<span aria-hidden="true"> ↗</span></a>
                </li>
              ))}
            </ul>
          </section>

          <CommentSection contentId={`archive-${article.id}`} />
        </article>

        <section className="archive-vault" aria-labelledby="archive-vault-title">
          <p className="archive-kicker">{t("SON KAYIT")}</p>
          <h2 id="archive-vault-title">{t("Mühürlü not")}</h2>
          <p>{t("Arşivde saklı son kaydı açmak için bir anahtar dene.")}</p>
          <form onSubmit={unlockVault}>
            <label className="visually-hidden" htmlFor="archive-code">{t("Arşiv anahtarı")}</label>
            <input id="archive-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder={t("Anahtar kodu")} autoComplete="off" />
            <button type="submit">{t("Mührü aç")}</button>
          </form>
          {vaultOpen && (
            <p className="archive-vault-note" role="status">
              {t("Not: Gizemli iddiaları değerlendirirken önce kaynağın tarihini, niteliğini ve doğrulanabilir kanıtını ara.")}
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
