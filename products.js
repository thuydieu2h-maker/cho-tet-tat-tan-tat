/*
  DỮ LIỆU WEBSITE CHỢ TẾT TẤT TẦN TẬT — Thủy chỉ cần sửa file này.

  1) CAU_HINH  : tên trang, khẩu hiệu, ngày đếm ngược...
  2) DANH_MUC  : các nhóm sản phẩm (ma = mã nhóm, icon = tên biểu tượng có sẵn:
                 lantern, flower, gift, candy, nut, tea, incense, envelope, dress, clip, sweater, sun, star)
  3) SAN_PHAM  : danh sách sản phẩm. Mỗi sản phẩm:
       ten     : tên hiển thị (rút gọn từ tên trên Shopee)
       nhom    : mã nhóm (xem DANH_MUC)
       moTa    : 1 câu mô tả ngắn
       gia     : giá thấp nhất lúc lấy dữ liệu, ví dụ "54.000đ"
       daBan   : lượt bán Shopee hiển thị, ví dụ "2k+/tháng" hoặc "1,2k"
       sao     : điểm đánh giá, ví dụ "4.9"
       anh     : mã ảnh trên Shopee hoặc link ảnh đầy đủ
       sp      : "mãShop/mãSảnPhẩm" trên Shopee (trang tự ghép thành link sản phẩm)
       link    : >>> DÁN LINK AFFILIATE CỦA THỦY VÀO ĐÂY <<< (lấy ở affiliate.shopee.vn > Lấy link)
                 Để trống thì nút "Mua ngay" dẫn tới trang sản phẩm thường (CHƯA tính hoa hồng).
       banChay : true = hiện ở mục "Bán chạy nhất"
       mau     : true = sản phẩm mẫu để xem bố cục (xoá hết khi có dữ liệu thật)

  Giá và lượt bán trên Shopee thay đổi hằng ngày; trang luôn ghi "Giá tham khảo".
*/

const CAU_HINH = {
  tenTrang: "Chợ Tết Tất Tần Tật",
  khauHieu: "Đồ Tết bán chạy chọn lọc từ Shopee",
  tenNguoiChon: "Thủy",
  // Thanh đếm ngược trên cùng (Mùng 1 Tết Đinh Mùi 2027 = 06/02/2027). Đặt ngay = "" để ẩn.
  demNguoc: { ten: "Tết Đinh Mùi 2027", ngay: "2027-02-06T00:00:00+07:00", loiNhac: "Đặt sớm để kịp giao trước Tết" },
  ngayCapNhat: "",
};

const DANH_MUC = [
  { ma: "trang-tri", ten: "Trang trí Tết",        icon: "lantern" },
  { ma: "hoa-cay",   ten: "Hoa & cây Tết",        icon: "flower" },
  { ma: "gio-qua",   ten: "Giỏ & hộp quà biếu",   icon: "gift" },
  { ma: "banh-keo",  ten: "Bánh, kẹo, mứt",       icon: "candy" },
  { ma: "hat",       ten: "Các loại hạt",         icon: "nut" },
  { ma: "tra-yen",   ten: "Trà & yến",            icon: "tea" },
  { ma: "do-tho",    ten: "Đồ thờ cúng",          icon: "incense" },
  { ma: "li-xi",     ten: "Bao lì xì",            icon: "envelope" },
  { ma: "ao-dai",    ten: "Áo dài Tết",           icon: "dress" },
  { ma: "phu-kien",  ten: "Kẹp tóc & phụ kiện",   icon: "clip" },
  { ma: "do-am",     ten: "Bộ nỉ, đồ ấm",         icon: "sweater" },
  { ma: "du-xuan",   ten: "Đồ du xuân",           icon: "sun" },
];

const SAN_PHAM = [
  // ====== SẢN PHẨM MẪU — chỉ để xem bố cục, sẽ thay bằng dữ liệu quét từ Shopee ======
  { ten: "Sản phẩm mẫu: combo lồng đèn đỏ treo Tết", nhom: "trang-tri", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "54.000đ", daBan: "10k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: cành đào đông giả", nhom: "hoa-cay", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "39.000đ", daBan: "5k+/tháng", sao: "4.8", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: giỏ quà Tết cao cấp", nhom: "gio-qua", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "450.000đ", daBan: "1k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: hộp mứt Tết 5 ngăn", nhom: "banh-keo", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "120.000đ", daBan: "3k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: hạt macca nứt vỏ 500g", nhom: "hat", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "150.000đ", daBan: "10k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: hộp yến chưng 6 lọ", nhom: "tra-yen", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "250.000đ", daBan: "2k+/tháng", sao: "4.9", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: nhang trầm hương", nhom: "do-tho", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "65.000đ", daBan: "5k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: combo 100 bao lì xì 2027", nhom: "li-xi", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "25.000đ", daBan: "20k+/tháng", sao: "4.9", anh: "", sp: "", link: "", banChay: true, mau: true },
  { ten: "Sản phẩm mẫu: áo dài Tết cách tân", nhom: "ao-dai", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "199.000đ", daBan: "2k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: kẹp tóc càng cua", nhom: "phu-kien", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "15.000đ", daBan: "10k+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: bộ nỉ gia đình", nhom: "do-am", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "159.000đ", daBan: "1k+/tháng", sao: "4.7", anh: "", sp: "", link: "", mau: true },
  { ten: "Sản phẩm mẫu: đầm du xuân", nhom: "du-xuan", moTa: "Mô tả ngắn 1 câu sẽ hiện ở đây.", gia: "220.000đ", daBan: "800+/tháng", sao: "4.8", anh: "", sp: "", link: "", mau: true },
];

// Ghép link ảnh và link sản phẩm từ mã
SAN_PHAM.forEach(p => {
  if (p.anh && !/^https?:/.test(p.anh)) p.anh = "https://down-vn.img.susercontent.com/file/" + p.anh;
  if (!p.link && p.sp) p.link = "https://shopee.vn/product/" + p.sp;
});
