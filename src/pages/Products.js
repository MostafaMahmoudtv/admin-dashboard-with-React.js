import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", price: "" });

  // Add modal state (React-controlled)
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ title: "", price: "" });

  useEffect(() => {
    refreshthepage();
  }, []);

  const refreshthepage = () => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  };

  const deleteproduct = (product) => {
    Swal.fire({
      title: `Do you really want to delete ${product.title}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/products/${product.id}`, {
          method: "DELETE",
        })
          .then(() => refreshthepage())
          .catch((err) => console.error("Error deleting:", err));
      }
    });
  };

  // Helper: get next numeric id if possible, otherwise fallback to a safe number
  const getNextId = () => {
    // try numeric ids
    const numericIds = products
      .map((p) => Number(p.id))
      .filter((n) => Number.isFinite(n));
    if (numericIds.length) return Math.max(...numericIds) + 1;

    // try numeric serial field if exists
    const numericSerials = products
      .map((p) => Number(p.serial))
      .filter((n) => Number.isFinite(n));
    if (numericSerials.length) return Math.max(...numericSerials) + 1;

    // fallback: use length+1 (safe when ids are non-numeric strings)
    return products.length > 0 ? products.length + 1 : 1;
  };

  // Open add modal
  const openAddModal = () => {
    setNewProduct({ title: "", price: "" });
    setShowAddModal(true);
  };

  const closeAddModal = () => {
    setShowAddModal(false);
  };

  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();

    const title = (newProduct.title || "").trim();
    const price = newProduct.price === "" ? "" : Number(newProduct.price);

    if (!title || price === "" || Number.isNaN(price)) {
      // simple validation
      Swal.fire("Error", "Please enter a valid title and price.", "error");
      return;
    }

    const idToUse = getNextId();

    // Build payload. If your backend expects numeric id, this will send a number.
    const payload = { id: idToUse, title, price };

    try {
      await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      closeAddModal();
      refreshthepage();
    } catch (err) {
      console.error("Error adding product:", err);
      Swal.fire("Error", "Could not add product.", "error");
    }
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditData({ title: product.title, price: product.price });
  };

  const saveEdit = (id) => {
    fetch(`http://localhost:5000/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    })
      .then(() => {
        setEditingId(null);
        setEditData({ title: "", price: "" });
        refreshthepage();
      })
      .catch((err) => console.error("Error updating product:", err));
  };

  return (
    <>
      <h1 className="mb-3 text-white">Products</h1>
      <button className="btn btn-primary mb-4" onClick={openAddModal}>
        Add Product
      </button>

      <table className="table table-bordered table-striped "  >
        <thead className="table-primary" >
          <tr>
            <th style={{ width: "10%" }}>ID</th>
            <th style={{ width: "45%" }}>Title</th>
            <th style={{ width: "15%" }}>Price</th>
            <th style={{ width: "25%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id + "-" + (product.serial || "")}>
              <td>{product.id}</td>
              <td>
                {editingId === product.id ? (
                  <input
                    type="text"
                    className="form-control"
                    value={editData.title}
                    onChange={(e) =>
                      setEditData({ ...editData, title: e.target.value })
                    }
                  />
                ) : (
                  product.title
                )}
              </td>
              <td>
                {editingId === product.id ? (
                  <input
                    type="number"
                    className="form-control"
                    value={editData.price}
                    onChange={(e) =>
                      setEditData({ ...editData, price: e.target.value })
                    }
                  />
                ) : (
                  product.price
                )}
              </td>
              <td>
                <Link
                  className="btn btn-info btn-sm ms-2 me-2"
                  to={`/products/${product.id}`}
                >
                  View
                </Link>

                {editingId === product.id ? (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => saveEdit(product.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn btn-secondary btn-sm me-2"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => startEdit(product)}
                  >
                    Edit
                  </button>
                )}

                <button
                  className="btn btn-danger btn-sm me-2"
                  onClick={() => deleteproduct(product)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Simple React modal (Bootstrap-like) */}
      {showAddModal && (
        <>
          <div
            className="modal d-block"
            tabIndex="-1"
            style={{ background: "rgba(0,0,0,0.4)" }}
          >
            <div className="modal-dialog">
              <form className="modal-content" onSubmit={handleAddSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Add Product</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeAddModal}
                  />
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      name="title"
                      value={newProduct.title}
                      onChange={handleNewChange}
                      className="form-control"
                      placeholder="Product title"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Price</label>
                    <input
                      name="price"
                      value={newProduct.price}
                      onChange={handleNewChange}
                      type="number"
                      className="form-control"
                      placeholder="Product price"
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeAddModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Add Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Products;
