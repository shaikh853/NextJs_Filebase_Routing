import Link from 'next/link'
import React from 'react'
import Layout from '../../components/layout'

const ProductList = ({productId =10}) => {
  return (
    <Layout>
 <h1>Product List</h1>
        <Link href="/product/1"> <h3>Product 1</h3></Link>
        <Link href="/product/2"> <h3>Product 2</h3></Link>
        <Link href="/product/3"> <h3>Product 3</h3></Link>
        <Link href={`/product/${productId}`}> <h3>Product {productId}</h3></Link>
        <p>Productid index file inside the productId folder </p>
    </Layout>
  )
}

export default ProductList;