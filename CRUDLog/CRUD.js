//===A. Konfigurasi dasar===
const BASE_URL = 'https://reqres.in/api/users';
const API_KEY = 'reqres-free-v1'; 

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
};


//===B. Pembuatan fungsi untuk CRUD===

//CREATE (Membuat Pengguna Baru)
async function createUser(userData) {
  try {
    const response = await fetch(BASE_URL, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(userData),
    });
    const createdUser = await response.json();
    console.log('CREATE (POST): Pengguna berhasil dibuat:', createdUser);
    return createdUser;
  } catch (error) {
    console.error('Error saat membuat pengguna:', error);
  }
}


//READ (Membaca Detail Pengguna)
async function getUser(userId) {
  try {
    const response = await fetch(`${BASE_URL}/${userId}`, {
      method: 'GET',
      headers: headers,
    });
    const { data } = await response.json();
    console.log(`READ (GET): Detail pengguna dengan ID ${userId}:`, data);
    return data;
  } catch (error) {
    console.error(`Error saat mengambil pengguna dengan ID ${userId}:`, error);
  }
}


//UPDATE (Memperbarui data Pengguna)
async function updateUser(userId, updatedData) {
  try {
    const response = await fetch(`${BASE_URL}/${userId}`, {
      method: 'PUT',
      headers: headers,
      body: JSON.stringify(updatedData),
    });
    const updatedUser = await response.json();
    console.log(`UPDATE (PUT): Pengguna dengan ID ${userId} berhasil diperbarui:`, updatedUser);
    return updatedUser;
  } catch (error) {
    console.error(`Error saat memperbarui pengguna dengan ID ${userId}:`, error);
  }
}


//DELETE (Menghapus data Pengguna) 
async function deleteUser(userId) {
  try {
    const response = await fetch(`${BASE_URL}/${userId}`, {
      method: 'DELETE',
      headers: headers,
    });
    
    if (response.ok && response.status === 204) {
      console.log(`DELETE: Pengguna dengan ID ${userId} berhasil dihapus (Status: 204 No Content).`);
    } 
    else {
      console.log('Gagal menghapus pengguna, status:', response.status);
    }
  } 
  catch (error) {
    console.error(`Error saat menghapus pengguna dengan ID ${userId}:`, error);
  }
}


//Fungsi utama 
async function runCrudExample() {
  console.log('--- Menjalankan Contoh CRUD ---');
  
  // Data contoh
  const newUser = { name: 'Andi', job: 'Developer' };
  const updatedData = { name: 'Andi Budiman', job: 'Senior Developer' };
  const created = await createUser(newUser);
  //const userIdToTest = created ? created.id : 2;

  await getUser(1);
  await updateUser(2, updatedData);
  await deleteUser(3);
  
  console.log('--- Contoh CRUD Selesai ---');
}

// Jalankan fungsi utama
runCrudExample();