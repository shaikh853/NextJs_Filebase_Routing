import { useRouter } from "next/router";
import React from "react";
import Layout from "../../../../components/layout";

const Review = () => {
  const router = useRouter();
  const { productId, reviewId } = router.query;
  return (
    <div>
      <Layout>
        <h1>
          Review {reviewId} for Product Detail {productId}
        </h1>
      </Layout>
    </div>
  );
};

export default Review;
