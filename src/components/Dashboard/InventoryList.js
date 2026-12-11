// import React, { useState,useEffect } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import { useNavigate } from 'react-router-dom';
// import 'react-toastify/dist/ReactToastify.css';
// import './InventoryList.css'; // custom CSS

// function InventoryList() {
//   const [items, setItems] = useState([]);
//   const [detailItem, setDetailItem] = useState(null);
//   const token = localStorage.getItem('jwt');
//   const navigate = useNavigate();
// const BASE_URL = process.env.REACT_APP_BASE_URL;

//   const fetchItems = async () => {
//     try {
//       const res = await fetch(`${BASE_URL}/api/inventory/items`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       if (!res.ok) throw new Error(await res.text());
//       const data = await res.json();
//       setItems(data.items || []);
//     } catch (err) {
//       toast.error("Failed to load inventory: " + err.message);
//     }
//   };
//    useEffect(() => {
//     fetchItems();
//   }, []);

//   return (
//     <div className="inventory-container">
//       <ul className="inventory-list">
//         {items.map(item => (
//           <li key={item._id} className="inventory-item">
//             <div className="item-info">
//               <strong>{item.itemName}</strong> (Code: {item.itemCode}) – Stock: {item.currentStock}
//             </div>
//             <div className="item-actions">
//             <button
//   className="btn details-btn"
//   onClick={() => {
//     setDetailItem(item);
//     localStorage.setItem('itemForTransaction', JSON.stringify({
//       itemCode: item.itemCode,
//       itemName: item.itemName
//     }));
//   }}
// >
//   Details
// </button>

//               <button
//                 className="btn edit-btn"
//                 onClick={() => navigate(`/inventoryManager-dashboard/inventory/edit/${item._id}`)}
//               >
//                 Edit
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>

//       {detailItem && (
//         <div className="details-panel">
//           <h3>Details for {detailItem.itemName}</h3>
//           <p><strong>Code:</strong> {detailItem.itemCode}</p>
//           <p><strong>Category:</strong> {detailItem.category}</p>
//           <p><strong>Supplier:</strong> {detailItem.supplierInfo?.name} – {detailItem.supplierInfo?.contact}</p>
//           <p><strong>Current Stock:</strong> {detailItem.currentStock}</p>
//           {/* add more fields as needed */}
//           <button className="btn close-btn" onClick={() => setDetailItem(null)}>Close Details</button>
//         </div>
//       )}

//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
//   );
// }

// export default InventoryList;


import React, { useState, useEffect, useMemo } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import './InventoryList.css';

