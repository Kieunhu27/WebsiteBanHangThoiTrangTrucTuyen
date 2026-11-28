/**
 * ============================================================================
 * THE C.I.U – FASHION AI STYLIST CHATBOT WIDGET
 * ============================================================================
 * Features:
 *  - Floating trigger button with sparkles & status badge
 *  - Interactive chat window with real-time AI styling advice
 *  - Recommends actual MongoDB products with live Add-to-Cart buttons
 *  - Order tracking lookup (DH001, phone number)
 *  - Size advisor calculator
 *  - Voucher and promotions finder
 *  - Session persistence across pages
 * ============================================================================
 */

(function () {
  'use strict';

  // Tránh khởi tạo 2 lần nếu script được import nhiều nơi
  if (window.__CIU_CHATBOT_INITIALIZED__) return;
  window.__CIU_CHATBOT_INITIALIZED__ = true;

  const STORAGE_KEY = 'ciu_chat_history';

  // Khởi tạo giao diện Chatbot
  function initChatbotUI() {
    // 1. Tạo container chính
    const root = document.createElement('div');
    root.id = 'ciu-chatbot-root';
    root.innerHTML = `
      <!-- FLOATING ACTION BUTTON (FAB) -->
      <button class="ciu-chatbot-fab" id="ciu-chatbot-toggle" aria-label="Mở trợ lý thời trang THE C.I.U">
        <div class="fab-sparkle-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
          </svg>
        </div>
        <div class="fab-text">
          <span class="fab-title">Stylist AI</span>
          <span class="fab-badge">Tư vấn</span>
        </div>
        <span class="fab-pulse-ring"></span>
      </button>

      <!-- CHAT WINDOW -->
      <div class="ciu-chat-window" id="ciu-chat-window" aria-hidden="true">
        <!-- HEADER -->
        <div class="ciu-chat-header">
          <div class="ciu-chat-header-info">
            <div class="ciu-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
              </svg>
              <span class="ciu-online-dot"></span>
            </div>
            <div>
              <div class="ciu-chat-title">
                <span>THE C.I.U Stylist AI</span>
                <span class="ciu-ai-chip">✦ AI</span>
              </div>
              <div class="ciu-chat-status">Trợ lý thời trang trực tuyến</div>
            </div>
          </div>
          <div class="ciu-chat-header-actions">
            <button class="ciu-header-btn" id="ciu-chat-clear" title="Làm mới cuộc trò chuyện">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            </button>
            <button class="ciu-header-btn" id="ciu-chat-close" title="Đóng cửa sổ">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </div>

        <!-- MESSAGES CONTAINER -->
        <div class="ciu-chat-body" id="ciu-chat-messages">
          <!-- Dynamic Messages -->
        </div>

        <!-- QUICK CHIPS SUGGESTIONS -->
        <div class="ciu-chat-chips" id="ciu-chat-chips">
          <button class="ciu-chip" data-query="Váy đầm hot hè này">👗 Váy đầm hot</button>
          <button class="ciu-chip" data-query="Đồ xinh dưới 300k">💸 Dưới 300k</button>
          <button class="ciu-chip" data-query="Mã giảm giá hôm nay">🏷️ Mã giảm giá</button>
          <button class="ciu-chip" data-query="Tư vấn chọn size">📏 Chọn size</button>
          <button class="ciu-chip" data-query="Chính sách đổi trả">🔄 Đổi trả hàng</button>
        </div>

        <!-- TYPING INDICATOR -->
        <div class="ciu-typing" id="ciu-typing" style="display:none;">
          <span class="ciu-typing-dot"></span>
          <span class="ciu-typing-dot"></span>
          <span class="ciu-typing-dot"></span>
          <span class="ciu-typing-text">Stylist AI đang soạn câu trả lời...</span>
        </div>

        <!-- INPUT FOOTER -->
        <form class="ciu-chat-footer" id="ciu-chat-form">
          <input 
            type="text" 
            id="ciu-chat-input" 
            class="ciu-chat-input" 
            placeholder="Hỏi em về mẫu đồ, size, mã giảm giá..." 
            autocomplete="off"
            maxlength="200"
          >
          <button type="submit" class="ciu-chat-send-btn" id="ciu-chat-send" title="Gửi tin nhắn">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
            </svg>
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(root);

    // Bind Elements
    const toggleBtn = document.getElementById('ciu-chatbot-toggle');
    const chatWindow = document.getElementById('ciu-chat-window');
    const closeBtn = document.getElementById('ciu-chat-close');
    const clearBtn = document.getElementById('ciu-chat-clear');
    const chatForm = document.getElementById('ciu-chat-form');
    const chatInput = document.getElementById('ciu-chat-input');
    const messagesEl = document.getElementById('ciu-chat-messages');
    const chipsEl = document.getElementById('ciu-chat-chips');
    const typingEl = document.getElementById('ciu-typing');

    // Mở / Đóng Chatbot
    let isOpen = false;

    function openChat() {
      isOpen = true;
      chatWindow.classList.add('open');
      chatWindow.setAttribute('aria-hidden', 'false');
      toggleBtn.classList.add('active');
      setTimeout(() => chatInput.focus(), 300);
      scrollToBottom();
    }

    function closeChat() {
      isOpen = false;
      chatWindow.classList.remove('open');
      chatWindow.setAttribute('aria-hidden', 'true');
      toggleBtn.classList.remove('active');
    }

    toggleBtn.addEventListener('click', () => {
      if (isOpen) closeChat();
      else openChat();
    });

    closeBtn.addEventListener('click', closeChat);

    // Khởi tạo lịch sử chat
    let chatHistory = loadChatHistory();
    if (chatHistory.length === 0) {
      chatHistory = [
        {
          sender: 'bot',
          text: `Dạ THE C.I.U xin chào bạn! Em là **C.I.U Stylist AI** 💖\n\nEm luôn sẵn sàng hỗ trợ bạn gợi ý outfit Mùa Hè 2026, chọn size chuẩn, tìm đồ theo ngân sách hay tra cứu mã giảm giá độc quyền nha! ✨`,
          products: [],
          suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k", "Mã giảm giá hôm nay", "Tư vấn chọn size"]
        }
      ];
      saveChatHistory(chatHistory);
    }

    renderMessages(chatHistory);

    // Nút Clear Chat
    clearBtn.addEventListener('click', () => {
      if (confirm('Bạn có muốn xóa cuộc trò chuyện và bắt đầu lại không?')) {
        sessionStorage.removeItem(STORAGE_KEY);
        chatHistory = [
          {
            sender: 'bot',
            text: `Dạ THE C.I.U xin chào bạn! Em là **C.I.U Stylist AI** 💖 Mình có thể giúp gì cho bạn hôm nay?`,
            products: [],
            suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k", "Mã giảm giá hôm nay"]
          }
        ];
        saveChatHistory(chatHistory);
        renderMessages(chatHistory);
      }
    });

    // Xử lý gửi tin nhắn
    chatForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      chatInput.value = '';
      appendUserMessage(text);
      await sendToBot(text);
    });

    // Xử lý click chips
    chipsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('.ciu-chip');
      if (!chip) return;
      const query = chip.dataset.query;
      if (query) {
        appendUserMessage(query);
        sendToBot(query);
      }
    });

    function appendUserMessage(text) {
      chatHistory.push({ sender: 'user', text });
      saveChatHistory(chatHistory);
      renderMessages(chatHistory);
      scrollToBottom();
    }

    async function sendToBot(message) {
      typingEl.style.display = 'flex';
      scrollToBottom();

      try {
        let data = null;
        try {
          if (window.ChatbotAPI && typeof window.ChatbotAPI.sendMessage === 'function') {
            data = await window.ChatbotAPI.sendMessage(message);
          } else {
            const res = await fetch('http://localhost:5000/api/chatbot/message', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ message })
            });
            if (res.ok) data = await res.json();
          }
        } catch (apiErr) {
          console.warn("Backend chatbot API unavailable, using client AI engine:", apiErr);
        }

        // Nếu API backend trả về lỗi hoặc 404 (chưa restart server), dùng bộ xử lý client thông minh
        if (!data || !data.success) {
          data = await clientProcessMessage(message);
          data.success = true;
        }

        typingEl.style.display = 'none';

        if (data && data.success) {
          chatHistory.push({
            sender: 'bot',
            text: data.reply,
            products: data.products || [],
            suggestions: data.suggestions || []
          });
          saveChatHistory(chatHistory);
          renderMessages(chatHistory);
          scrollToBottom();

          // Cập nhật chips gợi ý mới nếu có
          if (data.suggestions && data.suggestions.length > 0) {
            updateChips(data.suggestions);
          }
        } else {
          showBotFallback("Dạ em chưa nghe rõ, bạn nhắn lại giúp em nhé! 🥰");
        }
      } catch (err) {
        typingEl.style.display = 'none';
        showBotFallback("Dạ em tạm thời mất kết nối với máy chủ xíu, bạn thử lại sau ít giây nha! 🥺");
      }
    }

    // BỘ XỬ LÝ NLP THÔNG MINH PHÍA CLIENT (Kết nối trực tiếp MongoDB APIs)
    async function clientProcessMessage(message) {
      const lower = message.toLowerCase();

      // 1. Voucher / Khuyến mãi
      if (lower.includes('mã') || lower.includes('giảm') || lower.includes('voucher') || lower.includes('khuyến mãi') || lower.includes('sale') || lower.includes('ưu đãi')) {
        try {
          if (window.KhuyenMaiAPI) {
            const res = await window.KhuyenMaiAPI.getAll();
            const list = res.data || [];
            if (list.length > 0) {
              const promoText = list.slice(0, 5).map(p => `• **${p.ma_giam_gia}**: Giảm ${formatCurrency(p.gia_tri_giam)} (HSD: ${p.ngay_ket_thuc ? new Date(p.ngay_ket_thuc).toLocaleDateString('vi-VN') : 'Vô thời hạn'})`).join('\n');
              return {
                reply: `Dạ THE C.I.U đang có các mã ưu đãi độc quyền dành cho bạn nè:\n\n${promoText}\n\n👉 Nhập mã khi thanh toán để được giảm giá trực tiếp nha! 💖`,
                products: [],
                suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k", "Chọn size"]
              };
            }
          }
        } catch (e) {}
        return {
          reply: `Dạ THE C.I.U đang có mã **HE2026** (Giảm 50.000₫) và **VIPCIU** (Giảm 15% cho thành viên), cùng chính sách **Freeship toàn quốc cho đơn từ 500k** bạn nhé! 🎁`,
          products: [],
          suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k"]
        };
      }

      // 2. Tra cứu đơn hàng
      const orderMatch = message.match(/\bDH\d{3,}\b/i) || lower.match(/đơn\s*(?:hàng)?\s*(?:số)?\s*([a-z0-9_-]+)/i);
      const phoneMatch = message.match(/\b(0\d{9})\b/);
      if (orderMatch || (phoneMatch && (lower.includes('đơn') || lower.includes('tra cứu')))) {
        try {
          const q = orderMatch ? (orderMatch[1] || orderMatch[0]).toUpperCase() : phoneMatch[1];
          if (window.DonHangAPI) {
            const res = await window.DonHangAPI.lookup(q);
            const orders = res.data || [];
            if (orders.length > 0) {
              const info = orders.slice(0, 3).map(o => `📦 **Đơn #${o._id}**\n- Trạng thái: **${o.trang_thai}**\n- Người nhận: ${o.ten_nguoi_nhan || 'Khách hàng'}\n- Tổng: **${formatCurrency(o.tong_tien)}**`).join('\n\n');
              return {
                reply: `Dạ em tìm thấy đơn hàng của bạn rồi ạ:\n\n${info}\n\nBạn cần hỗ trợ thêm cứ nhắn em nha! 🥰`,
                products: [],
                suggestions: ["Chính sách đổi trả", "Váy đầm hot hè này"]
              };
            }
          }
        } catch (e) {}
        return {
          reply: `Dạ em chưa tìm thấy đơn hàng với thông tin bạn cung cấp. Bạn kiểm tra lại mã đơn (ví dụ: **DH001**) hoặc số điện thoại giúp em nha! 📦`,
          products: [],
          suggestions: ["Tra cứu đơn hàng", "Liên hệ CSKH"]
        };
      }

      // 3. Tư vấn size
      if (lower.includes('size') || lower.includes('nặng') || lower.includes('cao') || lower.includes('kg') || lower.includes('m5') || lower.includes('m6') || lower.includes('m7')) {
        const kgMatch = lower.match(/(\d{2})\s*(?:kg|kí|cân)/);
        let advised = "Freesize hoặc M";
        if (kgMatch) {
          const kg = parseInt(kgMatch[1], 10);
          if (kg <= 45) advised = "Size S (ôm nhẹ, tôn dáng)";
          else if (kg <= 52) advised = "Size M (thoải mái, vừa vặn)";
          else if (kg <= 60) advised = "Size L";
          else advised = "Form Freesize rộng rãi năng động";
        }
        return {
          reply: `Dạ theo bảng số đo chuẩn THE C.I.U:\n\n✨ **Gợi ý dành cho bạn: ${advised}**\n\n• **Size S**: 40 - 45kg · Eo 62 - 66cm\n• **Size M**: 46 - 52kg · Eo 67 - 71cm\n• **Size L**: 53 - 60kg · Eo 72 - 76cm\n• **Freesize**: Form suông bồng bềnh, áo babydoll hay polo bo gấu mặc cực kỳ xinh xắn tôn dáng ạ! 👗`,
          products: [],
          suggestions: ["Váy đầm hot hè này", "Áo babydoll xinh", "Dưới 300k"]
        };
      }

      // 4. Chính sách đổi trả / shop
      if (lower.includes('đổi') || lower.includes('trả') || lower.includes('ship') || lower.includes('ở đâu') || lower.includes('cửa hàng') || lower.includes('bảo hành')) {
        return {
          reply: `Dạ chính sách mua sắm tại THE C.I.U:\n\n• 🚚 **Vận chuyển**: Toàn quốc, **Freeship đơn từ 500k**.\n• 🔄 **Đổi hàng**: Đổi size/mẫu trong vòng **07 ngày** kể từ khi nhận hàng.\n• 🏠 **Cửa hàng TP.HCM**: Gò Vấp, Quận 10, Phú Nhuận.\n• 📞 **Hotline**: 0775 665 912 (8:30 - 22:00 hàng ngày).`,
          products: [],
          suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k"]
        };
      }

      // 5. Tìm kiếm sản phẩm thực tế từ MongoDB qua SanPhamAPI
      try {
        let params = { limit: 4 };
        let keyword = '';
        if (lower.includes('đầm') || lower.includes('váy') || lower.includes('dress') || lower.includes('tiệc')) keyword = 'đầm';
        else if (lower.includes('babydoll')) keyword = 'babydoll';
        else if (lower.includes('polo')) keyword = 'polo';
        else if (lower.includes('chân váy') || lower.includes('skirt')) keyword = 'chân váy';
        else if (lower.includes('áo thun') || lower.includes('tee')) keyword = 'áo thun';
        else if (lower.includes('sơ mi') || lower.includes('shirt')) keyword = 'sơ mi';
        else if (lower.includes('hè') || lower.includes('summer')) keyword = 'Mùa Hè';

        if (lower.includes('dưới 300') || lower.includes('300k') || lower.includes('rẻ')) {
          params.gia_max = 300000;
        }

        if (keyword) params.search = keyword;

        let prods = [];
        if (window.SanPhamAPI) {
          const res = await window.SanPhamAPI.getAll(params);
          prods = res.data || [];
          if (prods.length === 0) {
            // Nếu không khớp từ khóa chính xác, lấy 4 mẫu bán chạy/mới nhất
            const fallbackRes = await window.SanPhamAPI.getAll({ limit: 4 });
            prods = fallbackRes.data || [];
          }
        }

        if (prods.length > 0) {
          return {
            reply: keyword
              ? `Dạ em tìm thấy các mẫu **${keyword}** xinh xắn, chuẩn phong cách Mùa Hè 2026 của THE C.I.U rất hợp với bạn nè! ✨`
              : `Dạ THE C.I.U xin gợi ý cho bạn các thiết kế đang cực kỳ được yêu thích đây ạ: 💖`,
            products: prods.slice(0, 4),
            suggestions: ["Váy đầm hot hè này", "Mã giảm giá hôm nay", "Tư vấn chọn size"]
          };
        }
      } catch (err) {}

      return {
        reply: `Dạ em có thể tư vấn cho bạn về các mẫu đầm Mùa Hè, áo babydoll, gợi ý chọn size, tra cứu đơn hàng hoặc mã giảm giá hôm nay nha! Bạn thử chọn gợi ý bên dưới xem sao nhé: 🥰`,
        products: [],
        suggestions: ["Váy đầm hot hè này", "Đồ xinh dưới 300k", "Mã giảm giá hôm nay", "Tư vấn chọn size"]
      };
    }

    function showBotFallback(msg) {
      chatHistory.push({ sender: 'bot', text: msg, products: [] });
      saveChatHistory(chatHistory);
      renderMessages(chatHistory);
      scrollToBottom();
    }

    function updateChips(suggestions) {
      chipsEl.innerHTML = suggestions.map(s => `
        <button class="ciu-chip" data-query="${escapeHtml(s)}">${escapeHtml(s)}</button>
      `).join('');
    }

    function renderMessages(history) {
      messagesEl.innerHTML = history.map((m, idx) => {
        const isUser = m.sender === 'user';
        const formattedText = formatMarkdown(m.text || '');

        let productsHtml = '';
        if (m.products && m.products.length > 0) {
          productsHtml = `
            <div class="ciu-chat-products">
              ${m.products.map(p => `
                <div class="ciu-p-card">
                  <div class="ciu-p-thumb">
                    <img src="${p.hinh_anh || (typeof getProductImage === 'function' ? getProductImage(p._id) : '')}" alt="${escapeHtml(p.ten_sanpham)}" onerror="this.src='https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=200&q=80'">
                  </div>
                  <div class="ciu-p-info">
                    <div class="ciu-p-name" title="${escapeHtml(p.ten_sanpham)}">${escapeHtml(p.ten_sanpham)}</div>
                    <div class="ciu-p-price">${formatCurrency(p.gia_ban)}</div>
                    <div class="ciu-p-actions">
                      <a href="product-detail.html?id=${p._id}" class="ciu-p-btn ciu-p-detail" target="_blank">Xem</a>
                      <button class="ciu-p-btn ciu-p-add" onclick="window.CIUChatbotQuickAdd('${p._id}', event)">+ Giỏ</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        }

        return `
          <div class="ciu-msg ciu-msg-${isUser ? 'user' : 'bot'}">
            ${!isUser ? `
              <div class="ciu-msg-avatar">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
                </svg>
              </div>
            ` : ''}
            <div class="ciu-msg-bubble">
              <div class="ciu-msg-content">${formattedText}</div>
              ${productsHtml}
            </div>
          </div>
        `;
      }).join('');
    }

    function scrollToBottom() {
      setTimeout(() => {
        messagesEl.scrollTop = messagesEl.scrollHeight;
      }, 50);
    }

    function loadChatHistory() {
      try {
        return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) || [];
      } catch {
        return [];
      }
    }

    function saveChatHistory(hist) {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(hist.slice(-20))); // Giữ tối đa 20 tin
      } catch (e) {}
    }

    function formatMarkdown(str) {
      if (!str) return '';
      let s = escapeHtml(str);
      // **bold**
      s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // *italic*
      s = s.replace(/\*(.*?)\*/g, '<em>$1</em>');
      // \n to <br>
      s = s.replace(/\n/g, '<br>');
      return s;
    }

    function escapeHtml(text) {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
      return String(text).replace(/[&<>"']/g, m => map[m]);
    }

    function formatCurrency(val) {
      if (typeof formatVND === 'function') return formatVND(val);
      return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val || 0);
    }
  }

  // Quick Add to Cart trực tiếp từ bên trong Chatbot
  window.CIUChatbotQuickAdd = async function (productId, event) {
    if (event) event.stopPropagation();

    try {
      let product = null;
      if (window.SanPhamAPI && typeof window.SanPhamAPI.getById === 'function') {
        const res = await window.SanPhamAPI.getById(productId);
        if (res && res.data) product = res.data;
      }

      if (!product) {
        if (typeof showToast === 'function') showToast("Không tải được sản phẩm", "error");
        return;
      }

      const cartManager = window.Cart || (typeof Cart !== 'undefined' ? Cart : null);
      if (!cartManager || typeof cartManager.add !== 'function') {
        if (typeof showToast === 'function') showToast("Giỏ hàng chưa sẵn sàng", "warning");
        return;
      }

      const bt = (product.bien_the && product.bien_the.length > 0)
        ? (product.bien_the.find(b => b.ton_kho > 0) || product.bien_the[0])
        : { size: 'Freesize', mau: 'Tiêu chuẩn' };

      cartManager.add(product, bt.size, bt.mau, 1);
    } catch (err) {
      console.error("Lỗi quick add từ chatbot:", err);
      if (typeof showToast === 'function') showToast("Có lỗi khi thêm giỏ hàng", "error");
    }
  };

  // Khởi động khi DOM sẵn sàng
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbotUI);
  } else {
    initChatbotUI();
  }

})();
