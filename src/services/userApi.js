import axios from "axios";

// สมมติว่า VITE_API_USERS คือ 'https://latricia-nonodoriferous-snoopily.ngrok-free.dev/crud/api/users'
// ถ้า VITE_API_USERS ยังไม่รวม '/api/users' ให้ปรับในไฟล์ .env หรือปรับโค้ดนี้
const API = import.meta.env.VITE_API_USERS;

// =========================
// 1) GET USERS (อ่านและค้นหา)
// =========================
export async function getUsers(search = "") {
  try {
    let endpoint = `${API}/read.php`; // ใช้ read.php เป็น default
    let params = {};

    // ถ้ามีการค้นหา ให้เปลี่ยนไปใช้ search.php
    if (search) {
      endpoint = `${API}/search.php`;
      params = { keyword: search }; // API ของคุณใช้ keyword
    }

    const res = await axios.get(endpoint, {
      params: params
    });

    // ป้องกัน API รูปแบบไม่ตรง (ตรวจสอบโครงสร้างข้อมูลที่ API คืนมา)
    const data = res?.data;

    // ตรวจว่ามี data แบบ array ไหม (ปรับตาม API ของคุณ)
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.users)) return data.users;
    if (Array.isArray(data?.records)) return data.records; // บาง API อาจใช้ 'records'
    if (Array.isArray(data?.result)) return data.result;

    return []; // ถ้าไม่มี array เลย
  } catch (err) {
    console.error("❌ API ERROR (getUsers/search):", err);
    return []; // ป้องกันหน้าเว็บร่วง
  }
}

// =========================
// 2) DELETE USER
// =========================
export async function deleteUser(id) {
  try {
    // ใช้ delete.php
    // API ของคุณดูเหมือนจะต้องการ id ใน body หรือ form data
    // แต่สำหรับ PHP/REST มักจะใช้ DELETE method ที่ URL หรือ Body
    // หาก API ของคุณรับ ID ผ่าน Body (form data) อาจต้องปรับ request เป็น form-urlencoded
    // ******* อ้างอิงตาม URL ที่ให้มา: delete.php (คาดว่าส่ง id ใน body หรือใช้ URL parameter) *******
    return await axios.post(`${API}/delete.php`, { id: id }); 
    
    // *********** ถ้า API รับผ่าน URL parameter: ***********
    // return await axios.delete(`${API}/delete.php?id=${id}`);
    
  } catch (err) {
    console.error("❌ API ERROR (deleteUser):", err);
    throw err;
  }
}

// =========================
// 3) CREATE USER
// =========================
export async function createUser(payload) {
  try {
    // ใช้ create.php
    return await axios.post(`${API}/create.php`, payload);
  } catch (err) {
    console.error("❌ API ERROR (createUser):", err);
    throw err;
  }
}

// =========================
// 4) UPDATE USER
// =========================
export async function updateUser(id, payload) {
  try {
    // ใช้ update.php
    // API ของคุณใช้ PATCH หรือ POST? สำหรับ PHP มักจะใช้ POST/PUT
    // หากใช้ PATCH และต้องการ id ใน URL:
    return await axios.patch(`${API}/update.php?id=${id}`, payload); 
    
    // *********** ถ้า API รับ id ใน body และใช้ POST method: ***********
    // const payloadWithId = { ...payload, id: id };
    // return await axios.post(`${API}/update.php`, payloadWithId);
    
  } catch (err) {
    console.error("❌ API ERROR (updateUser):", err);
    throw err;
  }
}