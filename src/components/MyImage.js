import React, { useState, useEffect } from "react";
import styled from "styled-components";

const MyImage = ({ imgs = [] }) => {

  // 🔥 FIX 1: mainImage should be STRING, not object
  const [mainImage, setMainImage] = useState("");

  // 🔥 FIX 2: update main image AFTER API loads
  useEffect(() => {
    if (imgs.length > 0) {
      setMainImage(imgs[0]); // ⭐ first image string
    }
  }, [imgs]);

  

  // 🔥 FIX 3: safety render
  if (imgs.length === 0) {
    return <p>Loading images...</p>;
  }

  return (
    <Wrapper>
      {/* LEFT SIDE: THUMBNAILS */}
      <div className="grid grid-four-column">
        {imgs.map((img, index) => (
          <figure key={index}>
            <img
              src={img}                 // 🔥 FIXED
              alt="product thumbnail"   // 🔥 FIXED
              className={`box-image--style ${
                mainImage === img ? "active" : ""
              }`}
              onClick={() => setMainImage(img)} // 🔥 FIXED
            />
          </figure>
        ))}
      </div>

      {/* RIGHT SIDE: MAIN IMAGE */}
      <div className="main-screen">
        <img
          src={mainImage}              // 🔥 FIXED
          alt="main product"
        />
      </div>
    </Wrapper>
  );
};



const Wrapper = styled.section`
  display: grid;
  grid-template-columns: 0.4fr 1fr;
  gap: 1rem;

  .grid {
    flex-direction: row;
    justify-items: center;
    align-items: center;
    width: 100%;
    gap: 1rem;
    /* order: 2; */

    img {
      max-width: 100%;
      max-height: 100%;
      background-size: cover;
      object-fit: contain;
      cursor: pointer;
      box-shadow: ${({ theme }) => theme.colors.shadow};
    }
  }

  .main-screen {
    display: grid;
    place-items: center;
    order: 1;
    img {
      max-width: 100%;
      height: auto;
      box-shadow: ${({ theme }) => theme.colors.shadow};
    }
  }
  .grid-four-column {
    grid-template-columns: 1fr;
    grid-template-rows: repeat(4, 1fr);
  }
    .active {
  border: 2px solid #000;
  transform: scale(1.05);
}
  @media (max-width: ${({ theme }) => theme.media.mobile}) {
    display: flex;
    flex-direction: column;
    order: 1;

    .grid-four-column {
      grid-template-rows: 1fr;
      grid-template-columns: repeat(4, 1fr);
    }
  }


`;


export default MyImage;
