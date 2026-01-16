import "./CardMovie.css";

export function CardMovie({ title, year, poster }) {
  return (
    <div className="card-movie card-overlay">
      <div className="card-media">
        <img src={poster} alt={title} />
        <div className="card-overlay__content" aria-hidden="true">
          <h3>{title}</h3>
          <p className="year">{year}</p>
        </div>
      </div>
    </div>
  );
}
