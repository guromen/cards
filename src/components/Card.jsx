import "./Card.css";

export const Card = ({ image, title, children, buttonText, buttonLink }) => {
  return (
    <div className="card">
      {image && <img src={image} className="card-img" alt={title || "card"} />}
      <div className="card-body">
        {title && <h5 className="card-title">{title}</h5>}
        <p className="card-text">{children}</p>
        {buttonText && (
          <a href={buttonLink || "#"} className="card-btn">
            {buttonText}
          </a>
        )}
      </div>
    </div>
  );
};