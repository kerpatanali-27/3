"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { MessageSquare, Trash2 } from "lucide-react";
import { localize, useLanguage } from "@/app/i18n";

type Comment = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
};

interface CommentSectionProps {
  contentId: string;
}

const AUTHOR_LIMIT = 60;
const COMMENT_LIMIT = 1200;

function isComment(value: unknown): value is Comment {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string"
    && typeof item.author === "string"
    && typeof item.text === "string"
    && typeof item.timestamp === "string";
}

export function CommentSection({ contentId }: CommentSectionProps) {
  const { language } = useLanguage();
  const t = useCallback((text: string) => localize(language, text), [language]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [loadedFor, setLoadedFor] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const storageKey = `comments-${contentId}`;
  const ready = loadedFor === contentId && !error;

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        const parsed: unknown = saved ? JSON.parse(saved) : [];
        if (!Array.isArray(parsed) || !parsed.every(isComment)) {
          throw new Error("Stored comments have an invalid format.");
        }
        if (active) {
          setComments(parsed);
          setLoadedFor(contentId);
          setError("");
        }
      } catch {
        if (active) {
          setLoadedFor(contentId);
          setError(t("Yorumlar bu tarayıcıdan okunamadı. Mevcut kayıt değiştirilmedi."));
        }
      }
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [contentId, retry, storageKey, t]);

  function persist(next: Comment[]) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setComments(next);
      setError("");
    } catch {
      setError(t("Yorum kaydedilemedi. Tarayıcı depolama alanını kontrol edip yeniden deneyin."));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedText = text.trim();
    if (!ready || !trimmedAuthor || !trimmedText) return;

    const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    persist([
      {
        id,
        author: trimmedAuthor.slice(0, AUTHOR_LIMIT),
        text: trimmedText.slice(0, COMMENT_LIMIT),
        timestamp: new Date().toLocaleString(language === "tr" ? "tr-TR" : "en-US"),
      },
      ...comments,
    ]);
    setAuthor("");
    setText("");
  }

  function deleteComment(id: string) {
    if (!ready) return;
    persist(comments.filter((comment) => comment.id !== id));
  }

  return (
    <section className="comment-section" aria-label={t("Okur notları ve yorumlar")}>
      <div className="comment-header">
        <MessageSquare size={18} className="gold-icon" aria-hidden="true" />
        <h3>{t("Okur Notları ve Yorumlar")}</h3>
      </div>
      <p className="comment-storage-note">{t("Yorumlar yalnızca bu tarayıcıda saklanır.")}</p>

      {error && (
        <div className="comment-error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={() => setRetry((value) => value + 1)}>{t("Yeniden dene")}</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="comment-form">
        <label className="visually-hidden" htmlFor={`comment-author-${contentId}`}>{t("Mahlas (isim)")}</label>
        <input
          id={`comment-author-${contentId}`}
          type="text"
          placeholder={t("Mahlas (İsim)")}
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          maxLength={AUTHOR_LIMIT}
          required
          disabled={!ready}
        />
        <label className="visually-hidden" htmlFor={`comment-text-${contentId}`}>{t("Yorumunuz")}</label>
        <textarea
          id={`comment-text-${contentId}`}
          placeholder={t("Düşüncelerinizi buraya not edin...")}
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={COMMENT_LIMIT}
          required
          rows={3}
          disabled={!ready}
        />
        <button type="submit" className="gold-button" disabled={!ready}>{t("Gönder")}</button>
      </form>

      <div className="comments-list" aria-live="polite">
        {!ready ? (
          !error && <p className="no-comments" role="status">{t("Yorumlar yükleniyor...")}</p>
        ) : comments.length === 0 ? (
          <p className="no-comments">{t("Henüz yorum yapılmamış. İlk notu siz düşün.")}</p>
        ) : (
          comments.map((comment) => (
            <article key={comment.id} className="comment-item">
              <div className="comment-meta">
                <span className="comment-author">{comment.author}</span>
                <span className="comment-date">{comment.timestamp}</span>
                <button
                  type="button"
                  onClick={() => deleteComment(comment.id)}
                  className="delete-comment"
                  aria-label={`${comment.author} ${t("adlı kişinin yorumunu sil")}`}
                  title={t("Yorumu sil")}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
              <p className="comment-text">{comment.text}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
