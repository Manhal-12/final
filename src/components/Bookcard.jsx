import React, { use, useEffect, useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import axios from 'axios';

function BookCard() {
  const [data, setData] = useState([]);



  const [category, setCategory] = useState("")

  const handleStoreData = (data) => {
    const newData = JSON.parse(localStorage.getItem("product")) || []

    // check id
    const existsId = newData.some((item) => item._id === data._id)

    if (!existsId) {
      newData.push(data)
      localStorage.setItem("product", JSON.stringify(newData))
    }


  }



  console.log(category)


  useEffect(() => {
    axios.post("http://localhost:3000/read/product", {
      "category": category
    })
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching books:", err));
  }, [category]);

  return (<div className='flex px-20'>
    <div className='pt-20 text-4xl'>
      <input name="category" value="smart phone" onChange={() => setCategory("smart phone")} type="radio" /> Smart Phones <br /> <br />
      <input name="category" value="laptops" onChange={() => setCategory("laptops")} type="radio" /> Laptops <br /> <br />
      <input name="category" value="tv" onChange={() => setCategory("tv")} type="radio" /> Tv <br /> <br />
      <input name="category" value="desktop" onChange={() => setCategory("desktop")} type="radio" /> Desktop <br /> <br />
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 ml-40 mt-10">
      {data.length > 0 ? data.map((item) => (
        <div
          key={item._id}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition duration-200 p-3 w-56"
        >
          {/* Book Cover */}
          <div className="h-60 w-full overflow-hidden rounded mb-3">
            <img
              src={`http://localhost:3000/allImage/${item.prImage}`}
              alt={item.name}
              className="w-full h-full object-fit"
            />
          </div>


          {/* Book Title */}
          <div className='flex justify-between'>

            <h2 className="font-semibold text-[14px] text-gray-800 leading-snug line-clamp-2">
              {item.name}
            </h2>
            <h2 className={`${item.status === "aviable" ? "text-green-500" : "text-red-500"} font-semibold text-[14px] text-gray-800 leading-snug line-clamp-2`}>
              {item.status}
            </h2>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-green-600 font-bold text-sm">${item.price}</span>
            <button onClick={() => handleStoreData(item)} disabled={item.status !== "aviable"} className={`${item.status !== "aviable" ? "bg-gray-500 text-white px-3 py-[6px] text-xs rounded flex items-center gap-1 line-through " : "bg-yellow-500 text-white px-3 py-[6px] text-xs rounded flex items-center gap-1 hover:bg-yellow-600 transition"} `}>
              <FaShoppingCart className="text-xs" />
              Add
            </button>
          </div>
        </div>
      ))
        :
        <div>
          <h1 className='text-4xl font-semibold text-center'>there's no data</h1>
        </div>


      }
    </div>
  </div>

  );
}

export default BookCard;
