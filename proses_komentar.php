<?php
header('Content-Type: application/json');
require_once 'koneksi.php';

$aksi = isset($_GET['aksi']) ? $_GET['aksi'] : '';

// 1. Ambil semua komentar dari database
if ($aksi === 'ambil') {
    $sql = "SELECT nama, ulasan, DATE_FORMAT(dibuat_pada, '%d %M %Y %H:%i') as tanggal FROM komentar ORDER BY id DESC";
    $result = mysqli_query($conn, $sql);
    
    $komentar = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $komentar[] = $row;
    }
    
    echo json_encode($komentar);
    exit;
}

// 2. Simpan komentar baru ke database
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nama   = isset($_POST['nama']) ? trim($_POST['nama']) : '';
    $ulasan = isset($_POST['ulasan']) ? trim($_POST['ulasan']) : '';

    if (!empty($nama) && !empty($ulasan)) {
        $namaEsc   = mysqli_real_escape_string($conn, $nama);
        $ulasanEsc = mysqli_real_escape_string($conn, $ulasan);

        $sql = "INSERT INTO komentar (nama, ulasan) VALUES ('$namaEsc', '$ulasanEsc')";
        if (mysqli_query($conn, $sql)) {
            echo json_encode(['status' => 'success']);
            exit;
        }
    }
    echo json_encode(['status' => 'error', 'message' => 'Gagal menyimpan komentar']);
    exit;
}
?>