console.log("OK")

const endpoint = "https://reqres.in/api/users/3"

// console.log(fetch(endpoint))

//CARA AMBIL DATANYA - GET
//cara fetch
fetch(endpoint)
  .then((result) => result.json()) //fallback
  .then(({ data })=> console.log(data))

  //cara async await
async function hitAPI() {
    const api = await fetch(endpoint)
    const { data }= await api.json()
    console.log(data)
    
}

hitAPI()

//CARA MASUKKIN DATANYA - POST
fetch(endpoint, {
    method: "POST",
    headers:{
        "Content-Type": "application/json", //pake aplication/json karena yang dikirimkan adalah json
    },
    body: JSON.stringify({
        email:"azpd@gmail.com",
        firstname: "hahihu"
    })
})
  .then((result) => result.json()) 
  .then(({ data })=> console.log(data))


  //A. Konfigurasi dasar
const BASE_URL = 'https://reqres.in/api/users';
const API_KEY = 'reqres-free-v1'; 

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
};


//B. Pembuatan fungsi untuk CRUD
/**
 * 1. CREATE (Membuat Pengguna Baru)
 * @param {object} userData - Objek berisi data pengguna baru (misal: { name, job })
 */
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


/**
 * 2. READ (Membaca Detail Pengguna)
 * @param {number} userId - ID dari pengguna yang ingin dibaca
 */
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


/**
 * 3. UPDATE (Memperbarui Pengguna)
 * @param {number} userId - ID dari pengguna yang ingin diperbarui
 * @param {object} updatedData - Objek berisi data baru untuk pengguna
 */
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


/**
 * 4. DELETE (Menghapus Pengguna)
 * @param {number} userId - ID dari pengguna yang ingin dihapus
 */
async function deleteUser(userId) {
  try {
    const response = await fetch(`${BASE_URL}/${userId}`, {
      method: 'DELETE',
      headers: headers,
    });
    
    // DELETE yang sukses di Reqres mengembalikan status 204 tanpa body
    if (response.ok && response.status === 204) {
      console.log(`DELETE: Pengguna dengan ID ${userId} berhasil dihapus (Status: 204 No Content).`);
    } else {
      console.log('Gagal menghapus pengguna, status:', response.status);
    }
  } catch (error) {
    console.error(`Error saat menghapus pengguna dengan ID ${userId}:`, error);
  }
}


/**
 * Fungsi utama untuk menjalankan semua contoh CRUD secara berurutan.
 */
async function runCrudExample() {
  console.log('--- Menjalankan Contoh CRUD ---');
  
  // Data contoh
  const newUser = { name: 'Andi', job: 'Developer' };
  const updatedData = { name: 'Andi Budiman', job: 'Senior Developer' };
  
  // Menjalankan Create
  const created = await createUser(newUser);
  
  // Menentukan ID untuk diuji (dari hasil Create, atau default ke 2 jika gagal)
  const userIdToTest = created ? created.id : 2;
  
  // Menjalankan Read
  await getUser(userIdToTest);
  
  // Menjalankan Update
  await updateUser(userIdToTest, updatedData);
  
  // Menjalankan Delete
  await deleteUser(userIdToTest);
  
  console.log('--- Contoh CRUD Selesai ---');
}

// Jalankan fungsi utama
runCrudExample();

/*
GET = Untuk membaca atau mengambil data dari server [READ]
POST =  Untuk membuat data baru di server. [CREATE] bodynya adalah body: JSON.stringify(parameter) atau en
PUT = Untuk memperbarui data yang sudah ada di server secara keseluruhan. [UPDATE]
DELETE = Untuk menghapus data yang sudah ada di server. [DELETE]
*/ 



















































/*
{ data } = untuk masuk langsung ke datanya
 klo pake async wajib menggunakan await
*/