import React, { useState } from "react";
import "./imge.css";
// Image Gallery Component
const ImageGallery = () => {
  const [image, setImage] = useState("");
  const [images, setImages] = useState([]);
  const [show, setShow] = useState(null);

  function handleClick() {
    if (!image.trim()) {
      return null;
    }

    setImages([...images, { id: Date.now(), url: image }]);

    setImage("");
  }

  function handleDelete(id) {
    setImages((prev) => {
      return prev.filter((img) => img.id !== id);
    });
  }

  return (
    <div>
      <h1>Image Gallery Application</h1>
      {/* Input for adding a new image */}
      <div>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter image URL"
        />
        <button onClick={handleClick}>Add Image</button>
      </div>
      {/* Display images */}
      <div>
        {/* Map over images array and display them */}
        <ul>
          {images &&
            images.map((imge, i) => {
              return (
                <li className="imageList" key={imge.id}>
                  <img
                    src={imge.url}
                    alt={`image -${i}`}
                    onClick={() => setShow(imge.url)}
                  />
                  <button
                    className="delete"
                    onClick={() => handleDelete(imge.id)}
                  >
                    Delete
                  </button>
                </li>
              );
            })}
        </ul>
      </div>
      {show && (
        <div className="selectImge" id="modal" onClick={() => setShow(null)}>
          <img
            className="showImge"
            src={show}
            onClick={(e) => e.stopPropagation()}
            alt="imge"
          />
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
