import React from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../Store/cartslice";

function Cart() {
    const dipatch = useDispatch();
    const products = useSelector(state => state.cart);
    
    const removeItem =(productid) => {
       dipatch(remove(productid))
    }
     const cards = products.map((product) => (

    <div className="col-md-12" key={product.id} style={{marginBottom: '10px'}}>
      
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
 <Button variant="danger" onClick={() => removeItem(product.id)}>Remove Item</Button>
      </Card.Footer>
    </Card>
    
    </div>
  ))

  return (
    <>
    <h1>Cart</h1>
          <div className='row'>
            {cards}
      </div>

    </>
  )

}

export default Cart;