function simpan() {
  const npm = document.getElementById("npm").value;
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;

  if (npm === "" || nama === "" || alamat === "") {
    alert("Semua data wajib diisi!");
  } else {
    alert("Data berhasil disimpan");
  }
}
