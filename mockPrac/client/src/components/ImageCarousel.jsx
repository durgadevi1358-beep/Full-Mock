// 7️⃣ Image Carousel

// Requirements:

// Next / Previous buttons

// Auto-slide every 3 seconds

// Pause on hover

// Concepts Tested: timers, intervals, effects cleanup.



import React, { useEffect, useState ,useRef} from 'react'

function ImageCarousel() {

      const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1025/800/400",
    "https://picsum.photos/id/1031/800/400",
  ];

  const [index,setIndex] =useState(0);
  const intervalRef = useRef(null);

useEffect(()=>{
startAutoSlide();
return ()=> stopAutoSlide()
},[])

const startAutoSlide=()=>{
    intervalRef.current=setInterval(()=>{
        setIndex((prev)=>(prev+1)%images.length)
    },3000)
}

     const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  // ⭐ Next Button
  const handleNext = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

    const handlePrev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className='flex flex-col items-center' onMouseEnter={stopAutoSlide} onMouseLeave={startAutoSlide}>
         <img src={images[index]} alt="carousel" className='w-[800px] h-[400px] rounded shadow' />

         <div className='flex gap-4 mt-4'>
           <button onClick={handlePrev}  className="bg-gray-700 text-white p-2 rounded" >Prev</button>
           <button onClick={handleNext}  className="bg-gray-700 text-white p-2 rounded" >Next</button>
         </div>
    </div>
  )
}

export default ImageCarousel



