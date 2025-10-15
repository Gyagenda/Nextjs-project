import { getUser } from "@/auth/server";

import NoteTextInput from "@/components/NoteTextInput";
import HomeToast from "@/components/HomeToast";


type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function HomePage({ searchParams }: Props) {
  const noteIdParam = (await searchParams).noteId;
  const user = await getUser();

  const noteId = Array.isArray(noteIdParam)
    ? noteIdParam![0]
    : noteIdParam || "";

  


  return (
    <div className="flex h-full flex-col items-center gap-4">
      <div className="flex w-full max-w-4xl justify-end gap-2">
       
      </div>

      <NoteTextInput noteId={noteId} startingNoteText="" />

      <HomeToast />
    </div>
  );
}

export default HomePage;