// 2️⃣ Image Search App (Using Fetch)

// Requirements:

// Input box + submit button

// Fetch images from Unsplash API

// Display grid of images

// Show loader while fetching

// Show “No results found”

// Concepts Tested: API calls, useEffect, conditional rendering.

import React, { useEffect, useState } from "react";
import axios from "axios";

function Image() {
  const [imageURL, setImageURL] = useState("");
  const [image_URL, setImage_URL] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState([]);
  const [noResults, setNoResults] = useState(false);

  function handleSubmit() {
    if (imageURL.length == 0) {
      return;
    }
    setImage_URL(imageURL);
  }

  useEffect(() => {
    if (image_URL.length == 0) {
      return;
    }
    const fetchImage = async () => {
      try {
        setLoading(true);
        setNoResults(false);
        const fetchingImg = await axios(
          "https://api.unsplash.com/search/photos",
          {
            params: { query: image_URL, per_page: 20 },
            headers: {
              Authorization: `Client-ID ysX_fnOV0_TQ3PEedKas3xRTRy2iTdeoeXnMfZLyBeQ`,
            },
          }
        );

        if (fetchingImg.data.results.length == 0) {
          return setNoResults(true);
        }
        setImage(fetchingImg.data.results);

        console.log(fetchingImg.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
  }, [image_URL]);

  function handleChange(e) {
    if (e.key == "Enter") {
      handleSubmit();
    }
  }

  return (
    <div>
      <div className="m-4">
        {loading && <p>Loading.....</p>}
        {noResults && !loading && <p>No Results</p>}
        <div className="grid grid-cols-4 mt-4 gap-4">
          {" "}
          {image &&
            image.map((img, i) => {
              return (
                <img
                  key={img.id}
                  src={img.urls.small}
                  alt={img.alt_description}
                  className="w-full h-auto rounded"
                />
              );
            })}
        </div>
      </div>
      <input
        type="text"
        onChange={(e) => setImageURL(e.target.value)}
        placeholder="Search image (ex: cars, mountains)..."
        className="p-4 m-4 w-80 border-2"
        onKeyDown={handleChange}
      />
      <button
        className="bg-red-500 text-white p-4 rounded"
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
}

export default Image;
