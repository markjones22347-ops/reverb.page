function LinkList({ links, accentColor }) {
  if (!links || links.length === 0) return null;

  return (
    <div className="space-y-4">
      {links.map((link, index) => (
        link.title && link.url && (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full p-4 rounded-lg text-center transition-opacity hover:opacity-80"
            style={{
              backgroundColor: accentColor,
              color: 'inherit'
            }}
          >
            {link.title}
          </a>
        )
      ))}
    </div>
  );
}

export default LinkList;
