// import React, { useState } from 'react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// function InventoryForm() {
//   const BASE_URL = process.env.REACT_APP_BASE_URL;

//   const [form, setForm] = useState({
//     itemName: '',
//     itemCode: '',
//     category: '',
//     unitOfMeasurement: '',
//     minStockLevel: '',
//     maxStockLevel: '',
//     supplierInfo: { name: '', contact: '' },
//     currentStock: '',
//   });

//   const handleChange = e => {
//     const { name, value } = e.target;
//     if (name.startsWith('supplierInfo.')) {
//       setForm(prev => ({
//         ...prev,
//         supplierInfo: { ...prev.supplierInfo, [name.split('.')[1]]: value }
//       }));
//     } else {
//       setForm(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const validateForm = () => {
//     if (!form.itemName || !form.itemCode || !form.category ||
//         !form.unitOfMeasurement || form.minStockLevel === '' ||
//         form.maxStockLevel === '' ||
//         !form.supplierInfo.name || !form.supplierInfo.contact) {
//       toast.error("Please fill in all required fields.");
//       return false;
//     }

//     const contact = form.supplierInfo.contact;
//     if (!/^\d{10}$/.test(contact)) {
//       toast.error("Supplier contact must be exactly 10 digits.");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async e => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const token = localStorage.getItem('jwt');
//     const body = {
//       ...form,
//       minStockLevel: Number(form.minStockLevel),
//       maxStockLevel: Number(form.maxStockLevel),
//       currentStock: form.currentStock ? Number(form.currentStock) : undefined,
//     };

