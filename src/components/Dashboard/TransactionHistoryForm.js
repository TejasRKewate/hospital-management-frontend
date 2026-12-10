// import React, { useState, useEffect } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const TransactionHistoryForm = () => {
//   const [items, setItems] = useState([]);
//   const [selectedCode, setSelectedCode] = useState('');
//   const [itemId, setItemId] = useState(null);
//   const [transactions, setTransactions] = useState([]);
//   const [loadingItems, setLoadingItems] = useState(true);
//   const [loadingTxns, setLoadingTxns] = useState(false);
//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   useEffect(() => {
//     const loadItems = async () => {
//       try {
//         const token = localStorage.getItem('jwt');
//         const res = await fetch(`${BASE_URL}/api/inventory/items`, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         if (!res.ok) throw new Error(await res.text());
//         const data = await res.json();
//         setItems(data.items || []);
//       } catch (err) {
//         toast.error('Failed loading items: ' + err.message);
//       } finally {
//         setLoadingItems(false);
//       }
//     };
//     loadItems();
//   }, []);

//   useEffect(() => {
//     const match = items.find(it => it.itemCode === selectedCode);
//     setItemId(match?._id || null);
//     setTransactions([]);
//   }, [selectedCode, items]);

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!itemId) {
//       toast.error('Please select a valid item by code.');
//       return;
//     }
//     try {
//       setLoadingTxns(true);
//       const token = localStorage.getItem('jwt');
//       const res = await fetch(`${BASE_URL}/api/inventory/transactions/${itemId}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       if (!res.ok) throw new Error(await res.text());
//       const data = await res.json();
//       setTransactions(data.transactions || []);
//       toast.success(`${data.transactions.length} record(s) found`);
//     } catch (err) {
//       toast.error('Fetch failed: ' + err.message);
//     } finally {
//       setLoadingTxns(false);
//     }
//   };

//   return (
//     <div className="txn-container">
//       {/* Internal CSS */}
//       <style>{`
//         .txn-container {
//           max-width: 1000px;
//           margin: 1rem auto;
//           padding: 1rem;
//         }
//         form {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 0.75rem;
//           align-items: center;
//           margin-bottom: 1rem;
//         }
//         label {
//           flex: 1;
//           min-width: 200px;
//         }
//         select {
//           width: 100%;
//           padding: 0.5rem;
//           margin-top: 0.25rem;
//           font-size: 1rem;
//         }
//         button {
//           padding: 0.6rem 1rem;
//           background: #1976d2;
//           color: #fff;
//           border: none;
//           border-radius: 6px;
//           cursor: pointer;
//         }
//         button:disabled {
//           background: #ccc;
//           cursor: not-allowed;
//         }
//         table {
//           width: 100%;
//           border-collapse: collapse;
//           margin-top: 1rem;
//         }
//         th, td {
//           border: 1px solid #ddd;
//           padding: 8px;
//           text-align: left;
//           white-space: nowrap;
//         }
//         th {
//           background-color: #f5f5f5;
//           font-weight: bold;
//         }
//         .table-wrapper {
//           overflow-x: auto;
//         }
//         /* Mobile responsive */
//         @media (max-width: 768px) {
//           form {
//             flex-direction: column;
//             align-items: stretch;
//           }
//           table, thead, tbody, th, td, tr {
//             display: block;
//           }
//           thead {
//             display: none;
//           }
//           tr {
//             margin-bottom: 1rem;
//             border: 1px solid #ddd;
//             border-radius: 8px;
//             padding: 8px;
//             background: #fafafa;
//           }
//           td {
//             border: none;
//             display: flex;
//             justify-content: space-between;
//             padding: 6px 8px;
//           }
//           td::before {
//             content: attr(data-label);
//             font-weight: bold;
//           }
//         }
//       `}</style>

//       <h3>Fetch Transaction History by Item Code</h3>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Select Item Code:
//           <select
//             value={selectedCode}
//             onChange={e => setSelectedCode(e.target.value)}
//             disabled={loadingItems}
//             required
//           >
//             <option value="">-- choose code --</option>
//             {items.map(it => (
//               <option key={it._id} value={it.itemCode}>
//                 {it.itemCode} – {it.itemName}
//               </option>
//             ))}
//           </select>
//         </label>
//         <button type="submit" disabled={!selectedCode || loadingItems}>
//           Get Transactions
//         </button>
//       </form>

//       {loadingItems && <p>Loading items…</p>}
//       {loadingTxns && <p>Loading transactions…</p>}

//       {transactions.length > 0 && (
//         <div className="table-wrapper">
//           <table>
//             <thead>
//               <tr>
//                 <th>Date</th>
//                 <th>Type</th>
//                 <th>Quantity</th>
//                 <th>Remarks</th>
//                 <th>User</th>
//               </tr>
//             </thead>
//             <tbody>
//               {transactions.map(txn => (
//                 <tr key={txn._id}>
//                   <td data-label="Date">{new Date(txn.createdAt).toLocaleString()}</td>
//                   <td data-label="Type">{txn.transactionType}</td>
//                   <td data-label="Quantity">{txn.quantity}</td>
//                   <td data-label="Remarks">{txn.remarks || '-'}</td>
//                   <td data-label="User">
//                     {txn.userId?.name || 'Unknown'} ({txn.userId?.role || 'N/A'})
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
//   );
// };

// export default TransactionHistoryForm;


import React, { useState, useEffect, useMemo } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  History,
  QrCode,
  Search,
  Loader2,
  TrendingUp,
  TrendingDown,
  Calendar,
  Hash,
  FileText,
  User,
  Inbox,
  Package
} from 'lucide-react';
import './TransactionHistoryForm.css';

