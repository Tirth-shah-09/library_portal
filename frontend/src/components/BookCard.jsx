function BookCard({ title, author, category, year, available }) {
  return (
    <div className="book-card">
      <span className="category">{category}</span>
      <h3>{title}</h3>
      <p className="author">by {author}</p>
      <p className="year">Published: {year}</p>
      <span className={available ? "badge available" : "badge issued"}>
        {available ? "Available" : "Issued"}
      </span>
    </div>
  );
}

export default BookCard;
