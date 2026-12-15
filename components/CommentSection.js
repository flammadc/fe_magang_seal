"use client";

/* eslint-disable react-hooks/set-state-in-effect -- localStorage hanya bisa dibaca setelah hidrasi. */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";import SectionHeading from "./SectionHeading";
import { formatDateTime } from "@/lib/format";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

const MAX_LENGTH = 50;
const STORAGE_PREFIX = "beritakini:comments:v1:";
const PAGE_SIZES = [5, 10, 20];

const SEED_COMMENTS = [
  {
    id: "seed-1",
    parentId: null,
    name: "Rizky Pratama",
    text: "Apakah berita ini sudah diverifikasi?",
    date: "2026-12-14T09:15:00+07:00",
    avatar: "/images/avatar-rizky.png",
  },
  {
    id: "seed-2",
    parentId: "seed-1",
    name: "Sari Wulandari",
    text: "Sudah, sumbernya dari media resmi.",
    date: "2026-12-14T10:02:00+07:00",
    avatar: "/images/avatar-sari.png",
  },
];

function CommentItem({ comment, isReply = false, onReply }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <Image
        src={comment.avatar || "/images/avatar-user.png"}
        alt=""
        width={isReply ? 32 : 40}
        height={isReply ? 32 : 40}
        className={`shrink-0 rounded-md object-cover ${
          isReply ? "h-8 w-8" : "h-10 w-10"
        }`}
      />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-semibold uppercase text-ink">{comment.name}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#C7C7C7]" />
          <time dateTime={comment.date} className="text-muted">
            {formatDateTime(comment.date)}
          </time>
        </div>

        <p className={`mt-2 break-words leading-relaxed text-body ${isReply ? "text-[13px]" : "text-sm"}`}>
          {comment.text}
        </p>

        <button
          type="button"
          onClick={() => onReply(comment)}
          className="mt-2 text-xs font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Balas
        </button>
      </div>
    </div>
  );
}

export default function CommentSection({ articleId }) {
  const storageKey = `${STORAGE_PREFIX}${articleId}`;
  const [comments, setComments] = useState(SEED_COMMENTS);
  const [hydrated, setHydrated] = useState(false);
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) setComments(parsed);
      } else {
        setComments(SEED_COMMENTS);
      }
    } catch {
      setComments(SEED_COMMENTS);
    }

    setPage(1);
    setHydrated(true);
  }, [storageKey]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(comments));
    } catch {
      // Storage can be unavailable (private mode or quota); comments still work for this visit.
    }
  }, [comments, hydrated, storageKey]);

  const roots = comments.filter((comment) => !comment.parentId);
  const repliesByParent = new Map();

  comments.forEach((comment) => {
    if (!comment.parentId) return;
    if (!repliesByParent.has(comment.parentId)) {
      repliesByParent.set(comment.parentId, []);
    }
    repliesByParent.get(comment.parentId).push(comment);
  });

  const totalPages = Math.max(1, Math.ceil(roots.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleRoots = roots.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function focusInput() {
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function handleReply(comment) {
    const rootId = comment.parentId ?? comment.id;
    setReplyTo({ rootId, name: comment.name });
    focusInput();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const value = text.trim();
    if (!value) {
      inputRef.current?.focus();
      return;
    }

    const nextComment = {
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `comment-${Date.now()}`,
      parentId: replyTo?.rootId ?? null,
      name: "Anda",
      text: value.slice(0, MAX_LENGTH),
      date: new Date().toISOString(),
      avatar: "/images/avatar-user.png",
    };

    const nextRoots = replyTo
      ? roots.length
      : roots.length + 1;

    setComments((current) => [...current, nextComment]);
    setText("");
    setReplyTo(null);
    setPage(Math.max(1, Math.ceil(nextRoots / pageSize)));
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <section id="komentar" aria-labelledby="komentar-heading" className="mt-16 scroll-mt-28 lg:mt-20">
      <SectionHeading id="komentar-heading" title="Komentar" />

      <div className="mt-8 flex gap-4">
        <Image
          src="/images/avatar-user.png"
          alt=""
          width={56}
          height={56}
          className="hidden h-14 w-14 shrink-0 rounded-md object-cover sm:block"
        />

        <form onSubmit={handleSubmit} className="min-w-0 flex-1">
          {replyTo ? (
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-[#EAF5FF] px-3 py-1 text-xs font-medium text-brand">
                Membalas {replyTo.name}
              </span>
              <button
                type="button"
                onClick={() => setReplyTo(null)}
                className="text-xs text-muted underline-offset-2 hover:text-ink hover:underline"
              >
                Batalkan
              </button>
            </div>
          ) : null}

          <label htmlFor="komentar-input" className="sr-only">
            Tulis komentar
          </label>
          <textarea
            id="komentar-input"
            ref={inputRef}
            rows={4}
            maxLength={MAX_LENGTH}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Apa yang ingin anda tanyakan?"
            className="min-h-[104px] w-full resize-none rounded-lg border border-line bg-white p-4 text-sm leading-relaxed text-ink placeholder:text-[#B3B3B3] focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />

          <p className="mt-1.5 text-right text-xs text-muted">
            {text.length}/{MAX_LENGTH}
          </p>

          <button
            type="submit"
            className="mt-3 inline-flex h-9 items-center justify-center rounded-md bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Kirim
          </button>
        </form>
      </div>

      <div className="mt-6 divide-y divide-line-soft">
        {visibleRoots.length ? (
          visibleRoots.map((root) => {
            const replies = repliesByParent.get(root.id) ?? [];

            return (
              <div key={root.id} className="py-7 first:pt-4">
                <CommentItem comment={root} onReply={handleReply} />

                {replies.length ? (
                  <div className="mt-5 space-y-5 border-l border-line-soft pl-5 sm:ml-[56px] sm:pl-8">
                    {replies.map((reply) => (
                      <CommentItem
                        key={reply.id}
                        comment={reply}
                        isReply
                        onReply={handleReply}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })
        ) : (
          <p className="py-10 text-center text-sm text-muted">
            Belum ada komentar. Jadilah yang pertama.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-4 border-t border-line-soft pt-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-body">
          <label htmlFor="komentar-page-size">Item per page</label>
          <select
            id="komentar-page-size"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
            className="h-8 rounded-md border border-line bg-white px-2 text-sm text-ink"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-muted">of {comments.length}</span>
        </div>

        <nav aria-label="Navigasi komentar" className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            disabled={currentPage <= 1}
            aria-label="Halaman komentar sebelumnya"
            className="grid h-8 w-8 place-items-center rounded text-muted transition-colors hover:text-brand disabled:cursor-default disabled:text-[#D5D5D5]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          {pageNumbers.map((number) => (
            <button
              key={number}
              type="button"
              onClick={() => setPage(number)}
              aria-label={`Halaman komentar ${number}`}
              aria-current={number === currentPage ? "page" : undefined}
              className={`grid h-8 min-w-8 place-items-center rounded px-1.5 text-sm transition-colors ${
                number === currentPage
                  ? "font-medium text-brand"
                  : "text-muted hover:bg-line-soft"
              }`}
            >
              {number}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            disabled={currentPage >= totalPages}
            aria-label="Halaman komentar berikutnya"
            className="grid h-8 w-8 place-items-center rounded text-muted transition-colors hover:text-brand disabled:cursor-default disabled:text-[#D5D5D5]"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </nav>
      </div>
    </section>
  );
}
