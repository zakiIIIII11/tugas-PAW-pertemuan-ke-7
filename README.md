Penjelasan Implementasi React (EduTask - Dashboard Tugas Kuliah)
1. Struktur Komponen (Components)
Aplikasi dibangun menggunakan arsitektur berbasis komponen yang dipisahkan ke dalam 9 file berbeda di folder src/components/, yaitu Navbar.jsx, StatCard.jsx, FilterBar.jsx, TaskForm.jsx, TaskList.jsx, TaskItem.jsx, Badge.jsx, StudentProfile.jsx, dan Footer.jsx. Komponen Badge dan StatCard dirancang sebagai reusable components yang dapat digunakan ulang di berbagai bagian tampilan dengan variasi warna dan teks yang berbeda.
2. Penggunaan Props
Props digunakan untuk mengirimkan data dan fungsi callback dari komponen induk (App.jsx) ke komponen anak. Contohnya, TaskList menerima array tasks serta fungsi onToggleStatus dan onDeleteTask untuk diteruskan ke TaskItem. Komponen Badge menerima props text dan variant, sedangkan StatCard menerima title, value, subtitle, dan variant.
3. Penggunaan State (useState)
Hook useState digunakan untuk mengelola data dinamis yang dapat berubah selama interaksi pengguna, antara lain:
tasks di App.jsx: menyimpan daftar objek tugas kuliah.
searchQuery, statusFilter, showForm, dan activeTab di App.jsx: mengatur pencarian, filter status, tampilan form, dan navigasi tab.
title, course, deadline, priority, notes, error di TaskForm.jsx: mengelola input formulir (controlled components) dan validasi.
showDetail di TaskItem.jsx: mengatur buka/tutup rincian catatan pada masing-masing kartu tugas.
4. Event Handling, Conditional Rendering, & List Rendering
Event Handling: Menangani aksi pengguna melalui onSubmit pada formulir tambah tugas, onChange pada kolom pencarian dan input form, serta onClick pada tombol hapus, ubah status, filter, dan navigasi.
Conditional Rendering: Menampilkan pesan khusus apabila hasil filter tugas kosong, menampilkan form tambah tugas hanya saat showForm bernilai true, dan menampilkan catatan tugas saat showDetail aktif.
List Rendering: Menggunakan metode .map() disertai atribut key yang unik (task.id) untuk merender daftar tugas di TaskList.jsx serta daftar tombol di Navbar.jsx dan FilterBar.jsx.
