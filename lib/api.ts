import { Note, NoteTag } from "@/types/note";
import axios from "axios";

const myKey = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
axios.defaults.baseURL = "https://notehub-public.goit.study/api";

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}
export interface CreateNoteParams {
  title: string;
  content: string;
  tag: NoteTag;
}
export const fetchNotes = async (
  page: number,
  search: string,
  tag?: string,
): Promise<FetchNotesResponse> => {
  const options = {
    params: {
      page,
      perPage: 12,
      ...(search !== "" && { search }),
      tag,
    },
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.get<FetchNotesResponse>(`/notes`, options);
  return response.data;
};

export const deleteNote = async (noteId: string): Promise<Note> => {
  const options = {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.delete<Note>(`/notes/${noteId}`, options);
  return response.data;
};
export const createNote = async (note: CreateNoteParams): Promise<Note> => {
  const options = {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.post<Note>("/notes", note, options);
  return response.data;
};
export const fetchNoteById = async (id: string): Promise<Note> => {
  const option = {
    headers: {
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.get<Note>(`/notes/${id}`, option);
  return response.data;
};
