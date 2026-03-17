import React from "react";
import { NavLink } from "react-router-dom";
import FormatPrice from "../Helpers/FormatPrice";

const Product = (curElem) => {
  const {title, price, category, thumbnail } = curElem;

  // 🔹 HIGHLIGHT: create SEO-friendly slug from title
  const slug = title.replace(/\s+/g, "-").toLowerCase(); // "Powder Canister" → "powder-canister"

  return (
    // 🔹 HIGHLIGHT: use slug in URL instead of raw title
    <NavLink to={`/singleproduct/${slug}`}>
      <div className="card">
        <figure>
          <img src={thumbnail} alt={title} />
          <figcaption className="caption">{category}</figcaption>
        </figure>

        <div className="card-data">
          <div className="card-data-flex">
            <h3>{title}</h3>
            <p className="card-data--price">{<FormatPrice price={price} />}</p>
          </div>
        </div>
      </div>
    </NavLink>
  );
};

export default Product;
