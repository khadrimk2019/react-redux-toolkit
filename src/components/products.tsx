import { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { add } from '../Store/cartslice';
import { getProducts } from '../Store/productsslice';
import StatusCodes from '../utils/statuscodes';
import { Alert } from 'react-bootstrap';



  function Products() {

   const dipatch = useDispatch();
    const {data, status} = useSelector(state => state.products);

  useEffect(() => {
   dipatch(getProducts());
  },[])

  if(status === StatusCodes.LOADING) {
    return <p>Loading......</p>
  }
  if(status === StatusCodes.ERROR) {
    return <Alert key='danger' variant='danger'>Something went wrong, Please try again later..</Alert>
  }
  const addtoCart = (product) => {
      dipatch(add(product));
  }

  const cards = data.map((product) => (

    <div className="col-md-3" key={product.id} style={{marginBottom: '10px'}}>
      
      <Card key={product.id} className='h-100'>
        <div className='text-center'>
      <Card.Img variant="top" src={product.image} style={{width:'100px', height:'130px'}}/>
      </div>
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
         {product.price}
        </Card.Text>
       
      </Card.Body>
      <Card.Footer style={{background:'white', textAlign:'center'}} >
 <Button variant="primary" onClick={() => addtoCart(product)}>Add to Cart</Button>
      </Card.Footer>
    </Card>
    
    </div>
  ))

  return (
    <>
    <h1>Product Dashboard</h1>
          <div className='row'>
            {cards}
      </div>

    </>
  )
  }

  export default Products;