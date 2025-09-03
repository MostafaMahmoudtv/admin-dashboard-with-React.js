import React from "react";

const AddProduct = () => {
  return (
    <>
      {" "}
      <form  className="p-3 border rounded mb-3" onSubmit={(e)=>e.preventDefault()}>
        <div className="mb-2">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
          />
        </div>
        <div className="mb-2">
          <label className="form-label">Price</label>
          <input
            type="number"
            className="form-control"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Product
        </button>
      </form>
    </>
  );
};

export default AddProduct;
