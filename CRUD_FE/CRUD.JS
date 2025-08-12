const BASE_URL = "https://reqres.in/api/users";
const API_KEY = 'reqres-free-v1'; 
const userTableBody = document.getElementById('user-table-body');
const submitBtn = document.getElementById('submitBtn');
const nameInput = document.getElementById('nameInput');
const jobInput = document.getElementById('jobInput');
const userIdInput = document.getElementById('userId');

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY,
};

// --- FUNGSI RENDER ---
// Fungsi untuk menampilkan semua pengguna ke dalam tabel
function renderTable(users) {
  userTableBody.innerHTML = ''; // Kosongkan tabel
  users.forEach(user => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><img src="${user.avatar}" alt="${user.first_name}"></td>
      <td>${user.id}</td>
      <td>${user.first_name} ${user.last_name}</td>
      <td>${user.email}</td>
      <td>
        <button class="update-btn" data-id="${user.id}" data-name="${user.first_name} ${user.last_name}">Update</button>
        <button class="delete-btn" data-id="${user.id}">Delete</button>
      </td>
    `;
    userTableBody.appendChild(row);
  });
}

// --- FUNGSI API (CRUD) ---
// READ: Mengambil daftar pengguna dan menampilkannya
async function fetchAndRenderUsers() {
  try {
    const response = await fetch(BASE_URL,{
        headers: headers,
    });
    const { data } = await response.json();
    renderTable(data);
  } catch (error) {
    console.error('Gagal mengambil data pengguna:', error);
  }
}

// CREATE: Membuat pengguna baru
async function createUser(userData) {
  try {
    await fetch(BASE_URL, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(userData),
    });
    fetchAndRenderUsers(); // Refresh tabel setelah create
  } catch (error) {
    console.error('Gagal membuat pengguna:', error);
  }
}

// UPDATE: Memperbarui pengguna
async function updateUser(userId, userData) {
  try {
    await fetch(`${BASE_URL}/${userId}`, {
      method: 'PUT',
      headers: headers,
      body: JSON.stringify(userData),
    });
    fetchAndRenderUsers(); // Refresh tabel setelah update
  } catch (error) {
    console.error('Gagal memperbarui pengguna:', error);
  }
}

// DELETE: Menghapus pengguna
async function deleteUser(userId) {
  try {
    await fetch(`${BASE_URL}/${userId}`, {
      method: 'DELETE',
      headers: headers,
    });
    fetchAndRenderUsers(); // Refresh tabel setelah delete
  } catch (error) {
    console.error('Gagal menghapus pengguna:', error);
  }
}

// --- EVENT LISTENERS ---
// Event listener untuk tombol submit (bisa untuk Create atau Update)
submitBtn.addEventListener('click', () => {
  const userData = {
    name: nameInput.value,
    job: jobInput.value,
  };

  // Jika ada ID di input tersembunyi, lakukan update. Jika tidak, lakukan create.
  const userId = userIdInput.value;
  if (userId) {
    updateUser(userId, userData);
  } else {
    createUser(userData);
  }
  
  // Kosongkan form
  nameInput.value = '';
  jobInput.value = '';
  userIdInput.value = '';
  submitBtn.textContent = 'Tambah User';
});

// Event listener untuk tombol di dalam tabel (Update & Delete)
userTableBody.addEventListener('click', (event) => {
  const target = event.target;
  const userId = target.dataset.id;

  if (target.classList.contains('delete-btn')) {
    if (confirm(`Apakah Anda yakin ingin menghapus pengguna dengan ID ${userId}?`)) {
      deleteUser(userId);
    }
  }

  if (target.classList.contains('update-btn')) {
    // Isi form dengan data pengguna yang akan di-update
    userIdInput.value = userId;
    nameInput.value = target.dataset.name;
    jobInput.value = 'New Job'; // Isi pekerjaan default
    submitBtn.textContent = 'Update User';
    window.scrollTo(0, 0); // Scroll ke atas ke arah form
  }
});

// --- INISIALISASI ---
// Panggil fungsi ini saat halaman pertama kali dimuat
fetchAndRenderUsers();