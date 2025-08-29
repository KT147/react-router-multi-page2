import { Link, useParams } from "react-router-dom"


function ProductDetail() {

    const params = useParams()

  
    return (<>
    <div>ProductDetail</div>
    <p>{params.id}</p>
    <p><Link to=".." relative="path">Back</Link></p>
    </>
  )
}

export default ProductDetail