import EntryCard from "../Components/Entries/EntryCard";
import type { CommonplaceEntry } from "../Components/types";

export default function CommonplaceHome({}) {
  var entries: CommonplaceEntry[] = [
    {
      id: 0,
      text: "I don't need you to respect me, I respect me. I don't need you to love me, I love me.",
      tags: [0],
      notes: "This is something I aspire to be able to say.",
      author: 0,
      source: 0,
      date: "whatevert time it is now, lol",
    },
  ];
  return (
    <div>
      {entries.map(({ id, text, tags, notes, author, source, date }) => {
        return (
          <EntryCard
            key={id}
            id={id}
            text={text}
            tags={tags}
            notes={notes}
            author={author}
            source={source}
            date={date}
          />
        );
      })}
    </div>
  );
}
