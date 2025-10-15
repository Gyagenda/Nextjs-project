"use client";

import useNote from "@/hooks/useNote";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SidebarMenuButton } from "./ui/sidebar";
import Link from "next/link";

type Props = {
  
};

const SelectNoteButton = (props: Props) => {
  const noteId = useSearchParams().get("noteId") || "";
  const { noteText: selectedNoteText } = useNote();
  const [shouldUseGlobalNoteText, setShouldUseGlobalNoteText] = useState(false);

  // You can add your component logic and JSX here
  return (
    <Link href={`/?noteId=${noteId}`}>
      <SidebarMenuButton>
        {selectedNoteText || "Select a note"}
      </SidebarMenuButton>
    </Link>
  );
};

export default SelectNoteButton;