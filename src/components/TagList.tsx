export default function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-accent px-3 py-0.5 text-xs font-bold uppercase text-black"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}