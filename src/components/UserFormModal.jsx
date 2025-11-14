import { useState, useEffect } from "react";
import { createUser, updateUser } from "../services/userApi";
// นำเข้า CSS หรือใช้ Modal CSS ที่มีอยู่

export default function UserFormModal({ onClose, onSaved, editData }) {

  const [form, setForm] = useState({
    username: "",
    email: "",      // <<<<<<<< เพิ่ม Email
    password: "",   // <<<<<<<< เพิ่ม Password
    role: "",       // <<<<<<<< เก็บ Role
    // ลบ fname, lname, status ที่ไม่จำเป็นออก
  });

  useEffect(() => {
    if (editData) {
      // โหมดแก้ไข: ใช้ข้อมูลเดิม แต่ล้าง password ทิ้ง
      setForm({
        ...editData,
        password: "" // ไม่แสดงรหัสผ่านเดิมในฟอร์มแก้ไข
      });
    }
  }, [editData]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
    // 1. ตรวจสอบข้อมูลเบื้องต้น
    if (!form.username || !form.email || !form.role) {
      alert("กรุณากรอก Username, Email, และ Role");
      return;
    }
    
    // 2. ตรวจสอบรหัสผ่าน: ต้องกรอกรหัสผ่านเมื่อเพิ่มผู้ใช้ใหม่
    if (!editData && !form.password) {
      alert("กรุณากรอกรหัสผ่านสำหรับผู้ใช้ใหม่");
      return;
    }

    try {
        if (editData) {
          // โหมดแก้ไข: ส่งข้อมูลที่ update เท่านั้น
          const payload = { 
              ...form, 
              // กรอง password ออกไปจาก payload หาก password เป็นค่าว่าง (ไม่ต้องการเปลี่ยน)
              ...(form.password ? {} : { password: undefined }) 
          };
          await updateUser(editData.id, payload);
        } else {
          // โหมดเพิ่มใหม่: ส่งข้อมูลทั้งหมดรวมถึง password
          await createUser(form);
        }

        onSaved();
    } catch (error) {
        alert("บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
        console.error("Save Error:", error);
    }
  }

  return (
    <div className="modal-backdrop">
      {/* 🛑 เพิ่ม class เพื่อควบคุมการจัดเรียง Input (ถ้าไม่มีใน CSS) */}
      <div className="modal-box user-form-content"> 

        <h3>{editData ? "แก้ไขผู้ใช้" : "เพิ่มผู้ใช้ใหม่"}</h3>

        {/* จัดเรียง Input ให้เรียงลงมา */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '20px' }}>
            <input 
              name="username" 
              placeholder="Username" 
              value={form.username} 
              onChange={handleChange}
            />
            
            <input 
              name="email" 
              placeholder="Email" 
              value={form.email} 
              onChange={handleChange}
            />

            <input 
              name="password" 
              type="password" 
              placeholder={editData ? "เปลี่ยนรหัสผ่าน (ว่างไว้ถ้าไม่เปลี่ยน)" : "Password"} 
              value={form.password} 
              onChange={handleChange}
            />

           
        </div>
        
        {/* Buttons */}
        <div className="modal-btn-row">
          <button className="btn btn-green" onClick={handleSubmit}>บันทึก</button>
          <button className="btn btn-red" onClick={onClose}>ยกเลิก</button>
        </div>
      </div>
    </div>
  );
}