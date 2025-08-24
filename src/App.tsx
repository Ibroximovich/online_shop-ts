
import axios from "axios"
import { useEffect, useState,  } from "react";
import type { ProductsType } from "./@types/ProductsType";
import type { CategoryType } from "./@types/CategoryType";

import "./index.css"

function App() {
  const [product,setProduct] = useState<ProductsType[]>([])
  const [category,setCategory] = useState<CategoryType[]>([])
  const [categorySlug,setCategorySlug] = useState<string>("")

  useEffect(() =>{
    axios.get("https://dummyjson.com/products").then(res => setProduct(res.data.products))
  },[])
  

  useEffect(() =>{
    axios.get("https://dummyjson.com/products/categories").then(res => setCategory(res.data))
  },[])

useEffect(() =>{
  axios.get(`https://dummyjson.com/products/category/${categorySlug}`).then(res =>{
     setProduct(res.data.products)
    
  })
},[categorySlug])
console.log(categorySlug);
  

  return (
    <>
    <div className="p-5">
      <div className="flex items-center gap-5">
        <input type="text" placeholder="Search" className="w-[300px] p-2 rounded-md outline-none border-[1px] border-black" />
        <select onChange={(e) => setCategorySlug(e.target.value)} className="w-[300px] p-2 rounded-md outline-none border-[1px] border-black">
          <option value="all">All</option>
          {category.map((item,index) => <option key={index}>{item.name}</option>)}
        </select>
      </div>
      <div className="flex items-center justify-between  flex-wrap">
          {product.map(item =>(
            <div key={item.id} className="w-[300px] rounded-md overflow-hidden border-[1px] border-gray-300 mt-[20px]">
              <img className="mb-[5px]" src={item.images[0]} alt="logo" width={300} height={200} />
              <div className="p-3">
                <h2 className="font-bold text-[20px] line-clamp-1">{item.title}</h2>
                <p className="line-clamp-3">{item.description}</p>
                <p>Brand:{item.brand}</p>
                <p>Category:{item.category}</p>
                <div className="flex items-center justify-between">
                  <strong>{item.price}</strong>
                  <strong>{item.rating}</strong>
                </div>
              </div>
            </div>
          ))}

      </div>
    </div>
    </>
 
  )
}

export default App
