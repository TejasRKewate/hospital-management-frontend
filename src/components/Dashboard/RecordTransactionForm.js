// import React, { useState, useEffect } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const RecordTransactionForm = ({ userId: propUserId, onSuccess }) => {
//   const [items, setItems] = useState([]);
//   const [itemCode, setItemCode] = useState('');
//   const [itemId, setItemId] = useState(null);
//     const BASE_URL = process.env.REACT_APP_BASE_URL;
//   const [userId, setUserId] = useState(propUserId);
//   const [form, setForm] = useState({
//     transactionType: '',
//     quantity: '',
//     remarks: ''
//   });

//   useEffect(() => {
//    const loadItems = async () => {
//   try {
//     const token = localStorage.getItem('jwt');
//     const res = await fetch(`${BASE_URL}/api/inventory/items`, {
//       headers: { Authorization: `Bearer ${token}` }
//     });

//     if (!res.ok) {
//       // If backend sends 404, treat it as "no items"
//       if (res.status === 404) {
//         setItems([]); 
//         return;
//       }
//       throw new Error(await res.text());
//     }

//     const data = await res.json();
//     setItems(data.items || []); // if no items, this becomes []
//   } catch (err) {
//     toast.error('Failed loading items: ' + err.message);
//   }
// };

//     loadItems();

//     const storedItem = JSON.parse(localStorage.getItem('itemForTransaction'));
//     if (storedItem?.itemCode) {
//       setItemCode(storedItem.itemCode);
//     }

//    if (!propUserId) {
//   const user = JSON.parse(localStorage.getItem('user'));
//   if (user?.userId) setUserId(user.userId); // 👈 fix here
// }


//   }, []);

//   useEffect(() => {
//     const match = items.find(it => it.itemCode === itemCode);
//     setItemId(match?._id || null);
//   }, [itemCode, items]);

//   const handleChange = e => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     const { transactionType, quantity, remarks } = form;

//     if (!transactionType || !quantity || !itemId || !userId) {
//       toast.error("All fields except remarks are required.");
//       return;
//     }

//     try {
//       const res = await fetch(`${BASE_URL}/api/inventory/transactions`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('jwt')}`
//         },
//         body: JSON.stringify({
//           itemId,
//           userId,
//           transactionType,
//           quantity: Number(quantity),
//           remarks
//         })
//       });

//       if (!res.ok) throw new Error(await res.text());
//       const data = await res.json();
//       toast.success(`Transaction recorded: ${data.transaction.transactionType} ${data.transaction.quantity}`);
//       setForm({ transactionType: '', quantity: '', remarks: '' });
//       onSuccess && onSuccess(data.transaction);
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Select Item Code:
//           <select value={itemCode} onChange={e => setItemCode(e.target.value)} required>
//             <option value="">-- Select Code --</option>
//             {items.map(it => (
//               <option key={it._id} value={it.itemCode}>
//                 {it.itemCode} – {it.itemName}
//               </option>
//             ))}
//           </select>
//         </label>

//         <select name="transactionType" value={form.transactionType} onChange={handleChange} required>
//           <option value="">Transaction Type*</option>
//           <option value="In">Stock In</option>
//           <option value="Out">Stock Out</option>
//         </select>

//         <input
//           type="number"
//           name="quantity"
//           value={form.quantity}
//           onChange={handleChange}
//           placeholder="Quantity*"
//           required
//           min="1"
//         />

//         <input
//           type="text"
//           name="remarks"
//           value={form.remarks}
//           onChange={handleChange}
//           placeholder="Remarks (optional)"
//         />

//         <button type="submit">Record Transaction</button>
//       </form>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </>
//   );
// };

// export default RecordTransactionForm;
import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './RecordTransactionForm.css'
import {
  ArrowLeftRight,
  Package,
  QrCode,
  TrendingUp,
  TrendingDown,
  Hash,
  FileText,
  CheckCircle2,
  RotateCcw,
  Info
} from 'lucide-react';
import './RecordTransactionForm.css';

