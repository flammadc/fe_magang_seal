"use client";

import { useState } from "react";
import { SendIcon } from "./Icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("error");
      return;
    }

    setStatus("success");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 w-full max-w-[338px]">
      <div className="relative">
        <label htmlFor="newsletter-email" className="sr-only">
          Alamat email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Masukan email"
          className="h-[52px] w-full rounded-md bg-white pl-4 pr-14 text-sm text-ink placeholder:text-[#B3B3B3]"
        />
        <button
          type="submit"
          aria-label="Berlangganan berita terbaru"
          className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded bg-brand text-white transition-colors hover:bg-brand-dark"
        >
          <SendIcon className="h-4 w-4" />
        </button>
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-2 text-xs text-[#FFD2CC]">
          Masukkan alamat email yang valid.
        </p>
      ) : null}

      {status === "success" ? (
        <p role="status" className="mt-2 text-xs text-mint-soft">
          Terima kasih! Anda akan menerima berita terbaru.
        </p>
      ) : null}
    </form>
  );
}
