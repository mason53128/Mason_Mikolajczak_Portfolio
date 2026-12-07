export const Tags = ({ tags }) => (
    <ul className="flex flex-wrap gap-2">
        {tags.map((tag) => (
            <li key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                {tag}
            </li>
        ))}
    </ul>
);
