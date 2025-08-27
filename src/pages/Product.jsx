import React from "react";
import { useGetProductsQuery } from "../features/apiSlice";
import { Link } from "react-router-dom";

const Product = () => {
  const {
    data: products,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetProductsQuery();
  if (isLoading) return <h1>Loading products.....</h1>;
  if (isError) return <h1>Something went wrong</h1>;
  return (
    <div>
      <div className="row">
        {isSuccess &&
          products.map((product) => (
            <div key={product.id} className="col-sm-4 mb-5">
              <div class="card" style={{ width: "18rem" }}>
                <img src={product.image} class="card-img-top" alt="..." />
                <div class="card-body">
                  <h5 class="card-title">{product.title}</h5>
                  <p class="card-text">{product.description}</p>
                  <Link to={`/product/${product.id}`} class="btn btn-primary">
                    Go somewhere
                  </Link>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Product;
