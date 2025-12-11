export default function Product(productObj) {
  if (!(productObj.productObj.isActive)) return null;

  return (
    <div className='card'>
      <img className='card-img-top p-2 p-md-3 border-bottom' src={"/img/" + productObj.productObj.image} alt="" />
      <div className='card-body'>
        <h2 className='card-title'>{productObj.productObj.title}</h2>
        <p className='card-text'>{productObj.productObj.description}</p>
        <span className='badge text-bg-success'>${productObj.productObj.price}</span>
      </div>
    </div>
  )
}