const TransactionHistoryForm = () => {
  const [items, setItems] = useState([]);
  const [selectedCode, setSelectedCode] = useState('');
  const [itemId, setItemId] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const [loadingTxns, setLoadingTxns] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const loadItems = async () => {
      try {
        const token = localStorage.getItem('jwt');
        const res = await fetch(`${BASE_URL}/api/inventory/items`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        setItems(data.items || []);
      } catch (err) {
        toast.error('Failed loading items: ' + err.message);
      } finally {
        setLoadingItems(false);
      }
    };
    loadItems();
  }, [BASE_URL]);

  const selectedItem = useMemo(
    () => items.find((it) => it.itemCode === selectedCode) || null,
    [items, selectedCode]
  );

  useEffect(() => {
    setItemId(selectedItem?._id || null);
    setTransactions([]);
    setHasSearched(false);
  }, [selectedItem]);

  const summary = useMemo(() => {
    return transactions.reduce(
      (acc, txn) => {
        const qty = Number(txn.quantity) || 0;
        if (txn.transactionType?.toLowerCase() === 'in') {
          acc.totalIn += qty;
        } else {
          acc.totalOut += qty;
        }
        return acc;
      },
      { totalIn: 0, totalOut: 0 }
    );
  }, [transactions]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!itemId) {
      toast.error('Please select a valid item by code.');
      return;
    }

    try {
      setLoadingTxns(true);
      setHasSearched(true);
      const token = localStorage.getItem('jwt');
      const res = await fetch(`${BASE_URL}/api/inventory/transactions/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      const list = data.transactions || [];
      setTransactions(list);
      toast.success(`${list.length} record(s) found`);
    } catch (err) {
      toast.error('Fetch failed: ' + err.message);
    } finally {
      setLoadingTxns(false);
    }
  };

  return (
    <div className="thf-wrapper">
      {/* Page Header */}
      <div className="thf-page-header">
        <div>
          <h2 className="thf-page-title">Transaction History</h2>
          <p className="thf-page-subtitle">
            View stock movement logs by item code across your hospital inventory.
          </p>
        </div>
        <div className="thf-header-badge" aria-hidden="true">
          <History size={24} />
        </div>
      </div>

      {/* Filter Card */}
      <div className="thf-card thf-filter-card">
        <div className="thf-section-header">
          <div className="thf-section-icon thf-section-icon--green">
            <Package size={20} />
          </div>
          <div>
            <h3 className="thf-section-title">Fetch History by Item Code</h3>
            <p className="thf-section-desc">
              Select an item below to retrieve its complete Stock In and Stock Out log.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="thf-form">
          <div className="thf-field">
            <label htmlFor="thf-item-select" className="thf-label">
              <QrCode size={16} className="thf-label-icon" />
              Select Item Code
            </label>
            <select
              id="thf-item-select"
              value={selectedCode}
              onChange={(e) => setSelectedCode(e.target.value)}
              disabled={loadingItems}
              className="thf-select"
              required
            >
              <option value="">
                {loadingItems ? 'Loading inventory items...' : '-- Choose Item Code --'}
              </option>
              {items.map((it) => (
                <option key={it._id} value={it.itemCode}>
                  {it.itemCode} – {it.itemName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="thf-btn"
            disabled={!selectedCode || loadingItems || loadingTxns}
          >
            {loadingTxns ? (
              <>
                <Loader2 size={17} className="thf-spin" />
                Fetching...
              </>
            ) : (
              <>
                <Search size={17} />
                Get Transactions
              </>
            )}
          </button>
        </form>
      </div>

      {/* Loading State */}
      {loadingTxns && (
        <div className="thf-card thf-state-box">
          <Loader2 size={28} className="thf-spin thf-state-icon--green" />
          <p>Loading transaction records...</p>
        </div>
      )}

      {/* Empty State */}
      {!loadingTxns && hasSearched && transactions.length === 0 && (
        <div className="thf-card thf-state-box">
          <div className="thf-empty-icon">
            <Inbox size={28} />
          </div>
          <h4>No Transactions Found</h4>
          <p>
            There are no recorded stock movements for{' '}
            <strong>{selectedItem?.itemName || selectedCode}</strong> yet.
          </p>
        </div>
      )}

      {/* Results Table Card */}
      {!loadingTxns && transactions.length > 0 && (
        <div className="thf-card thf-results-card">
          {/* Summary Bar */}
          <div className="thf-summary-bar">
            <div className="thf-summary-title">
              <strong>{selectedItem?.itemName}</strong>
              <span className="thf-code-pill">{selectedCode}</span>
              <span className="thf-count-text">({transactions.length} records)</span>
            </div>

            <div className="thf-summary-pills">
              <span className="thf-stat-pill thf-stat-pill--in">
                <TrendingUp size={15} />
                Total In: <strong>{summary.totalIn}</strong>
              </span>
              <span className="thf-stat-pill thf-stat-pill--out">
                <TrendingDown size={15} />
                Total Out: <strong>{summary.totalOut}</strong>
              </span>
            </div>
          </div>

          {/* Responsive Table */}
          <div className="thf-table-wrapper">
            <table className="thf-table">
              <thead>
                <tr>
                  <th>
                    <span className="thf-th-inner">
                      <Calendar size={14} /> Date
                    </span>
                  </th>
                  <th>Type</th>
                  <th>
                    <span className="thf-th-inner">
                      <Hash size={14} /> Quantity
                    </span>
                  </th>
                  <th>
                    <span className="thf-th-inner">
                      <FileText size={14} /> Remarks
                    </span>
                  </th>
                  <th>
                    <span className="thf-th-inner">
                      <User size={14} /> User
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => {
                  const isStockIn = txn.transactionType?.toLowerCase() === 'in';
                  return (
                    <tr key={txn._id}>
                      <td data-label="Date" className="thf-td-date">
                        {new Date(txn.createdAt).toLocaleString()}
                      </td>
                      <td data-label="Type">
                        <span
                          className={`thf-type-badge ${
                            isStockIn ? 'thf-type-badge--in' : 'thf-type-badge--out'
                          }`}
                        >
                          {isStockIn ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {isStockIn ? 'Stock In' : 'Stock Out'}
                        </span>
                      </td>
                      <td data-label="Quantity" className="thf-td-qty">
                        {isStockIn ? '+' : '-'}
                        {txn.quantity}
                      </td>
                      <td data-label="Remarks" className="thf-td-remarks">
                        {txn.remarks || '—'}
                      </td>
                      <td data-label="User">
                        <div className="thf-user-cell">
                          <span className="thf-user-name">{txn.userId?.name || 'Unknown'}</span>
                          <span className="thf-user-role">{txn.userId?.role || 'N/A'}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default TransactionHistoryForm;