const mongoose = require('mongoose');

async function updateVariants() {
  await mongoose.connect('mongodb://127.0.0.1:27017/QuanLyBanQuanAo');
  const col = mongoose.connection.db.collection('sanpham');
  const docs = await col.find({}).toArray();

  const colors = ['Trắng', 'Đen', 'Xanh', 'Be'];
  const sizes = ['S', 'M', 'L', 'XL'];

  for (const doc of docs) {
    const newVariants = [];
    for (const s of sizes) {
      for (const m of colors) {
        const existing = (doc.bien_the || []).find(b => b.size === s && b.mau === m);
        newVariants.push({
          size: s,
          mau: m,
          ton_kho: existing ? existing.ton_kho : Math.floor(Math.random() * 25) + 8
        });
      }
    }
    await col.updateOne({ _id: doc._id }, { $set: { bien_the: newVariants } });
  }

  console.log(`Đã cập nhật thành công kích thước (S, M, L, XL) và màu sắc (Trắng, Đen, Xanh, Be) cho ${docs.length} sản phẩm!`);
  await mongoose.disconnect();
}

updateVariants().catch(err => {
  console.error(err);
  process.exit(1);
});
