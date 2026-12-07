"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { AddLinkDialog } from "@/components/dashboard/add-link-dialog";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { deleteLink, updateLink } from "@/lib/links/actions";
import type { LinkItemDTO } from "@/lib/types/link";
import { formatDisplayUrl } from "@/lib/validation/link";

interface DashboardWorkspaceProps {
  handle: string;
  initialLinks: LinkItemDTO[];
}

export function DashboardWorkspace({
  handle,
  initialLinks,
}: DashboardWorkspaceProps) {
  const [links, setLinks] = useState<LinkItemDTO[]>(initialLinks);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [editErrors, setEditErrors] = useState<Record<string, string[]>>({});
  const [editFormError, setEditFormError] = useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [rowError, setRowError] = useState<string | null>(null);

  const initial = (handle[0] ?? "L").toUpperCase();
  const linkCountLabel = `${links.length} ${links.length === 1 ? "link" : "links"} on linkbase/${handle}`;

  function startEdit(link: LinkItemDTO) {
    setConfirmDeleteId(null);
    setRowError(null);
    setEditingId(link.id);
    setEditTitle(link.title);
    setEditUrl(link.url);
    setEditErrors({});
    setEditFormError(null);
  }

  function cancelEdit() {
    if (isSavingEdit) return;
    setEditingId(null);
    setEditErrors({});
    setEditFormError(null);
  }

  async function handleSaveEdit(
    event: FormEvent<HTMLFormElement>,
    linkId: string
  ) {
    event.preventDefault();
    setIsSavingEdit(true);
    setEditErrors({});
    setEditFormError(null);

    try {
      const result = await updateLink(linkId, {
        title: editTitle,
        url: editUrl,
      });

      if (!result.ok) {
        setEditErrors(result.fieldErrors ?? {});
        if (!result.fieldErrors) {
          setEditFormError(result.error);
        }
        return;
      }

      setLinks((prev) =>
        prev.map((item) => (item.id === linkId ? result.data : item))
      );
      setEditingId(null);
    } finally {
      setIsSavingEdit(false);
    }
  }

  async function handleConfirmDelete(linkId: string) {
    setIsDeletingId(linkId);
    setRowError(null);

    try {
      const result = await deleteLink(linkId);
      if (!result.ok) {
        setRowError(result.error);
        return;
      }

      setLinks((prev) => prev.filter((item) => item.id !== linkId));
      setConfirmDeleteId(null);
    } finally {
      setIsDeletingId(null);
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Content & Link Editor */}
        <section
          aria-labelledby="dashboard-content-heading"
          className="rounded-3xl border border-hairline bg-surface-card p-6 shadow-xs sm:p-8 lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-4">
            <h1
              id="dashboard-content-heading"
              className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
            >
              Content
            </h1>

            <Link
              href={`/user/${handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline sm:hidden"
            >
              View public page
            </Link>
          </div>

          {/* Profile summary banner */}
          <div className="mt-5 flex items-center gap-3.5 rounded-2xl bg-[#eef3e6] p-4">
            <Avatar initials={initial} size="md" className="bg-orchid text-ink" />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-extrabold text-ink">
                {handle}
              </p>
              <p className="truncate text-xs font-medium text-ink-3">
                {linkCountLabel}
              </p>
            </div>
          </div>

          {/* Add Link trigger */}
          <div className="mt-5">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => setIsAddOpen(true)}
              className="w-full"
            >
              Add
            </Button>
          </div>

          {rowError ? (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger"
            >
              {rowError}
            </div>
          ) : null}

          {/* Link rows */}
          <div className="mt-6 space-y-3">
            {links.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-hairline bg-surface-page/70 px-6 py-10 text-center">
                <p className="text-sm font-semibold text-ink">No links yet</p>
                <p className="mt-1 text-xs text-ink-3">
                  Click Add above to share your first link on linkbase/{handle}.
                </p>
              </div>
            ) : (
              links.map((link) => {
                const isEditing = editingId === link.id;
                const isConfirmingDelete = confirmDeleteId === link.id;
                const isDeleting = isDeletingId === link.id;

                if (isEditing) {
                  return (
                    <form
                      key={link.id}
                      onSubmit={(event) => handleSaveEdit(event, link.id)}
                      noValidate
                      className="space-y-3 rounded-2xl border border-cobalt/40 bg-surface-page/60 p-4"
                    >
                      {editFormError ? (
                        <p role="alert" className="text-xs font-medium text-danger">
                          {editFormError}
                        </p>
                      ) : null}

                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-title-${link.id}`}
                          className="block text-xs font-semibold text-ink"
                        >
                          Title
                        </label>
                        <input
                          id={`edit-title-${link.id}`}
                          name="title"
                          type="text"
                          value={editTitle}
                          onChange={(event) => setEditTitle(event.target.value)}
                          maxLength={100}
                          required
                          aria-invalid={editErrors.title ? "true" : "false"}
                          className={[
                            "h-10 w-full rounded-xl border bg-surface-card px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-focus/30",
                            editErrors.title
                              ? "border-danger"
                              : "border-hairline",
                          ].join(" ")}
                        />
                        {editErrors.title?.[0] ? (
                          <p role="alert" className="text-xs font-medium text-danger">
                            {editErrors.title[0]}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`edit-url-${link.id}`}
                          className="block text-xs font-semibold text-ink"
                        >
                          URL
                        </label>
                        <input
                          id={`edit-url-${link.id}`}
                          name="url"
                          type="url"
                          value={editUrl}
                          onChange={(event) => setEditUrl(event.target.value)}
                          required
                          aria-invalid={editErrors.url ? "true" : "false"}
                          className={[
                            "h-10 w-full rounded-xl border bg-surface-card px-3.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-focus/30",
                            editErrors.url
                              ? "border-danger"
                              : "border-hairline",
                          ].join(" ")}
                        />
                        {editErrors.url?.[0] ? (
                          <p role="alert" className="text-xs font-medium text-danger">
                            {editErrors.url[0]}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-1">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={cancelEdit}
                          disabled={isSavingEdit}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          variant="primary"
                          size="sm"
                          disabled={isSavingEdit}
                        >
                          {isSavingEdit ? "Saving..." : "Save"}
                        </Button>
                      </div>
                    </form>
                  );
                }

                return (
                  <div
                    key={link.id}
                    className="rounded-2xl border border-hairline bg-surface-card p-4 transition-colors hover:border-ink-4/50"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef3e6] text-forest">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            className="h-4 w-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M8.5 11.5 11.5 8.5m-4.25-.25-1.5 1.5a3 3 0 0 0 4.24 4.24l1.5-1.5m-1.74-5.74 1.5-1.5a3 3 0 0 1 4.24 4.24l-1.5 1.5"
                            />
                          </svg>
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-ink">
                            {link.title}
                          </p>
                          <p className="truncate text-xs text-ink-3">
                            {formatDisplayUrl(link.url)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => startEdit(link)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingId(null);
                            setConfirmDeleteId(
                              isConfirmingDelete ? null : link.id
                            );
                          }}
                          className="text-danger hover:bg-danger/10 hover:text-danger"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>

                    {isConfirmingDelete ? (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-danger/25 bg-danger/5 px-3.5 py-2.5">
                        <p className="text-xs font-semibold text-danger">
                          Remove &ldquo;{link.title}&rdquo;?
                        </p>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => setConfirmDeleteId(null)}
                            disabled={isDeleting}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="button"
                            variant="danger"
                            size="sm"
                            onClick={() => handleConfirmDelete(link.id)}
                            disabled={isDeleting}
                          >
                            {isDeleting ? "Removing..." : "Confirm delete"}
                          </Button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Right: Sticky Live Phone Preview */}
        <aside
          aria-label="Live profile preview"
          className="lg:sticky lg:top-8 lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-cobalt p-6 shadow-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-2xl bg-lime/90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-6 h-20 w-20 rounded-2xl bg-orchid/90"
            />

            <p className="relative mb-4 text-center text-xs font-semibold tracking-wide text-white/90">
              Live preview
            </p>

            <div className="relative mx-auto min-h-[430px] w-full max-w-[290px] rounded-[2rem] border-[6px] border-ink bg-[#f4f5f0] px-4 py-7 text-center shadow-2xl">
              <div className="flex flex-col items-center">
                <Avatar
                  initials={initial}
                  size="md"
                  className="bg-orchid text-ink"
                />
                <p className="mt-2.5 font-display text-sm font-extrabold text-ink">
                  @{handle}
                </p>
              </div>

              <div className="mt-5 space-y-2.5">
                {links.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-hairline bg-surface-card/70 px-3 py-6 text-xs text-ink-3">
                    Your links will appear here as you add them.
                  </p>
                ) : (
                  links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate rounded-xl border border-black/5 bg-surface-card px-4 py-3 text-xs font-semibold text-ink shadow-xs transition-transform hover:-translate-y-0.5"
                    >
                      {link.title}
                    </a>
                  ))
                )}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <AddLinkDialog
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={(created) => setLinks((prev) => [...prev, created])}
      />
    </>
  );
}