const RecordTransactionForm = ({ userId: propUserId, onSuccess }) => {
  const [items, setItems] = useState([]);
  const [itemCode, setItemCode] = useState('');
  const [itemId, setItemId] = useState(null);
  const [loadingItems, setLoadingItems] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [userId, setUserId] = useState(propUserId);
  const [form, setForm] = useState({
    transactionType: '',
    quantity: '',
    remarks: ''
  });

  useEffect(() => {
    const loadItems = async () => {
      setLoadingItems(true);
      try {
        const token = localStorage.getItem('jwt');
        const res = await fetch(`${BASE_URL}/api/inventory/items`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (!res.ok) {
          if (res.status === 404) {
            setItems([]);
            return;
          }
          throw new Error(await res.text());
        }

        const data = await res.json();
        setItems(data.items || []);
      } catch (err) {
        toast.error('Failed loading items: ' + err.message);
      } finally {
        setLoadingItems(false);
      }
    };

    loadItems();

    try {
      const storedItem = JSON.parse(localStorage.getItem('itemForTransaction'));
      if (storedItem?.itemCode) {
        setItemCode(storedItem.itemCode);
      }
    } catch {
      // Ignore malformed localStorage value
    }

    if (!propUserId) {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.userId) setUserId(user.userId);
      } catch {
        // Ignore malformed localStorage value
      }
    }
  }, [BASE_URL, propUserId]);

  const selectedItem = items.find((it) => it.itemCode === itemCode) || null;

  useEffect(() => {
    setItemId(selectedItem?._id || null);
  }, [selectedItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeSelect = (type) => {
    setForm((prev) => ({ ...prev, transactionType: type }));
  };

  const handleReset = () => {
    setItemCode('');
    setForm({ transactionType: '', quantity: '', remarks: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { transactionType, quantity, remarks } = form;

    if (!transactionType || !quantity || !itemId || !userId) {
      toast.error('All fields except remarks are required.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${BASE_URL}/api/inventory/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('jwt')}`
        },
        body: JSON.stringify({
          itemId,
          userId,
          transactionType,
          quantity: Number(quantity),
          remarks
        })
      });

      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      toast.success(
        `Transaction recorded: ${data.transaction.transactionType} ${data.transaction.quantity}`
      );
      setForm({ transactionType: '', quantity: '', remarks: '' });
      onSuccess && onSuccess(data.transaction);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rtf-wrapper">
      {/* Page Header */}
      <div className="rtf-page-header">
        <div>
          <h2 className="rtf-page-title">Record Transaction</h2>
          <p className="rtf-page-subtitle">
            Log stock additions or deductions for hospital inventory items.
          </p>
        </div>
        <div className="rtf-header-badge" aria-hidden="true">
          <ArrowLeftRight size={24} />
        </div>
      </div>

      {/* Main Card */}
      <div className="rtf-card">
        <form onSubmit={handleSubmit} className="rtf-form">
          {/* Section 1: Item & Type (Green Theme) */}
          <div className="rtf-section rtf-section--green">
            <div className="rtf-section-header">
              <div className="rtf-section-icon rtf-section-icon--green">
                <Package size={20} />
              </div>
              <div>
                <h3 className="rtf-section-title">Item &amp; Movement Type</h3>
                <p className="rtf-section-desc">
                  Choose the inventory product and specify Stock In or Stock Out.
                </p>
              </div>
            </div>

            <div className="rtf-grid">
              {/* Select Item Code */}
              <div className="rtf-field rtf-field--full">
                <label htmlFor="itemCode" className="rtf-label">
                  <QrCode size={16} className="rtf-label-icon" />
                  Select Item Code <span className="rtf-required">*</span>
                </label>
                <div className="rtf-input-wrap">
                  <select
                    id="itemCode"
                    value={itemCode}
                    onChange={(e) => setItemCode(e.target.value)}
                    className="rtf-input rtf-select"
                    disabled={loadingItems}
                    required
                  >
                    <option value="">
                      {loadingItems ? 'Loading inventory items...' : '-- Select Item Code --'}
                    </option>
                    {items.map((it) => (
                      <option key={it._id} value={it.itemCode}>
                        {it.itemCode} – {it.itemName}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedItem && (
                  <div className="rtf-item-preview">
                    <Info size={16} className="rtf-preview-icon" />
                    <span>
                      Selected: <strong>{selectedItem.itemName}</strong> ({selectedItem.itemCode})
                      {selectedItem.quantity !== undefined && (
                        <>
                          {' '}
                          • Current Stock: <strong>{selectedItem.quantity}</strong>
                          {selectedItem.unit ? ` ${selectedItem.unit}` : ''}
                        </>
                      )}
                    </span>
                  </div>
                )}
              </div>

              {/* Transaction Type Toggle Cards */}
              <div className="rtf-field rtf-field--full">
                <span className="rtf-label">
                  Transaction Type <span className="rtf-required">*</span>
                </span>
                <div className="rtf-type-grid" role="radiogroup" aria-label="Transaction Type">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.transactionType === 'In'}
                    onClick={() => handleTypeSelect('In')}
                    className={`rtf-type-card rtf-type-card--in ${
                      form.transactionType === 'In' ? 'is-active' : ''
                    }`}
                  >
                    <span className="rtf-type-icon rtf-type-icon--in">
                      <TrendingUp size={20} />
                    </span>
                    <span className="rtf-type-content">
                      <strong>Stock In</strong>
                      <small>Add incoming units to inventory</small>
                    </span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={form.transactionType === 'Out'}
                    onClick={() => handleTypeSelect('Out')}
                    className={`rtf-type-card rtf-type-card--out ${
                      form.transactionType === 'Out' ? 'is-active' : ''
                    }`}
                  >
                    <span className="rtf-type-icon rtf-type-icon--out">
                      <TrendingDown size={20} />
                    </span>
                    <span className="rtf-type-content">
                      <strong>Stock Out</strong>
                      <small>Deduct issued or used units</small>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Quantity & Remarks (Amber Theme) */}
          <div className="rtf-section rtf-section--amber">
            <div className="rtf-section-header">
              <div className="rtf-section-icon rtf-section-icon--amber">
                <Hash size={20} />
              </div>
              <div>
                <h3 className="rtf-section-title">Quantity &amp; Notes</h3>
                <p className="rtf-section-desc">
                  Enter the transaction quantity and any optional reference remarks.
                </p>
              </div>
            </div>

            <div className="rtf-grid">
              {/* Quantity */}
              <div className="rtf-field">
                <label htmlFor="quantity" className="rtf-label">
                  <Hash size={16} className="rtf-label-icon rtf-label-icon--amber" />
                  Quantity <span className="rtf-required">*</span>
                </label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="Enter quantity (e.g. 25)"
                  className="rtf-input rtf-input--amber"
                  required
                  min="1"
                />
              </div>

              {/* Remarks */}
              <div className="rtf-field">
                <label htmlFor="remarks" className="rtf-label">
                  <FileText size={16} className="rtf-label-icon rtf-label-icon--amber" />
                  Remarks <span className="rtf-optional">(Optional)</span>
                </label>
                <input
                  id="remarks"
                  type="text"
                  name="remarks"
                  value={form.remarks}
                  onChange={handleChange}
                  placeholder="e.g. Issued to ICU Ward / Batch #402"
                  className="rtf-input rtf-input--amber"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="rtf-actions">
            <button
              type="button"
              onClick={handleReset}
              className="rtf-btn rtf-btn--secondary"
              disabled={submitting}
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              type="submit"
              className={`rtf-btn ${
                form.transactionType === 'Out' ? 'rtf-btn--amber' : 'rtf-btn--green'
              }`}
              disabled={submitting}
            >
              <CheckCircle2 size={17} />
              {submitting ? 'Recording...' : 'Record Transaction'}
            </button>
          </div>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default RecordTransactionForm;