//     try {
//       const res = await fetch(`${BASE_URL}/api/inventory/items`, {
//         method: 'POST',
//         headers: { 
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}` 
//         },
//         body: JSON.stringify(body),
//       });

//       if (!res.ok) throw new Error(await res.text());

//       const data = await res.json();
//       toast.success(`Item created: ${data.item.itemName}`);
//       setForm({
//         itemName: '',
//         itemCode: '',
//         category: '',
//         unitOfMeasurement: '',
//         minStockLevel: '',
//         maxStockLevel: '',
//         supplierInfo: { name: '', contact: '' },
//         currentStock: '',
//       });
//     } catch (err) {
//     if (err.message.includes('duplicate key')) {
//   toast.error("Item code already exists. Please use a different code.");
// }
//     }


//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <input name="itemName" value={form.itemName} onChange={handleChange} placeholder="Item Name*" required />
//         <input name="itemCode" value={form.itemCode} onChange={handleChange} placeholder="Item Code*" required />
//         <select name="category" value={form.category} onChange={handleChange} required>
//           <option value="">Category*</option>
//           <option value="Surgical Consumable">Surgical Consumable</option>
//           <option value="Equipment">Equipment</option>
//           <option value="Office Supplies">Office Supplies</option>
//         </select>
//         <input name="unitOfMeasurement" value={form.unitOfMeasurement} onChange={handleChange} placeholder="Unit of Measurement*" required />
//         <input name="minStockLevel" type="number" value={form.minStockLevel} onChange={handleChange} placeholder="Min Stock Level*" required />
//         <input name="maxStockLevel" type="number" value={form.maxStockLevel} onChange={handleChange} placeholder="Max Stock Level*" required />

//         <input name="supplierInfo.name" value={form.supplierInfo.name} onChange={handleChange} placeholder="Supplier Name*" required />
//         <input name="supplierInfo.contact" value={form.supplierInfo.contact} onChange={handleChange} placeholder="Supplier Contact (10 digits)*" required />

//         <input name="currentStock" type="number" value={form.currentStock} onChange={handleChange} placeholder="Current Stock" />
//         <button type="submit">Create Item</button>
//       </form>
//       <ToastContainer position="top-right" autoClose={3000} />
//     </>
//   );
// }

// export default InventoryForm;


import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {Package, PackagePlus, Save, Truck, Boxes} from 'lucide-react'
import './InventoryForm.css'

function InventoryForm() {
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  const initialForm = {
    itemName: "",
    itemCode: "",
    category: "",
    unitOfMeasurement: "",
    minStockLevel: "",
    maxStockLevel: "",
    supplierInfo: {
      name: "",
      contact: "",
    },
    currentStock: "",
  };

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("supplierInfo.")) {
      const field = name.split(".")[1];

      setForm((prev) => ({
        ...prev,
        supplierInfo: {
          ...prev.supplierInfo,
          [field]: value,
        },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const validateForm = () => {
    if (
      !form.itemName.trim() ||
      !form.itemCode.trim() ||
      !form.category ||
      !form.unitOfMeasurement.trim() ||
      form.minStockLevel === "" ||
      form.maxStockLevel === "" ||
      !form.supplierInfo.name.trim() ||
      !form.supplierInfo.contact.trim()
    ) {
      toast.error("Please fill in all required fields.");
      return false;
    }

    const minStock = Number(form.minStockLevel);
    const maxStock = Number(form.maxStockLevel);
    const currentStock = Number(form.currentStock || 0);

    if (minStock < 0 || maxStock < 0 || currentStock < 0) {
      toast.error("Stock values cannot be negative.");
      return false;
    }

    if (minStock > maxStock) {
      toast.error("Minimum stock cannot exceed maximum stock.");
      return false;
    }

    if (!/^\d{10}$/.test(form.supplierInfo.contact)) {
      toast.error("Supplier contact must be exactly 10 digits.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // IMPORTANT: Must match the key used during login.
    const token = localStorage.getItem("jwt");

    if (!token) {
      toast.error("Authentication token missing. Please log in again.");
      console.error("JWT not found in localStorage.");
      return;
    }

    if (!BASE_URL) {
      toast.error("API base URL is not configured.");
      console.error("REACT_APP_BASE_URL is undefined.");
      return;
    }

    const body = {
      ...form,
      itemName: form.itemName.trim(),
      itemCode: form.itemCode.trim(),
      unitOfMeasurement: form.unitOfMeasurement.trim(),
      minStockLevel: Number(form.minStockLevel),
      maxStockLevel: Number(form.maxStockLevel),
      currentStock:
        form.currentStock === "" ? undefined : Number(form.currentStock),
    };

    setLoading(true);

    try {
      const res = await fetch(
        `${BASE_URL.replace(/\/$/, "")}/api/inventory/items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(body),
        }
      );

      const responseData = await res.json().catch(() => null);

      console.log("Inventory API status:", res.status);
      console.log("Inventory API response:", responseData);

      if (!res.ok) {
        throw new Error(
          responseData?.message ||
          responseData?.error ||
          `Request failed with status ${res.status}`
        );
      }

      toast.success(
        `Item created: ${responseData?.item?.itemName || body.itemName}`
      );

      setForm(initialForm);

    } catch (error) {
      console.error("Inventory creation error:", error);
      toast.error(error.message || "Failed to create inventory item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="inventory-page">
    <div className="inventory-header">
    <div>
      <h1>Create Inventory Item</h1>
      <p>Add and manage your inventory products.</p>
    </div>
    <div className="inventory-header-icon">
      <PackagePlus />
    </div>
    </div>
        <div className="inventory-container">
      <form className="inventory-form" onSubmit={handleSubmit}>

        <section className="form-section">
          <div className="section-heading">
            <div className="section-icon">
              <Package/>
            </div>
            <div>
              <h3>Basic Information</h3>
              <p>Enter items details  and classification</p>
            </div>
          </div>

          <div className="form-grid form-group">
            <input
          name="itemName"
          value={form.itemName}
          onChange={handleChange}
          placeholder="Item Name*"
          required
        />

        <input
          name="itemCode"
          value={form.itemCode}
          onChange={handleChange}
          placeholder="Item Code*"
          required
        />

         <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Category*</option>
          <option value="Surgical Consumable">Surgical Consumable</option>
          <option value="Equipment">Equipment</option>
          <option value="Office Supplies">Office Supplies</option>
        </select>

        <input
          name="unitOfMeasurement"
          value={form.unitOfMeasurement}
          onChange={handleChange}
          placeholder="Unit of Measurement*"
          required
        />
          </div>
          </section>
        
        <section className="form-section supplier-section">
          <div className="section-heading">
            <div className="section-icon">
              <Truck/>
            </div>
            <div>
              <h3>Supplier Information</h3>
            <p>Enter supplier contact details.</p>
            </div>
          </div>

          <div className="form-grid form-group">

          <input
          name="supplierInfo.name"
          value={form.supplierInfo.name}
          onChange={handleChange}
          placeholder="Supplier Name*"
          required
        />

        <input
          name="supplierInfo.contact"
          type="tel"
          maxLength="10"
          value={form.supplierInfo.contact}
          onChange={handleChange}
          placeholder="Supplier Contact (10 digits)*"
          required
        />
          </div>
        </section>

          <section className="form-section stock-card">
              <div className="section-heading">
          <div className="section-icon">
            <Boxes />
          </div>
          <div>
            <h3>Stock Information</h3>
            <p>Set inventory stock limits.</p>
          </div>
        </div>


            <div className="form-grid form-group">
                      <input
          name="minStockLevel"
          type="number"
          min="0"
          value={form.minStockLevel}
          onChange={handleChange}
          placeholder="Min Stock Level*"
          required
        />

        <input
          name="maxStockLevel"
          type="number"
          min="0"
          value={form.maxStockLevel}
          onChange={handleChange}
          placeholder="Max Stock Level*"
          required
        />

        <input
          name="currentStock"
          type="number"
          min="0"
          value={form.currentStock}
          onChange={handleChange}
          placeholder="Current Stock"
        />
        
            </div>
          </section>

         <div className="form-footer">
        <button type="submit" className="btn-primary" disabled={loading}>
          <Save size={18} />
          {loading ? "Creating..." : "Create Item"}
        </button>
      </div>
        {/* <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Item"}
        </button> */}
      </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </>
  );
}

export default InventoryForm;
