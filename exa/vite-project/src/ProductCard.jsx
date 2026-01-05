import "./page.css"


const ProductCard= ({image,title})=>{
  return (
    <div className="container">
    <div className="card">

      <img src={image} alt={title} />
      <p>{title}</p>
      </div>
    </div>
  )
}
export default ProductCard






