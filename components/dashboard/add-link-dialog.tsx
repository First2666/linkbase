"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { createLink } from "@/lib/links/actions";
import type { LinkItemDTO } from "@/lib/types/link";

interface AddLinkDialogProps {
  open: boolean;
  onClose: () => void;
  onCreated: (link: LinkItemDTO) => void;
}

export function AddLinkDialog({
  open,
  onClose,
  onCreated,
}: AddLinkDialogProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    titleInputRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isSubmitting) {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, isSubmitting, onClose]);

  if (!open) {
    return null;
  }

  function handleClose() {
    if (isSubmitting) return;
    setTitle("");
    setUrl("");
    setFieldErrors({});
    setFormError(null);
    onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setFormError(null);

    try {
      const result = await createLink({ title, url });
      if (!result.ok) {
        setFieldErrors(result.fieldErrors ?? {});
        if (!result.fieldErrors) {
          setFormError(result.error);
        }
        return;
      }

      setTitle("");
      setUrl("");
      onCreated(result.data);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  }

  const titleError = fieldErrors.title?.[0];
  const urlError = fieldErrors.url?.[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-link-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="w-full max-w-md rounded-3xl border border-hairline bg-surface-card p-6 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="add-link-dialog-title"
            className="font-display text-xl font-extrabold tracking-tight text-ink"
          >
            Add a new link
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-surface-chip hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-4 w-4"
            >
              <path d="M5 5l10 10M15 5 5 15" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {formError ? (
            <div
              role="alert"
              className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger"
            >
              {formError}
            </div>
          ) : null}

          <div className="space-y-1.5">
            <label
              htmlFor="add-link-title"
              className="block text-sm font-semibold text-ink"
            >
              Title
            </label>
            <input
              ref={titleInputRef}
              id="add-link-title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="My YouTube channel"
              maxLength={100}
              required
              aria-invalid={titleError ? "true" : "false"}
              aria-describedby={titleError ? "add-link-title-error" : undefined}
              className={[
                "h-11 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
                "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
                titleError ? "border-danger" : "border-transparent",
              ].join(" ")}
            />
            {titleError ? (
              <p
                id="add-link-title-error"
                role="alert"
                className="text-xs font-medium text-danger"
              >
                {titleError}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="add-link-url"
              className="block text-sm font-semibold text-ink"
            >
              URL
            </label>
            <input
              id="add-link-url"
              name="url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="https://youtube.com/@yourname"
              required
              aria-invalid={urlError ? "true" : "false"}
              aria-describedby={urlError ? "add-link-url-error" : undefined}
              className={[
                "h-11 w-full rounded-xl border bg-surface-chip/70 px-4 text-sm text-ink placeholder:text-ink-4 transition-colors",
                "focus:border-ink/30 focus:bg-surface-card focus:outline-none focus:ring-2 focus:ring-focus/30",
                urlError ? "border-danger" : "border-transparent",
              ].join(" ")}
            />
            {urlError ? (
              <p
                id="add-link-url-error"
                role="alert"
                className="text-xs font-medium text-danger"
              >
                {urlError}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Adding..." : "Add link"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
