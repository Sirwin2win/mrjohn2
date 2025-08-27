import React from "react";
import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/apiSlice";

const ProductDetail = () => {
  const { id } = useParams();
  const {
    data: product,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetProductByIdQuery(id);
  if (isLoading) return <h1>Loading products...</h1>;
  return (
    <div className="container">
      <div className="row">
        <div className="col-sm-4" style={{ marginRight: "50px" }}>
          <img src={product.image} alt="" />
        </div>
        <div className="col-sm-6 ms-5 mt-5">
          <h5>{product.title}</h5>
          <p>{product.description}</p>
          <i>${product.price}</i>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
