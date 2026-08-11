"use client";
import type { Note } from "@/types/note";
import css from "./NotePreview.module.css";
import { useRouter } from "next/navigation";

interface NotePreviewProps {
  note: Note;
}

const NotePreview = ({ note }: NotePreviewProps) => {
  const router = useRouter();
  return (
    <div className={css.container}>
      <button className={css.backBtn} onClick={() => router.back()}>
        x
      </button>
      <div className={css.item}>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={css.tag}>{note.tag}</p>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>{note.createdAt}</p>
      </div>
    </div>
  );
};

export default NotePreview;