function InventoryList() {
  const [items, setItems] = useState([]);
  const [detailItem, setDetailItem] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('jwt');
  const navigate = useNavigate();
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const fetchItems = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${BASE_URL}/api/inventory/items`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error(await res.text());
      }

      const data = await res.json();
      setItems(data.items || []);

    } catch (err) {
      toast.error('Failed to load inventory: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const name = item.itemName || '';
      const code = item.itemCode || '';

      return (
        name.toLowerCase().includes(search.toLowerCase()) ||
        code.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [items, search]);

  const totalStock = items.reduce(
    (total, item) => total + (Number(item.currentStock) || 0),
    0
  );

  const getStockStatus = (stock) => {
    if (Number(stock) <= 0) return 'out-stock';
    if (Number(stock) <= 10) return 'low-stock';
    return 'in-stock';
  };

  const getStockLabel = (stock) => {
    if (Number(stock) <= 0) return 'Out of Stock';
    if (Number(stock) <= 10) return 'Low Stock';
    return 'In Stock';
  };

  const handleDetails = (item) => {
    setDetailItem(item);

    localStorage.setItem(
      'itemForTransaction',
      JSON.stringify({
        itemCode: item.itemCode,
        itemName: item.itemName,
      })
    );
  };

  return (
    <div className="inventory-container">

      {/* Header */}
      <div className="inventory-header">
        <div>
          <span className="inventory-eyebrow">
            INVENTORY MANAGEMENT
          </span>

          <h1>Inventory List</h1>

          <p>Manage and monitor your inventory efficiently.</p>
        </div>

        <div className="inventory-header-icon">
          <span>▦</span>
        </div>
      </div>

      {/* Statistics */}
      <div className="inventory-stats">

        <div className="stat-card">
          <div className="stat-icon green-icon">▦</div>
          <div>
            <span>Total Items</span>
            <h2>{items.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon amber-icon">▤</div>
          <div>
            <span>Total Stock Units</span>
            <h2>{totalStock}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange-icon">!</div>
          <div>
            <span>Low Stock Items</span>
            <h2>
              {items.filter(
                item =>
                  Number(item.currentStock) > 0 &&
                  Number(item.currentStock) <= 10
              ).length}
            </h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon red-icon">×</div>
          <div>
            <span>Out of Stock</span>
            <h2>
              {items.filter(
                item => Number(item.currentStock) <= 0
              ).length}
            </h2>
          </div>
        </div>

      </div>

      {/* Inventory Content */}
      <div className="inventory-content">

        <div className="inventory-toolbar">
          <div>
            <h2>All Inventory Items</h2>
            <p>View and manage your available products.</p>
          </div>

          <div className="inventory-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search item name or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="inventory-table-wrapper">
          <table className="inventory-table">

            <thead>
              <tr>
                <th>ITEM DETAILS</th>
                <th>ITEM CODE</th>
                <th>CATEGORY</th>
                <th>CURRENT STOCK</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    Loading inventory...
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    <div className="empty-icon">▦</div>
                    <h3>No inventory items found</h3>
                    <p>Try changing your search keyword.</p>
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item._id}>

                    <td>
                      <div className="product-info">
                        <div className="product-avatar">
                          {(item.itemName || 'I')
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <strong>{item.itemName}</strong>
                          <span>Inventory Product</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="item-code">
                        {item.itemCode}
                      </span>
                    </td>

                    <td>
                      {item.category || 'N/A'}
                    </td>

                    <td>
                      <strong className="stock-number">
                        {item.currentStock ?? 0}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`stock-badge ${getStockStatus(
                          item.currentStock
                        )}`}
                      >
                        <span className="status-dot"></span>
                        {getStockLabel(item.currentStock)}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">

                        <button
                          className="action-btn details-btn"
                          onClick={() => handleDetails(item)}
                        >
                          Details
                        </button>

                        <button
                          className="action-btn edit-btn"
                          onClick={() =>
                            navigate(
                              `/inventoryManager-dashboard/inventory/edit/${item._id}`
                            )
                          }
                        >
                          Edit
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}

            </tbody>
          </table>
        </div>

        <div className="inventory-footer">
          <span>
            Showing <strong>{filteredItems.length}</strong> of{' '}
            <strong>{items.length}</strong> items
          </span>
        </div>

      </div>

      {/* Details Modal */}
      {detailItem && (
        <div
          className="inventory-modal-overlay"
          onClick={() => setDetailItem(null)}
        >
          <div
            className="inventory-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <div>
                <span className="inventory-eyebrow">
                  PRODUCT INFORMATION
                </span>
                <h2>Item Details</h2>
              </div>

              <button
                className="modal-close"
                onClick={() => setDetailItem(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="modal-product-heading">
              <div className="modal-product-avatar">
                {(detailItem.itemName || 'I')
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <h3>{detailItem.itemName}</h3>
                <span>{detailItem.itemCode}</span>
              </div>
            </div>

            <div className="details-grid">

              <div className="detail-field">
                <span>Item Name</span>
                <strong>{detailItem.itemName || 'N/A'}</strong>
              </div>

              <div className="detail-field">
                <span>Item Code</span>
                <strong>{detailItem.itemCode || 'N/A'}</strong>
              </div>

              <div className="detail-field">
                <span>Category</span>
                <strong>{detailItem.category || 'N/A'}</strong>
              </div>

              <div className="detail-field">
                <span>Current Stock</span>
                <strong>
                  {detailItem.currentStock ?? 0} Units
                </strong>
              </div>

              <div className="detail-field">
                <span>Supplier Name</span>
                <strong>
                  {detailItem.supplierInfo?.name || 'N/A'}
                </strong>
              </div>

              <div className="detail-field">
                <span>Supplier Contact</span>
                <strong>
                  {detailItem.supplierInfo?.contact || 'N/A'}
                </strong>
              </div>

            </div>

            <div className="modal-footer">
              <button
                className="modal-edit-btn"
                onClick={() => {
                  setDetailItem(null);
                  navigate(
                    `/inventoryManager-dashboard/inventory/edit/${detailItem._id}`
                  );
                }}
              >
                Edit Item
              </button>

              <button
                className="modal-cancel-btn"
                onClick={() => setDetailItem(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </div>
  );
}

export default InventoryList;
