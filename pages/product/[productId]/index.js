import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

const ProductDetail = () => {
  const router = useRouter();
  const productId = router.query.productId;
  return (
    <div>
      <h1>Product Detail {productId}</h1>
      <h4>
        <Link href="/product">Back</Link>
      </h4>
    </div>
  );
};

export default ProductDetail;
