import React,{useState,useEffect} from "react";
import "./style.css";

const ProductCard=({image,title})=>{
  return (
  <div className="product-card">
       <img className='product-img' src={image} alt={title} />
       <span>{title}</span>
    </div>
  )
}
const Page_Size=10;
export default function App() {
  const[product,setProduct]=useState([]);
const[currentPage,setCurrentPage]=useState(0);

  const fetchData=async()=>{
    const data=await fetch('https://dummyjson.com/products?limit=500');
    const json=await data.json();
    setProduct(json.products);
  
  }
useEffect(()=>{
fetchData();
},[])

const TotalProduct=product.length;
const noOfPages = Math.ceil(TotalProduct/Page_Size);
const start=currentPage*Page_Size;
const end=start + Page_Size;

const handlePageChange=(n)=>{
  setCurrentPage(n);
}
const goToPrevPage=()=>{
  setCurrentPage((prev)=>prev-1);
}
const goToNextPage=()=>{
  setCurrentPage((prev)=>prev+1);
}

  return !product.length? (
    <h1>No Product Found </h1>
  ):(
    <div className="App">
      <h1>Pagination</h1>
      
      <div className="Product-Container">
     { product.slice(start,end).map((p)=> (<ProductCard key={p.id} image={p.thumbnail} title={p.title} />
     ))}
     </div>
     
     <div className='pagination-container'>
     <button disabled={currentPage === 0} className="page-number" onClick={()=>goToPrevPage()}>Prev</button>
       {[...Array(noOfPages).keys()].map((n) =>(
         <button className={"page-number " + (n === currentPage ? "active":"")} key={n}onClick={()=>handlePageChange(n)}>{n}</button>
         
       ))}
          <button className="page-number" onClick={()=>goToNextPage()}>next</button>
     </div>
</div>
);
     }