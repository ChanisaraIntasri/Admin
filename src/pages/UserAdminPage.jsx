import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userApi";
import UserFormModal from "../components/UserFormModal";

export default function UserAdminPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [openForm, setOpenForm] = useState(false);
  const [editData, setEditData] = useState(null);

  // โหลดข้อมูลผู้ใช้
  async function loadUsers() {
    const data = await getUsers(search);
    if (!Array.isArray(data)) {
      console.warn("⚠ getUsers() did NOT return array:", data);
      setUsers([]);
      return;
    }
    setUsers(data);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const safeUsers = Array.isArray(users) ? users : [];

  return (
    <div className="admin-wrapper"> 
      {/* ส่วนหัวของหน้า */}
      <div className="admin-header">
        <h1>ผู้ดูแลระบบ</h1>
      </div>

      {/* Tabs เหมือนภาพตัวอย่าง */}
      <div className="admin-tabs">
        <button className="tab active">จัดการผู้ใช้</button>
      </div>

      {/* กล่องข้อมูล */}
      <div className="admin-card">
        {/* กล่องค้นหา */}
        <div className="search-row">
          <input
            className="search-input"
            placeholder=" "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-green" onClick={loadUsers}>ค้นหา</button>
          
          <button
            className="btn btn-blue"
            style={{ marginLeft: "auto" }}
            onClick={() => {
              setEditData(null);
              setOpenForm(true);
            }}
          >
            + เพิ่ม User ใหม่
          </button>
        </div>

        {/* ตาราง */}
        <table className="user-table">
          <thead>
            <tr>
              {/* หัวตาราง: ตรงกับคอลัมน์ในฐานข้อมูล (id, username, email, role) */}
              <th style={{ width: '10%' }}>ID</th>
              <th style={{ width: '25%' }}>Username</th>
              <th style={{ width: '25%' }}>Email</th> {/* เพิ่มพื้นที่ให้ Email */}
              <th style={{ width: '10%' }}>Role</th>
              <th style={{ width: '30%' }}>จัดการ</th> {/* ลดพื้นที่ จัดการ ให้สมดุล */}
            </tr>
          </thead>

          <tbody>
            {safeUsers.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "16px" }}>
                  ไม่มีข้อมูล
                </td>
              </tr>
            ) : (
              safeUsers.map((u) => (
                <tr key={u.id}>
                  {/* แสดงข้อมูลให้ตรงตามหัวตารางจากฐานข้อมูล */}
                  <td>{u.id}</td>                      {/* ID */}
                  <td>{u.username}</td>                  {/* Username */}
                  <td>{u.email}</td>                     {/* Email */}
                  <td>{u.role}</td>                      {/* Role */}

                  <td>
                    {/* ปุ่มจัดการ (ใช้คลาส btn-group เพื่อจัดเรียง) */}
                    <div className="btn-group">
                      <button
                        className="btn btn-blue"
                        onClick={() => {
                          setEditData(u);
                          setOpenForm(true);
                        }}
                      >
                        แก้ไข
                      </button>

                      <button
                        className="btn btn-red"
                        onClick={async () => {
                          if (!confirm("ต้องการลบหรือไม่?")) return;
                          // u.id คือ primary key ที่ใช้ในการลบ
                          await deleteUser(u.id); 
                          loadUsers();
                        }}
                      >
                        ลบ
                      </button>
                      
                      <button className="btn btn-green">เปลี่ยนรหัสผ่าน</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {openForm && (
        <UserFormModal
          onClose={() => setOpenForm(false)}
          onSaved={() => {
            setOpenForm(false);
            loadUsers();
          }}
          editData={editData}
        />
      )}
    </div>
  );
}