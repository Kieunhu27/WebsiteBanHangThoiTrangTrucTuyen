const SanPham = require('../models/SanPham');
const DonHang = require('../models/DonHang');
const KhuyenMai = require('../models/KhuyenMai');
const DanhMuc = require('../models/DanhMuc');

/**
 * Controller xử lý tin nhắn của chatbot thông minh THE C.I.U
 */
exports.handleChatMessage = async (req, res) => {
  try {
    const rawMessage = (req.body.message || '').trim();
    if (!rawMessage) {
      return res.json({
        success: true,
        reply: "Dạ bạn có thể hỏi mình về tư vấn mẫu đồ Mùa Hè, gợi ý trang phục theo ngân sách, tra cứu đơn hàng hoặc mã giảm giá nhé! ✨",
        products: [],
        suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k", "Mã giảm giá hôm nay", "Tư vấn chọn size"]
      });
    }

    const lower = rawMessage.toLowerCase();

    // 1. Kiểm tra nếu hỏi về mã giảm giá / khuyến mãi / voucher / coupon
    if (lower.includes('mã giảm') || lower.includes('khuyến mãi') || lower.includes('voucher') || lower.includes('discount') || lower.includes('ưu đãi') || lower.includes('sale')) {
      const now = new Date();
      const promos = await KhuyenMai.find({
        ngay_ket_thuc: { $gte: now }
      }).limit(5).lean();

      if (promos.length > 0) {
        let promoList = promos.map(p => `• **${p.ma_giam_gia}**: Giảm ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(p.gia_tri_giam)} (HSD: ${new Date(p.ngay_ket_thuc).toLocaleDateString('vi-VN')})`).join('\n');
        return res.json({
          success: true,
          reply: `Dạ THE C.I.U đang có các mã ưu đãi độc quyền dành cho bạn nè:\n\n${promoList}\n\n👉 Bạn hãy nhập mã vào bước thanh toán để được trừ tiền trực tiếp nha! 💖`,
          products: [],
          suggestions: ["Sản phẩm bán chạy", "Đầm đi tiệc", "Chân váy xinh"]
        });
      } else {
        return res.json({
          success: true,
          reply: "Dạ hiện tại các mã giảm giá định kỳ đang được cập nhật thêm. Bạn đừng quên THE C.I.U luôn có chương trình **Miễn phí giao hàng cho đơn từ 500.000₫** và quà tặng cho Hội viên VIP nhé! 🎁",
          products: [],
          suggestions: ["Xem đồ mùa hè 2026", "Đồ dưới 300k"]
        });
      }
    }

    // 2. Kiểm tra nếu tra cứu đơn hàng (chứa mã đơn DH... hoặc số điện thoại 10 số)
    const orderMatch = rawMessage.match(/\bDH\d{3,}\b/i) || lower.match(/đơn\s*(?:hàng)?\s*(?:số)?\s*([a-z0-9_-]+)/i);
    const phoneMatch = rawMessage.match(/\b(0\d{9})\b/);

    if (orderMatch || (phoneMatch && (lower.includes('đơn') || lower.includes('tra cứu') || lower.includes('kiểm tra')))) {
      let query = {};
      if (orderMatch) {
        query._id = (orderMatch[1] || orderMatch[0]).toUpperCase();
      } else if (phoneMatch) {
        query.so_dien_thoai_nhan = phoneMatch[1];
      }

      const orders = await DonHang.find(query).sort({ ngay_dat: -1 }).limit(3).lean();

      if (orders && orders.length > 0) {
        const orderInfo = orders.map(o => {
          const itemNames = (o.chi_tiet || []).map(i => `${i.ten_sanpham} (x${i.so_luong})`).join(', ');
          return `📦 **Đơn hàng #${o._id}**\n- Trạng thái: **${o.trang_thai}**\n- Người nhận: ${o.ten_nguoi_nhan || 'Khách hàng'} (${o.so_dien_thoai_nhan || '--'})\n- Tổng tiền: **${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(o.tong_tien)}**\n- Món đồ: ${itemNames || 'Thiết kế THE C.I.U'}`;
        }).join('\n\n');

        return res.json({
          success: true,
          reply: `Dạ em tìm thấy thông tin đơn hàng của bạn rồi ạ:\n\n${orderInfo}\n\nNếu bạn cần hỗ trợ thay đổi địa chỉ hay thời gian giao, vui lòng liên hệ hotline **0775 665 912** nha! 🥰`,
          products: [],
          suggestions: ["Đổi trả thế nào?", "Xem sản phẩm mới"]
        });
      } else {
        return res.json({
          success: true,
          reply: `Dạ em chưa tìm thấy đơn hàng với thông tin bạn cung cấp. Bạn kiểm tra lại mã đơn (ví dụ: **DH001**) hoặc số điện thoại đặt hàng giúp em nha! 📦`,
          products: [],
          suggestions: ["Cách tra cứu đơn hàng", "Liên hệ hotline"]
        });
      }
    }

    // 3. Tư vấn chọn size (chiều cao, cân nặng, số đo)
    if (lower.includes('size') || lower.includes('nặng') || lower.includes('cao') || lower.includes('kg') || lower.includes('m5') || lower.includes('m6') || lower.includes('m7')) {
      const kgMatch = lower.match(/(\d{2})\s*(?:kg|kí|cân)/);
      const heightMatch = lower.match(/(?:1m|m)(\d{2})/);

      let advisedSize = "Freesize hoặc M";
      if (kgMatch) {
        const kg = parseInt(kgMatch[1], 10);
        if (kg <= 45) advisedSize = "Size S (ôm vừa vặn, tôn dáng)";
        else if (kg <= 52) advisedSize = "Size M (thoải mái, nhẹ nhàng)";
        else if (kg <= 60) advisedSize = "Size L (thoải mái)";
        else advisedSize = "Form Freesize rộng rãi chuẩn phong cách Gen-Z";
      }

      return res.json({
        success: true,
        reply: `Dạ theo bảng số đo chuẩn của THE C.I.U:\n\n✨ **Gợi ý phù hợp nhất: ${advisedSize}**\n\n• **Size S**: 40 - 45kg · Eo 62 - 66cm\n• **Size M**: 46 - 52kg · Eo 67 - 71cm\n• **Size L**: 53 - 60kg · Eo 72 - 76cm\n• **Freesize**: Form suông bồng bềnh, áo babydoll hay polo bo gấu mặc cực kỳ xinh xắn tôn dáng ạ! 👗`,
        products: [],
        suggestions: ["Áo babydoll dễ thương", "Đầm dáng A", "Chân váy chữ A"]
      });
    }

    // 4. Chính sách đổi trả / vận chuyển / địa chỉ shop
    if (lower.includes('đổi') || lower.includes('trả') || lower.includes('bảo hành') || lower.includes('ship') || lower.includes('giao hàng') || lower.includes('địa chỉ') || lower.includes('cửa hàng') || lower.includes('ở đâu')) {
      return res.json({
        success: true,
        reply: `Dạ thông tin mua sắm tại THE C.I.U gửi bạn nè:\n\n• 🚚 **Vận chuyển**: Giao nhanh toàn quốc, **Freeship đơn từ 500.000₫**.\n• 🔄 **Đổi hàng**: Hỗ trợ đổi size/mẫu trong vòng **07 ngày** kể từ khi nhận hàng (còn nguyên tag/mác).\n• 🏠 **Hệ thống cửa hàng TP.HCM**: Các chi nhánh Gò Vấp, Quận 10, Phú Nhuận.\n• 📞 **Hotline CSKH**: 0775 665 912 (8:30 - 22:00 hàng ngày).`,
        products: [],
        suggestions: ["Xem mẫu bán chạy", "Tư vấn đầm đi tiệc"]
      });
    }

    // 5. Tìm kiếm theo ngân sách (dưới 200k, dưới 300k, dưới 400k...)
    let priceFilter = null;
    let priceMatch = lower.match(/dưới\s*(\d+)(?:k|tr|000)?/);
    if (priceMatch) {
      let num = parseInt(priceMatch[1], 10);
      if (num < 1000) num = num * 1000;
      priceFilter = { $lte: num };
    }

    // 6. Tìm kiếm sản phẩm theo từ khóa thời trang
    let searchCriteria = { trang_thai: 'Đang bán' };
    if (priceFilter) searchCriteria.gia_ban = priceFilter;

    // Phân loại từ khóa
    let keyword = '';
    if (lower.includes('đầm') || lower.includes('váy') || lower.includes('dress')) keyword = 'đầm';
    else if (lower.includes('babydoll')) keyword = 'babydoll';
    else if (lower.includes('polo')) keyword = 'polo';
    else if (lower.includes('chân váy') || lower.includes('skirt')) keyword = 'chân váy';
    else if (lower.includes('áo thun') || lower.includes('tee')) keyword = 'áo thun';
    else if (lower.includes('áo sơ mi') || lower.includes('sơ mi') || lower.includes('shirt')) keyword = 'sơ mi';
    else if (lower.includes('áo kiểu') || lower.includes('top')) keyword = 'top';
    else if (lower.includes('mùa hè') || lower.includes('summer')) keyword = 'mùa hè';
    else if (lower.includes('tiệc') || lower.includes('party')) keyword = 'tiệc';
    else if (lower.includes('nơ')) keyword = 'nơ';

    if (keyword) {
      searchCriteria.ten_sanpham = { $regex: keyword, $options: 'i' };
    }

    let products = await SanPham.find(searchCriteria).sort({ gia_ban: 1 }).limit(10).lean();

    // Ràng buộc thực tế: Chỉ gợi ý những sản phẩm thực tế còn hàng trong kho
    let inStockProducts = products.filter(p => {
      const stock = (p.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      return stock > 0 && p.trang_thai === 'Đang bán';
    });

    // Nếu không tìm thấy theo keyword cụ thể hoặc các món đó hết hàng, lấy các món nổi bật còn hàng
    if (inStockProducts.length === 0) {
      delete searchCriteria.ten_sanpham;
      const allActive = await SanPham.find({ trang_thai: 'Đang bán' }).sort({ _id: 1 }).limit(15).lean();
      inStockProducts = allActive.filter(p => {
        const stock = (p.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
        return stock > 0;
      });
    }

    const formattedProducts = inStockProducts.slice(0, 4).map(p => ({
      _id: p._id,
      ten_sanpham: p.ten_sanpham,
      gia_ban: p.gia_ban,
      hinh_anh: p.hinh_anh,
      danhmuc_id: p.danhmuc_id
    }));

    let replyText = "";
    if (keyword) {
      replyText = `Dạ em tìm thấy một số thiết kế **${keyword}** xinh xắn, chuẩn phong cách Mùa Hè của THE C.I.U rất hợp với bạn đây ạ! Bạn nhấn vào xem chi tiết hoặc thêm nhanh vào giỏ nhé: ✨`;
    } else if (priceFilter) {
      replyText = `Dạ đây là các thiết kế thời trang xinh xắn với mức giá hợp lý dưới ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(priceFilter.$lte)} dành riêng cho bạn: 💖`;
    } else {
      replyText = `Dạ THE C.I.U xin gợi ý cho bạn một số thiết kế Best Seller Mùa Hè đang cực kỳ được ưa chuộng nè: 🥰`;
    }

    return res.json({
      success: true,
      reply: replyText,
      products: formattedProducts,
      suggestions: ["Đầm xòe Kayla Dress", "Áo babydoll Sajin", "Chân váy chữ A Wendy", "Mã giảm giá hôm nay"]
    });

  } catch (error) {
    console.error("Lỗi Chatbot:", error);
    return res.status(500).json({
      success: false,
      reply: "Dạ hệ thống Stylist AI đang có chút trục trặc nhỏ, bạn chờ em một chút hoặc thử lại nha! 🥺",
      products: [],
      suggestions: ["Xem đồ mùa hè", "Tra cứu đơn hàng"]
    });
  }
};
