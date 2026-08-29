/**
 * CAMPING ELEMENTOR THEME - JAVASCRIPT
 * Accurate interactivity for index.html & shop.html
 */

// 1. Phụ kiện cắm trại (8 Products on Homepage)
const productsDB = [
  {
    id: 1,
    title: 'Bếp dã ngoại',
    category: 'Nấu nướng',
    tab: 'new',
    price: 299000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/bep-da-ngoai.png',
    description: 'Bếp dã ngoại kiêm nồi nấu chuyên dụng Optimus hợp kim nhôm chống dính chịu nhiệt cao, quai gấp gọn bọc silicon cách nhiệt, đế tản nhiệt tiết kiệm gas.'
  },
  {
    id: 2,
    title: 'Cốc giữ nhiệt dã ngoại',
    category: 'Nấu nướng',
    tab: 'bestseller',
    price: 450000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/coc-giu-nhiet-da-ngoai.png',
    description: 'Cốc giữ nhiệt dã ngoại GSI Outdoors bọc vải dù cách nhiệt và quai cầm chắc chắn, nắp đậy chống tràn thông minh, giữ nóng/lạnh bền bỉ suốt cả ngày.'
  },
  {
    id: 3,
    title: 'Balo leo núi',
    category: 'Trại',
    tab: 'new',
    price: 399000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/balo-leo-nui.png',
    description: 'Balo leo núi trekking chuyên nghiệp dung tích 50L chống thấm nước, hệ thống trợ lực lưng thoáng khí, khóa kéo chống nước chuẩn quốc tế.'
  },
  {
    id: 4,
    title: 'Dây đai buộc hàng / chằng đồ dã ngoại có khóa cam',
    category: 'Trại',
    tab: 'new',
    price: 199000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    image: 'assets/day-dai-buoc-hang.png',
    description: 'Dây đai buộc hàng / chằng đồ dã ngoại Nite Ize tích hợp khóa cam hợp kim nhôm chịu lực, dây dệt mật độ cao chống trượt và chống mài mòn cực tốt.'
  },
  {
    id: 5,
    title: 'Bộ dao muỗng nĩa dã ngoại',
    category: 'Phụ kiện',
    tab: 'accessories',
    price: 429000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/bo-dao-muong-nia.png',
    description: 'Bộ dao muỗng nĩa dã ngoại Primus thép không gỉ cao cấp bọc đai da cách nhiệt gọn nhẹ, tiện lợi dùng trong các bữa tiệc nướng và cắm trại ngoài trời.'
  },
  {
    id: 6,
    title: 'Lều cắm trại 2 người',
    category: 'Dụng cụ',
    tab: 'bestseller',
    price: 349000,
    oldPrice: 399000,
    rating: 4,
    badge: 'sale',
    image: 'assets/leu-cam-trai-2-nguoi.png',
    description: 'Lều cắm trại 2 người REI Co-op màu cam chống mưa bão PU3000mm, khung nhôm siêu bền nhẹ, cửa lưới chống côn trùng thông thoáng.'
  },
  {
    id: 7,
    title: 'Ấm đun nước dã ngoại',
    category: 'Phụ kiện',
    tab: 'accessories',
    price: 429000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/am-dun-nuoc-da-ngoai.png',
    description: 'Ấm đun nước dã ngoại hợp kim nhôm Anodized siêu nhẹ chịu nhiệt dung tích 1.4L, quai cầm bọc silicon chống nóng, đun sôi nhanh chóng tiện lợi.'
  },
  {
    id: 8,
    title: 'Dao gấp bỏ túi siêu nhẹ',
    category: 'Dụng cụ',
    tab: 'new',
    price: 199000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/dao-gap-bo-tui.png',
    description: 'Dao gấp bỏ túi siêu nhẹ Deejo phong cách tối giản thanh lịch, cán dao ốp gỗ tự nhiên sang trọng, lưỡi thép không gỉ sắc bén siêu bền.'
  }
];

// 2. Võng dã ngoại (8 Products on Homepage)
const productsVong = [
  {
    id: 101,
    title: 'Võng đôi dã ngoại Naturehike',
    category: 'Trại',
    price: 320000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/vong-doi-naturehike.png',
    description: 'Võng đôi dã ngoại Naturehike chính hãng chất liệu vải dù nylon 210T siêu bền chịu tải 200kg, kèm đầy đủ bộ dây dù bện và móc khóa leo núi carabiner cao cấp.'
  },
  {
    id: 102,
    title: 'Võng dã ngoại chống muỗi có khung định hình',
    category: 'Trại',
    price: 180000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/vong-chong-muoi-khung.png',
    description: 'Võng dã ngoại chống muỗi cao cấp tích hợp khung định hình tự bung thông minh, lưới mắt nhỏ chống côn trùng tuyệt đối, vải dù 2 lớp chịu lực siêu bền.'
  },
  {
    id: 103,
    title: 'Bộ võng dù dã ngoại có màn chống muỗi kèm đầy đủ phụ kiện',
    category: 'Trại',
    price: 220000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/bo-vong-du-co-man.png',
    description: 'Bộ võng dù dã ngoại màu đen tích hợp màn chống muỗi mật độ cao, đi kèm đầy đủ phụ kiện: 2 móc carabiner thép, 2 dây đai bản dẹt treo cây, dây chằng và cọc ghim nhôm.'
  },
  {
    id: 104,
    title: 'Võng dù dã ngoại họa tiết rằn ri lính',
    category: 'Trại',
    price: 150000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    image: 'assets/vong-ran-ri-linh.png',
    description: 'Võng dù dã ngoại họa tiết rằn ri quân đội siêu bền, vải dù dệt sợi nylon 210T dai chắc chịu tải 150kg, kèm 2 móc khóa carabiner và dây buộc chuyên dụng.'
  },
  {
    id: 105,
    title: 'Võng vải canvas kẻ sọc dã ngoại',
    category: 'Phụ kiện',
    price: 60000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/vong-canvas-ke-soc.png',
    description: 'Võng vải canvas kẻ sọc dã ngoại chất liệu sợi bông cotton canvas dày dặn êm ái, thoáng khí thấm hút mồ hôi tốt, gấp gọn tiện lợi mang đi dã ngoại công viên và cắm trại.'
  },
  {
    id: 106,
    title: 'Võng lều cắm trại chuyên nghiệp tích hợp bạt che mưa',
    category: 'Trại',
    price: 3500000,
    oldPrice: 3990000,
    rating: 4,
    badge: 'sale',
    image: 'assets/vong-leu-cam-trai.jpg',
    description: 'Hệ thống võng lều cắm trại dã ngoại chuyên nghiệp tích hợp màn chống côn trùng và mái tăng bạt che mưa bão PU5000mm, hoàn hảo cho những chuyến thám hiểm rừng sâu.'
  },
  {
    id: 107,
    title: 'Bộ võng xếp du lịch tháo gọn khung thép chữ V kèm võng vải canvas',
    category: 'Phụ kiện',
    price: 450000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/bo-vong-xep-du-lich.png',
    description: 'Bộ võng xếp du lịch đa năng khung thép ống chịu lực thiết kế chân chữ V chống lật, tháo lắp thông minh không cần ốc vít, đi kèm võng vải canvas cao cấp và túi đựng du lịch tiện dụng.'
  },
  {
    id: 108,
    title: 'Võng dù du lịch/dã ngoại phối hai màu gấp gọn',
    category: 'Trại',
    price: 90000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/vong-du-hai-mau.png',
    description: 'Võng dù du lịch/dã ngoại phối hai màu xanh cốm - xanh rêu gấp gọn cao cấp chất liệu vải dù nylon 210T siêu dai chịu tải 150kg, gấp siêu gọn trong túi đựng liền thân, đi kèm khóa carabiner và dây chằng chắc chắn.'
  }
];

// 3. Lều - Trại (8 Products on Homepage)
const productsLeuTrai = [
  {
    id: 201,
    title: 'Lều cắm trại tự đứng cho 2 người - 2 Seconds Fresh trắng',
    category: 'Trại',
    price: 1299000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/leu-2-seconds-fresh.png',
    description: 'Lều cắm trại tự đứng cho 2 người Quechua 2 Seconds Fresh màu trắng, công nghệ Fresh & Black cản sáng 99% chống nóng vượt trội, bật mở tự đứng chỉ trong 2 giây.'
  },
  {
    id: 202,
    title: 'Lều cắm trại MH100 cỡ XXL cho 4 người',
    category: 'Trại',
    price: 3799000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/leu-cam-trai-mh100-xxl.png',
    description: 'Lều cắm trại cao cấp Quechua MH100 cỡ XXL cho 4 người, thiết kế 1 phòng ngủ 1 phòng khách mái vòm cao đứng thoải mái, công nghệ vải Fresh & Black chống nóng cách nhiệt cản sáng 99% và chống mưa bão PU3000mm.'
  },
  {
    id: 203,
    title: 'Lều cắm trại 2 Seconds cho 3 người - Xanh lam',
    category: 'Trại',
    price: 1999000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/leu-2-seconds-3-nguoi-xanh.png',
    description: 'Lều cắm trại tự đứng 2 Seconds cho 3 người màu xanh lam chính hãng Quechua, cơ chế tự bung trong 2 giây cực nhanh, 2 lớp chống thấm nước mưa lớn và chống gió giật cấp 6.'
  },
  {
    id: 204,
    title: 'Lều cắm trại Arpenaz 4.1 1 buồng ngủ cho 4 người',
    category: 'Trại',
    price: 2999000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    image: 'assets/leu-arpenaz-4-1.png',
    description: 'Lều cắm trại Quechua Arpenaz 4.1 thiết kế vòm hầm cao ráo 1 phòng khách đứng thoải mái kèm 1 buồng ngủ rộng rãi cho 4 người, công nghệ vải dù chống thấm nước mưa nhiệt đới PU2000mm và thông gió 2 đầu.'
  },
  {
    id: 205,
    title: 'Lều cắm trại 2 người cỡ XL công nghệ Fresh & Black - MH100 trắng/xanh ngọc',
    category: 'Phụ kiện',
    price: 3199000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/leu-mh100-2p-xl-fresh-black.png',
    description: 'Lều cắm trại 2 người cỡ XL Quechua MH100 trang bị công nghệ độc quyền Fresh & Black cách nhiệt giảm đến 17 độ C và cản sáng 99%, chống mưa bão nhiệt đới PU2000mm.'
  },
  {
    id: 206,
    title: 'Lều cắm trại 2 Seconds cho 3 người vải Fresh & Black',
    category: 'Dụng cụ',
    price: 4399000,
    oldPrice: 4990000,
    rating: 4,
    badge: 'sale',
    image: 'assets/leu-2-seconds-3-nguoi-fresh-black.png',
    description: 'Lều cắm trại tự bung 2 Seconds cho 3 người công nghệ Fresh & Black cản sáng 99% và chống nóng vượt trội, thiết kế khí động học chịu gió cấp 6 và chống mưa lớn PU2000mm.'
  },
  {
    id: 207,
    title: 'Lều cắm trại bơm hơi cho 4 người - Air Seconds 4.1 F&B trắng',
    category: 'Phụ kiện',
    price: 6999000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/leu-air-seconds-4-1-fb.png',
    description: 'Lều cắm trại bơm hơi cao cấp cho 4 người Quechua Air Seconds 4.1 công nghệ Fresh & Black, dựng lều siêu tốc bằng bơm hơi áp suất chỉ trong 1 phút, phòng khách rộng đứng cao ráo và buồng ngủ tối cách nhiệt.'
  },
  {
    id: 208,
    title: 'Mái che lều dã ngoại 2 Seconds Easy - Trắng/Xanh',
    category: 'Đồng hồ',
    price: 2099000,
    oldPrice: null,
    rating: 5,
    badge: null,
    image: 'assets/mai-che-leu-2-seconds-easy.png',
    description: 'Mái che lều dã ngoại Quechua 2 Seconds Easy màu Trắng/Xanh thiết kế cấu trúc bung mở nhanh tiện lợi, chống nắng UPF 50+ và chống mưa gió nhẹ, phù hợp cho các buổi dã ngoại công viên, bãi biển.'
  }
];

// 4. Shop Page Products (12 Products matching media_1787962362119.png)
// 4. Full Shop Page Products Database (All Products from Homepage + Catalog)
const shopProductsDB = [
  // --- PHỤ KIỆN CẮM TRẠI & NẤU NƯỚNG ---
  {
    id: 1,
    title: 'Bếp dã ngoại',
    category: 'Nấu nướng',
    categorySlug: 'nau-nuong',
    price: 299000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'beige',
    size: 'S',
    brand: 'ALESSI',
    image: 'assets/bep-da-ngoai.png',
    description: 'Bếp dã ngoại kiêm nồi nấu chuyên dụng Optimus hợp kim nhôm chống dính chịu nhiệt cao, quai gấp gọn bọc silicon cách nhiệt, đế tản nhiệt tiết kiệm gas.'
  },
  {
    id: 2,
    title: 'Cốc giữ nhiệt dã ngoại',
    category: 'Nấu nướng',
    categorySlug: 'nau-nuong',
    price: 450000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'brown',
    size: 'M',
    brand: 'eva solo',
    image: 'assets/coc-giu-nhiet-da-ngoai.png',
    description: 'Cốc giữ nhiệt dã ngoại GSI Outdoors bọc vải dù cách nhiệt và quai cầm chắc chắn, nắp đậy chống tràn thông minh, giữ nóng/lạnh bền bỉ suốt cả ngày.'
  },
  {
    id: 3,
    title: 'Balo leo núi trekking 50L',
    category: 'Trại',
    categorySlug: 'trai',
    price: 399000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'L',
    brand: 'HAY',
    image: 'assets/balo-leo-nui.png',
    description: 'Balo leo núi trekking chuyên nghiệp dung tích 50L chống thấm nước, hệ thống trợ lực lưng thoáng khí, khóa kéo chống nước chuẩn quốc tế.'
  },
  {
    id: 4,
    title: 'Dây đai buộc hàng / chằng đồ dã ngoại có khóa cam',
    category: 'Trại',
    categorySlug: 'trai',
    price: 199000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    color: 'black',
    size: 'S',
    brand: 'Joseph Joseph',
    image: 'assets/day-dai-buoc-hang.png',
    description: 'Dây đai buộc hàng / chằng đồ dã ngoại Nite Ize tích hợp khóa cam hợp kim nhôm chịu lực, dây dệt mật độ cao chống trượt và chống mài mòn cực tốt.'
  },
  {
    id: 5,
    title: 'Bộ dao muỗng nĩa dã ngoại cao cấp',
    category: 'Phụ kiện',
    categorySlug: 'phu-kien',
    price: 429000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'beige',
    size: 'S',
    brand: 'Kähler',
    image: 'assets/bo-dao-muong-nia.png',
    description: 'Bộ dao muỗng nĩa dã ngoại Primus thép không gỉ cao cấp bọc đai da cách nhiệt gọn nhẹ, tiện lợi dùng trong các bữa tiệc nướng và cắm trại ngoài trời.'
  },
  {
    id: 6,
    title: 'Lều cắm trại 2 người REI Co-op',
    category: 'Trại',
    categorySlug: 'trai',
    price: 349000,
    oldPrice: 399000,
    rating: 4,
    badge: 'sale',
    color: 'yellow',
    size: 'M',
    brand: 'Louis Poulsen',
    image: 'assets/leu-cam-trai-2-nguoi.png',
    description: 'Lều cắm trại 2 người REI Co-op màu cam chống mưa bão PU3000mm, khung nhôm siêu bền nhẹ, cửa lưới chống côn trùng thông thoáng.'
  },
  {
    id: 7,
    title: 'Ấm đun nước dã ngoại Anodized 1.4L',
    category: 'Phụ kiện',
    categorySlug: 'phu-kien',
    price: 429000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'black',
    size: 'M',
    brand: 'magisso',
    image: 'assets/am-dun-nuoc-da-ngoai.png',
    description: 'Ấm đun nước dã ngoại hợp kim nhôm Anodized siêu nhẹ chịu nhiệt dung tích 1.4L, quai cầm bọc silicon chống nóng, đun sôi nhanh chóng tiện lợi.'
  },
  {
    id: 8,
    title: 'Dao gấp bỏ túi siêu nhẹ Deejo',
    category: 'Dụng cụ',
    categorySlug: 'dung-cu',
    price: 199000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'brown',
    size: 'S',
    brand: 'Vitra',
    image: 'assets/dao-gap-bo-tui.png',
    description: 'Dao gấp bỏ túi siêu nhẹ Deejo phong cách tối giản thanh lịch, cán dao ốp gỗ tự nhiên sang trọng, lưỡi thép không gỉ sắc bén siêu bền.'
  },

  // --- VÕNG DÃ NGOẠI ---
  {
    id: 101,
    title: 'Võng đôi dã ngoại Naturehike 210T',
    category: 'Trại',
    categorySlug: 'trai',
    price: 320000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'L',
    brand: 'ALESSI',
    image: 'assets/vong-doi-naturehike.png',
    description: 'Võng đôi dã ngoại Naturehike chính hãng chất liệu vải dù nylon 210T siêu bền chịu tải 200kg, kèm đầy đủ bộ dây dù bện và móc khóa leo núi carabiner cao cấp.'
  },
  {
    id: 102,
    title: 'Võng dã ngoại chống muỗi có khung định hình',
    category: 'Trại',
    categorySlug: 'trai',
    price: 180000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'black',
    size: 'M',
    brand: 'eva solo',
    image: 'assets/vong-chong-muoi-khung.png',
    description: 'Võng dã ngoại chống muỗi cao cấp tích hợp khung định hình tự bung thông minh, lưới mắt nhỏ chống côn trùng tuyệt đối, vải dù 2 lớp chịu lực siêu bền.'
  },
  {
    id: 103,
    title: 'Bộ võng dù dã ngoại có màn chống muỗi kèm đầy đủ phụ kiện',
    category: 'Trại',
    categorySlug: 'trai',
    price: 220000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'black',
    size: 'L',
    brand: 'HAY',
    image: 'assets/bo-vong-du-co-man.png',
    description: 'Bộ võng dù dã ngoại màu đen tích hợp màn chống muỗi mật độ cao, đi kèm đầy đủ phụ kiện: 2 móc carabiner thép, 2 dây đai bản dẹt treo cây, dây chằng và cọc ghim nhôm.'
  },
  {
    id: 104,
    title: 'Võng dù dã ngoại họa tiết rằn ri lính',
    category: 'Trại',
    categorySlug: 'trai',
    price: 150000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    color: 'brown',
    size: 'M',
    brand: 'Joseph Joseph',
    image: 'assets/vong-ran-ri-linh.png',
    description: 'Võng dù dã ngoại họa tiết rằn ri quân đội siêu bền, vải dù dệt sợi nylon 210T dai chắc chịu tải 150kg, kèm 2 móc khóa carabiner và dây buộc chuyên dụng.'
  },
  {
    id: 105,
    title: 'Võng vải canvas kẻ sọc dã ngoại',
    category: 'Phụ kiện',
    categorySlug: 'phu-kien',
    price: 60000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'yellow',
    size: 'S',
    brand: 'Kähler',
    image: 'assets/vong-canvas-ke-soc.png',
    description: 'Võng vải canvas kẻ sọc dã ngoại chất liệu sợi bông cotton canvas dày dặn êm ái, thoáng khí thấm hút mồ hôi tốt, gấp gọn tiện lợi mang đi dã ngoại công viên và cắm trại.'
  },
  {
    id: 106,
    title: 'Võng lều cắm trại chuyên nghiệp tích hợp bạt che mưa',
    category: 'Trại',
    categorySlug: 'trai',
    price: 3500000,
    oldPrice: 3990000,
    rating: 4,
    badge: 'sale',
    color: 'blue',
    size: 'L',
    brand: 'Louis Poulsen',
    image: 'assets/vong-leu-cam-trai.jpg',
    description: 'Hệ thống võng lều cắm trại dã ngoại chuyên nghiệp tích hợp màn chống côn trùng và mái tăng bạt che mưa bão PU5000mm, hoàn hảo cho những chuyến thám hiểm rừng sâu.'
  },
  {
    id: 107,
    title: 'Bộ võng xếp du lịch tháo gọn khung thép chữ V kèm võng vải canvas',
    category: 'Phụ kiện',
    categorySlug: 'phu-kien',
    price: 450000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'beige',
    size: 'L',
    brand: 'magisso',
    image: 'assets/bo-vong-xep-du-lich.png',
    description: 'Bộ võng xếp du lịch đa năng khung thép ống chịu lực thiết kế chân chữ V chống lật, tháo lắp thông minh không cần ốc vít, đi kèm võng vải canvas cao cấp và túi đựng du lịch tiện dụng.'
  },
  {
    id: 108,
    title: 'Võng dù du lịch/dã ngoại phối hai màu gấp gọn',
    category: 'Trại',
    categorySlug: 'trai',
    price: 90000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'M',
    brand: 'Vitra',
    image: 'assets/vong-du-hai-mau.png',
    description: 'Võng dù du lịch/dã ngoại phối hai màu xanh cốm - xanh rêu gấp gọn cao cấp chất liệu vải dù nylon 210T siêu dai chịu tải 150kg, gấp siêu gọn trong túi đựng liền thân, đi kèm khóa carabiner và dây chằng chắc chắn.'
  },

  // --- LỀU - TRẠI CAO CẤP ---
  {
    id: 201,
    title: 'Lều cắm trại tự đứng cho 2 người - 2 Seconds Fresh trắng',
    category: 'Trại',
    categorySlug: 'trai',
    price: 1299000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'beige',
    size: 'M',
    brand: 'ALESSI',
    image: 'assets/leu-2-seconds-fresh.png',
    description: 'Lều cắm trại tự đứng cho 2 người Quechua 2 Seconds Fresh màu trắng, công nghệ Fresh & Black cản sáng 99% chống nóng vượt trội, bật mở tự đứng chỉ trong 2 giây.'
  },
  {
    id: 202,
    title: 'Lều cắm trại MH100 cỡ XXL cho 4 người',
    category: 'Trại',
    categorySlug: 'trai',
    price: 3799000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'L',
    brand: 'eva solo',
    image: 'assets/leu-cam-trai-mh100-xxl.png',
    description: 'Lều cắm trại cao cấp Quechua MH100 cỡ XXL cho 4 người, thiết kế 1 phòng ngủ 1 phòng khách mái vòm cao đứng thoải mái, công nghệ vải Fresh & Black chống nóng cách nhiệt cản sáng 99% và chống mưa bão PU3000mm.'
  },
  {
    id: 203,
    title: 'Lều cắm trại 2 Seconds cho 3 người - Xanh lam',
    category: 'Trại',
    categorySlug: 'trai',
    price: 1999000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'L',
    brand: 'HAY',
    image: 'assets/leu-2-seconds-3-nguoi-xanh.png',
    description: 'Lều cắm trại tự đứng 2 Seconds cho 3 người màu xanh lam chính hãng Quechua, cơ chế tự bung trong 2 giây cực nhanh, 2 lớp chống thấm nước mưa lớn và chống gió giật cấp 6.'
  },
  {
    id: 204,
    title: 'Lều cắm trại Arpenaz 4.1 1 buồng ngủ cho 4 người',
    category: 'Trại',
    categorySlug: 'trai',
    price: 2999000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    color: 'beige',
    size: 'L',
    brand: 'Joseph Joseph',
    image: 'assets/leu-arpenaz-4-1.png',
    description: 'Lều cắm trại Quechua Arpenaz 4.1 thiết kế vòm hầm cao ráo 1 phòng khách đứng thoải mái kèm 1 buồng ngủ rộng rãi cho 4 người, công nghệ vải dù chống thấm nước mưa nhiệt đới PU2000mm và thông gió 2 đầu.'
  },
  {
    id: 205,
    title: 'Lều cắm trại 2 người cỡ XL công nghệ Fresh & Black - MH100 trắng/xanh ngọc',
    category: 'Trại',
    categorySlug: 'trai',
    price: 3199000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'L',
    brand: 'Kähler',
    image: 'assets/leu-mh100-2p-xl-fresh-black.png',
    description: 'Lều cắm trại 2 người cỡ XL Quechua MH100 trang bị công nghệ độc quyền Fresh & Black cách nhiệt giảm đến 17 độ C và cản sáng 99%, chống mưa bão nhiệt đới PU2000mm.'
  },
  {
    id: 206,
    title: 'Lều cắm trại 2 Seconds cho 3 người vải Fresh & Black',
    category: 'Trại',
    categorySlug: 'trai',
    price: 4399000,
    oldPrice: 4990000,
    rating: 4,
    badge: 'sale',
    color: 'black',
    size: 'L',
    brand: 'Louis Poulsen',
    image: 'assets/leu-2-seconds-3-nguoi-fresh-black.png',
    description: 'Lều cắm trại tự bung 2 Seconds cho 3 người công nghệ Fresh & Black cản sáng 99% và chống nóng vượt trội, thiết kế khí động học chịu gió cấp 6 và chống mưa lớn PU2000mm.'
  },
  {
    id: 207,
    title: 'Lều cắm trại bơm hơi cho 4 người - Air Seconds 4.1 F&B trắng',
    category: 'Trại',
    categorySlug: 'trai',
    price: 6999000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'beige',
    size: 'L',
    brand: 'magisso',
    image: 'assets/leu-air-seconds-4-1-fb.png',
    description: 'Lều cắm trại bơm hơi cao cấp cho 4 người Quechua Air Seconds 4.1 công nghệ Fresh & Black, dựng lều siêu tốc bằng bơm hơi áp suất chỉ trong 1 phút, phòng khách rộng đứng cao ráo và buồng ngủ tối cách nhiệt.'
  },
  {
    id: 208,
    title: 'Mái che lều dã ngoại 2 Seconds Easy - Trắng/Xanh',
    category: 'Trại',
    categorySlug: 'trai',
    price: 2099000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'M',
    brand: 'Vitra',
    image: 'assets/mai-che-leu-2-seconds-easy.png',
    description: 'Mái che lều dã ngoại Quechua 2 Seconds Easy màu Trắng/Xanh thiết kế cấu trúc bung mở nhanh tiện lợi, chống nắng UPF 50+ và chống mưa gió nhẹ, phù hợp cho các buổi dã ngoại công viên, bãi biển.'
  },

  // --- THIẾT BỊ ĐÈN & ĐỒNG HỒ DÃ NGOẠI ---
  {
    id: 301,
    title: 'Smart watches wood edition',
    category: 'Đèn',
    categorySlug: 'den',
    price: 599000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'blue',
    size: 'M',
    brand: 'ALESSI',
    image: 'assets/camping-product-9.jpg',
    description: 'Đèn dã ngoại tích hợp đồng hồ thông minh phiên bản ốp gỗ tự nhiên sang trọng, chống nước IPX7, chiếu sáng liên tục 48 giờ.'
  },
  {
    id: 302,
    title: 'Wine bottle lantern dã ngoại',
    category: 'Đèn',
    categorySlug: 'den',
    price: 399000,
    oldPrice: null,
    rating: 4,
    badge: 'hot',
    color: 'black',
    size: 'M',
    brand: 'HAY',
    image: 'assets/camping-product-11.jpg',
    description: 'Đèn lồng dã ngoại phong cách bình rượu vintage ánh sáng vàng ấm cúng, pin sạc Type-C dung lượng cao.'
  },
  {
    id: 303,
    title: 'Đồng hồ la bàn dã ngoại chuyên dụng',
    category: 'Đồng hồ',
    categorySlug: 'dong-ho',
    price: 199000,
    oldPrice: null,
    rating: 5,
    badge: null,
    color: 'brown',
    size: 'S',
    brand: 'Vitra',
    image: 'assets/dao-gap-bo-tui.png',
    description: 'Đồng hồ la bàn định hướng dã ngoại độ chính xác cao, vỏ hợp kim chống va đập, dạ quang xem giờ trong bóng tối.'
  },
  {
    id: 304,
    title: 'Đồng hồ sinh tồn tích hợp dây sinh tồn paracord',
    category: 'Đồng hồ',
    categorySlug: 'dong-ho',
    price: 350000,
    oldPrice: null,
    rating: 5,
    badge: 'new',
    color: 'black',
    size: 'M',
    brand: 'Joseph Joseph',
    image: 'assets/day-dai-buoc-hang.png',
    description: 'Đồng hồ dã ngoại sinh tồn tích hợp dây sinh tồn paracord, còi báo động cứu hộ và thanh đánh lửa khẩn cấp.'
  }
];


// Helper: Format Currency (VND)
function formatPrice(amount) {
  return new Intl.NumberFormat('en-US').format(amount) + ' đ';
}

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('camping_cart')) || [];

// ==========================================================================
// 1. HERO BANNER SLIDER
// ==========================================================================
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slider .slide');
  if (!slides || slides.length === 0) return;

  const dots = document.querySelectorAll('.slider-dots .dot');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  let currentSlide = 0;
  let slideInterval = null;

  function showSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;

    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
  }

  function nextSlide() { showSlide(currentSlide + 1); }
  function prevSlide() { showSlide(currentSlide - 1); }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.dataset.slide);
      showSlide(idx);
      resetInterval();
    });
  });

  function startInterval() { slideInterval = setInterval(nextSlide, 5500); }
  function resetInterval() { clearInterval(slideInterval); startInterval(); }

  startInterval();
}

// ==========================================================================
// 2. STICKY HEADER & SCROLL BEHAVIOR
// ==========================================================================
function initStickyHeader() {
  const header = document.querySelector('.main-header-wrapper');
  if (!header) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 150) {
      header.classList.add('is-sticky');
    } else {
      header.classList.remove('is-sticky');
    }
  });
}

// ==========================================================================
// 3. RENDER PRODUCT GRIDS
// ==========================================================================
function renderProductCard(p) {
  let badgeHtml = '';
  if (p.badge === 'new') {
    badgeHtml = `<div class="badge-clean new">NEW</div>`;
  } else if (p.badge === 'sale') {
    badgeHtml = `<div class="badge-clean sale">-13%</div>`;
  } else if (p.badge === 'hot') {
    badgeHtml = `<div class="badge-clean hot">HOT</div>`;
  }

  let ratingHtml = '<div class="product-rating-clean"></div>';
  if (p.rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += `<i class="fa-${i < p.rating ? 'solid' : 'regular'} fa-star"></i>`;
    }
    ratingHtml = `<div class="product-rating-clean">${stars}</div>`;
  }

  let priceHtml = '';
  if (p.isRangePrice) {
    priceHtml = `<div class="product-price-clean"><span class="current-price">199,000 đ – 450,000 đ</span></div>`;
  } else if (p.oldPrice) {
    priceHtml = `<div class="product-price-clean"><span class="old-price">${formatPrice(p.oldPrice)}</span><span class="current-price">${formatPrice(p.price)}</span></div>`;
  } else {
    priceHtml = `<div class="product-price-clean"><span class="current-price">${formatPrice(p.price)}</span></div>`;
  }

  return `
    <div class="product-card-woodmart" data-id="${p.id}">
      ${badgeHtml}
      <button class="card-quick-search-btn" onclick="openQuickView(${p.id})" title="Xem nhanh" aria-label="Xem nhanh">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>

      <div class="product-thumb-wrap-clean">
        <img src="${p.image}" alt="${p.title}" class="product-thumb-clean" id="p-thumb-${p.id}">
      </div>

      <div class="product-info-clean">
        <h4 class="product-title-clean" onclick="openQuickView(${p.id})" title="${p.title}">${p.title}</h4>
        <div class="product-category-clean">${p.category}</div>
        ${ratingHtml}
        ${priceHtml}
      </div>
    </div>
  `;
}

function renderProductsGrid(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = list.map(p => renderProductCard(p)).join('');
}

// ==========================================================================
// 4. PRODUCT TAB FILTERING (Phụ kiện cắm trại on Homepage)
// ==========================================================================
function initProductTabs() {
  const tabs = document.querySelectorAll('.product-tabs-clean .tab-btn-clean');
  if (!tabs || tabs.length === 0) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const tabType = tab.dataset.tab;
      
      let filtered = productsDB;
      if (tabType === 'bestseller') {
        filtered = productsDB.filter(p => p.tab === 'bestseller' || p.rating >= 4);
      } else if (tabType === 'accessories') {
        filtered = productsDB.filter(p => p.tab === 'accessories' || p.category === 'Phụ kiện' || p.category === 'Dụng cụ');
      }
      renderProductsGrid('main-products-grid', filtered);
    });
  });
}

// ==========================================================================
// 5. SHOP PAGE FILTERING & SORTING (Shop page)
// ==========================================================================
let shopCurrentList = [...shopProductsDB];
let shopActiveCategory = 'all';
let shopActiveColor = null;
let shopActiveBrand = null;
let shopMaxPrice = 7000000;
let shopSortMode = 'default';
let shopPageSize = 12;
let shopColumns = 3;

function initShopPage() {
  const shopGrid = document.getElementById('shop-products-grid');
  if (!shopGrid) return;

  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('cat');
  if (catParam) {
    filterShopByCategory(catParam);
  } else {
    applyFilters();
  }
}

function filterShopByCategory(catSlug) {
  shopActiveCategory = catSlug;
  const catItems = document.querySelectorAll('.shop-cat-item, .shop-cat-pill');
  catItems.forEach(item => {
    item.classList.toggle('active', item.dataset.cat === catSlug);
  });
  applyFilters();
}

function handlePriceSlider(val) {
  shopMaxPrice = parseInt(val);
  const maxLabel = document.getElementById('price-max-val');
  if (maxLabel) {
    maxLabel.textContent = formatPrice(shopMaxPrice);
  }
}

function filterByColor(colorName) {
  if (shopActiveColor === colorName) {
    shopActiveColor = null;
  } else {
    shopActiveColor = colorName;
  }
  const colorItems = document.querySelectorAll('.color-swatch-item');
  colorItems.forEach(item => {
    const isThis = item.innerText.toLowerCase().includes(colorName);
    item.classList.toggle('active', shopActiveColor && isThis);
  });
  applyFilters();
}

function filterByBrand(brandName) {
  if (shopActiveBrand === brandName) {
    shopActiveBrand = null;
  } else {
    shopActiveBrand = brandName;
  }
  const brandItems = document.querySelectorAll('.brand-item-logo');
  brandItems.forEach(item => {
    item.classList.toggle('active', item.textContent.trim() === shopActiveBrand);
  });
  applyFilters();
}

function handleShopSort(sortVal) {
  shopSortMode = sortVal;
  applyFilters();
}

function setShopPageSize(size) {
  shopPageSize = parseInt(size);
  const buttons = document.querySelectorAll('.btn-show-count');
  buttons.forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.textContent) === shopPageSize);
  });
  applyFilters();
}

function setShopColumns(cols) {
  shopColumns = cols;
  const grid = document.getElementById('shop-products-grid');
  const btn2 = document.getElementById('toggle-grid-2');
  const btn3 = document.getElementById('toggle-grid-3');
  const btn4 = document.getElementById('toggle-grid-4');

  if (grid) {
    if (cols === 3) {
      grid.className = 'products-grid-woodmart shop-grid-3col';
      if (btn3) btn3.classList.add('active');
      if (btn2) btn2.classList.remove('active');
      if (btn4) btn4.classList.remove('active');
    } else if (cols === 4) {
      grid.className = 'products-grid-woodmart';
      if (btn4) btn4.classList.add('active');
      if (btn2) btn2.classList.remove('active');
      if (btn3) btn3.classList.remove('active');
    } else if (cols === 2) {
      grid.className = 'products-grid-woodmart';
      grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
      if (btn2) btn2.classList.add('active');
      if (btn3) btn3.classList.remove('active');
      if (btn4) btn4.classList.remove('active');
    }
  }
}

function applyFilters() {
  const shopGrid = document.getElementById('shop-products-grid');
  if (!shopGrid) return;

  let result = [...shopProductsDB];

  // Category filter
  if (shopActiveCategory !== 'all') {
    result = result.filter(p => p.categorySlug === shopActiveCategory);
  }

  // Price filter
  result = result.filter(p => p.price <= shopMaxPrice);

  // Color filter
  if (shopActiveColor) {
    result = result.filter(p => p.color === shopActiveColor);
  }

  // Brand filter
  if (shopActiveBrand) {
    result = result.filter(p => p.brand === shopActiveBrand);
  }

  // Sale filter
  const stockSale = document.getElementById('stock-sale');
  if (stockSale && stockSale.checked) {
    result = result.filter(p => p.badge === 'sale' || p.oldPrice !== null);
  }

  // Sorting
  if (shopSortMode === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (shopSortMode === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (shopSortMode === 'rating') {
    result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (shopSortMode === 'newest') {
    result.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
  }

  shopCurrentList = result;

  const displayList = result.slice(0, shopPageSize);
  if (displayList.length === 0) {
    shopGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 0; color: #888;">
        <i class="fa-solid fa-box-open" style="font-size: 45px; color: #ddd; margin-bottom: 14px;"></i>
        <p>Không tìm thấy sản phẩm nào phù hợp với bộ lọc đã chọn.</p>
        <button class="btn btn-primary" style="margin-top: 15px;" onclick="resetShopFilters()">Xem tất cả sản phẩm</button>
      </div>
    `;
  } else {
    shopGrid.innerHTML = displayList.map(p => renderProductCard(p)).join('');
  }
}

function resetShopFilters() {
  shopActiveCategory = 'all';
  shopActiveColor = null;
  shopActiveBrand = null;
  shopMaxPrice = 7000000;
  shopSortMode = 'default';
  const slider = document.getElementById('price-slider');
  if (slider) slider.value = 890000;
  const maxLabel = document.getElementById('price-max-val');
  if (maxLabel) maxLabel.textContent = '890,000 đ';
  
  const catItems = document.querySelectorAll('.shop-cat-item, .shop-cat-pill');
  catItems.forEach(item => item.classList.remove('active'));

  const colorItems = document.querySelectorAll('.color-swatch-item');
  colorItems.forEach(item => item.classList.remove('active'));

  const brandItems = document.querySelectorAll('.brand-item-logo');
  brandItems.forEach(item => item.classList.remove('active'));

  applyFilters();
}

// ==========================================================================
// 6. VIDEO MODAL POPUP PLAYER
// ==========================================================================
function openVideoModal(videoUrl) {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-modal-iframe');
  if (modal && iframe) {
    iframe.src = videoUrl || 'https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1';
    modal.classList.add('active');
    document.getElementById('overlay-backdrop').classList.add('active');
  }
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  const iframe = document.getElementById('video-modal-iframe');
  if (modal && iframe) {
    iframe.src = '';
    modal.classList.remove('active');
    document.getElementById('overlay-backdrop').classList.remove('active');
  }
}

// ==========================================================================
// 7. CART DRAWER & STATE MANAGEMENT
// ==========================================================================
function updateCartUI() {
  const cartList = document.getElementById('cart-items-list');
  const cartCountBadges = document.querySelectorAll('.cart-badge, .mobile-cart-badge');
  const cartSubtotalEl = document.getElementById('cart-subtotal-val');
  const freeShippingFill = document.getElementById('shipping-progress-fill');
  const freeShippingText = document.getElementById('free-shipping-text');

  let totalQty = 0;
  let subtotal = 0;

  if (cart.length === 0) {
    if (cartList) {
      cartList.innerHTML = `
        <div style="text-align: center; padding: 40px 0; color: #888;">
          <i class="fa-solid fa-basket-shopping" style="font-size: 40px; color: #ddd; margin-bottom: 12px;"></i>
          <p>Giỏ hàng của bạn đang trống.</p>
        </div>
      `;
    }
  } else {
    if (cartList) {
      cartList.innerHTML = cart.map((item, idx) => {
        totalQty += item.qty;
        subtotal += item.price * item.qty;
        return `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-info">
              <div class="cart-item-title">${item.title}</div>
              <div class="cart-item-price">${formatPrice(item.price)}</div>
              <div class="cart-qty-ctrl">
                <button onclick="changeCartQty(${idx}, -1)">-</button>
                <input type="text" value="${item.qty}" readonly>
                <button onclick="changeCartQty(${idx}, 1)">+</button>
              </div>
            </div>
            <button class="cart-item-remove" onclick="removeCartItem(${idx})" title="Xóa sản phẩm">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        `;
      }).join('');
    }
  }

  totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountBadges.forEach(badge => badge.textContent = totalQty);
  if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(subtotal);

  const threshold = 500000;
  if (freeShippingFill && freeShippingText) {
    const percent = Math.min(100, Math.round((subtotal / threshold) * 100));
    freeShippingFill.style.width = percent + '%';
    if (subtotal >= threshold) {
      freeShippingText.innerHTML = `🎉 Bạn đã được <strong>MIỄN PHÍ VẬN CHUYỂN!</strong>`;
    } else {
      const remaining = threshold - subtotal;
      freeShippingText.innerHTML = `Mua thêm <strong>${formatPrice(remaining)}</strong> để được MIỄN PHÍ VẬN CHUYỂN!`;
    }
  }

  localStorage.setItem('camping_cart', JSON.stringify(cart));
}

function addToCart(product, qty = 1) {
  const exist = cart.find(item => item.id === product.id);
  if (exist) {
    exist.qty += qty;
  } else {
    cart.push({ ...product, qty: qty });
  }
  updateCartUI();
  showToast(`Đã thêm "${product.title}" vào giỏ hàng!`);
  openCartDrawer();
}

function changeCartQty(index, delta) {
  if (cart[index]) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    updateCartUI();
  }
}

function removeCartItem(index) {
  if (cart[index]) {
    const name = cart[index].title;
    cart.splice(index, 1);
    updateCartUI();
    showToast(`Đã xóa "${name}" khỏi giỏ hàng.`);
  }
}

function openCartDrawer() {
  document.getElementById('cart-drawer').classList.add('active');
  document.getElementById('overlay-backdrop').classList.add('active');
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').classList.remove('active');
  document.getElementById('overlay-backdrop').classList.remove('active');
}

// ==========================================================================
// 8. QUICK VIEW MODAL
// ==========================================================================
let currentQvProduct = null;

function openQuickView(id) {
  const allProds = [...productsDB, ...productsVong, ...productsLeuTrai, ...shopProductsDB];
  const p = allProds.find(item => item.id === id);
  if (!p) return;

  currentQvProduct = p;
  const modal = document.getElementById('quickview-modal');
  const imgEl = document.getElementById('qv-img');
  const catEl = document.getElementById('qv-category');
  const titleEl = document.getElementById('qv-title');
  const priceEl = document.getElementById('qv-price');
  const ratingEl = document.getElementById('qv-rating');
  const qtyInput = document.getElementById('qv-qty-input');

  imgEl.src = p.image;
  catEl.textContent = p.category;
  titleEl.textContent = p.title;
  priceEl.innerHTML = p.oldPrice 
    ? `<span style="text-decoration:line-through;color:#999;font-size:16px;margin-right:10px;">${formatPrice(p.oldPrice)}</span> ${formatPrice(p.price)}` 
    : formatPrice(p.price);

  let stars = '';
  for (let i = 0; i < 5; i++) {
    stars += `<i class="fa-${i < (p.rating || 5) ? 'solid' : 'regular'} fa-star"></i>`;
  }
  if (ratingEl) ratingEl.innerHTML = stars;
  if (qtyInput) qtyInput.value = 1;

  modal.classList.add('active');
  document.getElementById('overlay-backdrop').classList.add('active');
}

function closeQuickView() {
  document.getElementById('quickview-modal').classList.remove('active');
  document.getElementById('overlay-backdrop').classList.remove('active');
}

function qvChangeQty(delta) {
  const input = document.getElementById('qv-qty-input');
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  input.value = val;
}

function qvAddToCart() {
  if (currentQvProduct) {
    const qty = parseInt(document.getElementById('qv-qty-input').value) || 1;
    addToCart(currentQvProduct, qty);
    closeQuickView();
  }
}

// ==========================================================================
// 9. SEARCH MODAL & AUTOCOMPLETE
// ==========================================================================
function openSearchModal() {
  document.getElementById('search-modal').classList.add('active');
  document.getElementById('overlay-backdrop').classList.add('active');
  setTimeout(() => document.getElementById('search-modal-input').focus(), 100);
}

function closeSearchModal() {
  document.getElementById('search-modal').classList.remove('active');
  document.getElementById('overlay-backdrop').classList.remove('active');
}

function handleLiveSearch(query) {
  const listEl = document.getElementById('search-results-list');
  const q = query.trim().toLowerCase();
  if (!q) {
    listEl.innerHTML = '<div style="color:#999;font-size:12.5px;padding:10px 0;">Nhập tên sản phẩm để tìm kiếm...</div>';
    return;
  }

  const allProds = [...productsDB, ...productsVong, ...productsLeuTrai, ...shopProductsDB];
  const unique = [];
  const seen = new Set();
  for (const p of allProds) {
    if (!seen.has(p.title)) {
      seen.add(p.title);
      unique.push(p);
    }
  }

  const matched = unique.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

  if (matched.length === 0) {
    listEl.innerHTML = '<div style="color:#e53935;font-size:13px;padding:10px 0;">Không tìm thấy sản phẩm phù hợp.</div>';
    return;
  }

  listEl.innerHTML = matched.map(p => `
    <div class="search-res-item" onclick="openQuickView(${p.id}); closeSearchModal();">
      <img src="${p.image}" alt="${p.title}">
      <div style="flex:1;">
        <div style="font-weight:600;font-size:13px;color:#242424;">${p.title}</div>
        <div style="font-size:11.5px;color:#888;">${p.category}</div>
      </div>
      <div style="font-weight:700;font-size:13px;color:#4a5d3f;">${formatPrice(p.price)}</div>
    </div>
  `).join('');
}

// ==========================================================================
// 10. AUTH LOGIN / REGISTER MODAL
// ==========================================================================
function openAuthModal(tab = 'login') {
  document.getElementById('auth-modal').classList.add('active');
  document.getElementById('overlay-backdrop').classList.add('active');
  switchAuthTab(tab);
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('active');
  document.getElementById('overlay-backdrop').classList.remove('active');
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('auth-login-form');
  const registerForm = document.getElementById('auth-register-form');
  const loginTabBtn = document.getElementById('tab-btn-login');
  const registerTabBtn = document.getElementById('tab-btn-register');

  if (tab === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    loginTabBtn.classList.add('active');
    registerTabBtn.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    loginTabBtn.classList.remove('active');
    registerTabBtn.classList.add('active');
  }
}

// ==========================================================================
// 11. TOAST NOTIFICATION
// ==========================================================================
function showToast(message) {
  const toast = document.getElementById('toast-notice');
  const textEl = document.getElementById('toast-msg');
  textEl.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function closeAllModals() {
  closeCartDrawer();
  closeQuickView();
  closeSearchModal();
  closeAuthModal();
  closeVideoModal();
}

// ==========================================================================
// INITIALIZATION ON DOM READY
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlider();
  initStickyHeader();

  // If on Homepage (index.html), render homepage product grids
  const mainGrid = document.getElementById('main-products-grid');
  if (mainGrid) {
    renderProductsGrid('main-products-grid', productsDB);
    renderProductsGrid('vong-products-grid', productsVong);
    renderProductsGrid('leutrai-products-grid', productsLeuTrai);
    initProductTabs();
  }

  // If on Shop page (shop.html), render shop filters & products
  const shopGrid = document.getElementById('shop-products-grid');
  if (shopGrid) {
    initShopPage();
  }

  updateCartUI();

  const backdrop = document.getElementById('overlay-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', closeAllModals);
  }

  const searchInput = document.getElementById('search-modal-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleLiveSearch(e.target.value));
  }

  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Cảm ơn bạn đã đăng ký! Mã giảm giá 10% đã gửi vào email.');
      newsletterForm.reset();
    });
  }
});


// FAQ Accordion Handler (Contact Page)
function toggleFaqAccordion(headerEl) {
  const item = headerEl.parentElement;
  const isActive = item.classList.contains('active');
  const allItems = document.querySelectorAll('.faq-accordion-item');
  
  allItems.forEach(i => {
    i.classList.remove('active');
    const arrow = i.querySelector('.faq-arrow-icon');
    if (arrow) {
      arrow.className = 'fa-solid fa-chevron-down faq-arrow-icon';
    }
  });

  if (!isActive) {
    item.classList.add('active');
    const arrow = item.querySelector('.faq-arrow-icon');
    if (arrow) {
      arrow.className = 'fa-solid fa-chevron-up faq-arrow-icon';
    }
  }
}


// Password Visibility Toggle (Account Page)
function togglePasswordVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const icon = btnEl.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    if (icon) icon.className = 'fa-regular fa-eye-slash';
  } else {
    input.type = 'password';
    if (icon) icon.className = 'fa-regular fa-eye';
  }
}


// Cart Page Management Logic
let cartPagePrices = {
  1: 299000,
  3: 399000
};

let cartPageQuantities = {
  1: 1,
  3: 1
};

function updateCartPageQty(id, delta) {
  let current = cartPageQuantities[id] || 1;
  let next = current + delta;
  if (next < 1) next = 1;
  cartPageQuantities[id] = next;
  
  const input = document.getElementById('qty-input-' + id);
  if (input) input.value = next;

  const subtotalEl = document.getElementById('subtotal-item-' + id);
  if (subtotalEl) {
    let sub = next * cartPagePrices[id];
    subtotalEl.innerText = sub.toLocaleString('vi-VN') + ' đ';
  }

  recalcCartPageTotals();
}

function removeCartPageItem(id) {
  const row = document.querySelector('tr[data-item-id="' + id + '"]');
  if (row) {
    row.remove();
    delete cartPageQuantities[id];
    recalcCartPageTotals();
    showToast('Đã xóa sản phẩm khỏi giỏ hàng!');
  }
}

function recalcCartPageTotals() {
  let total = 0;
  let count = 0;
  for (let id in cartPageQuantities) {
    total += cartPageQuantities[id] * (cartPagePrices[id] || 0);
    count += cartPageQuantities[id];
  }

  const subtotalEl = document.getElementById('cart-page-subtotal');
  const grandTotalEl = document.getElementById('cart-page-grand-total');
  const badgeEl = document.getElementById('header-cart-badge');

  if (subtotalEl) subtotalEl.innerText = total.toLocaleString('vi-VN') + ' đ';
  if (grandTotalEl) grandTotalEl.innerText = total.toLocaleString('vi-VN') + ' đ';
  if (badgeEl) badgeEl.innerText = count;

  if (count === 0) {
    const tbody = document.getElementById('cart-page-tbody');
    if (tbody) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:40px 0;color:#888;">Giỏ hàng của bạn đang trống. <a href="shop.html" style="color:var(--primary-color);font-weight:700;">Mua sắm ngay</a></td></tr>';
    }
  }
}

function applyCartPageCoupon() {
  const input = document.getElementById('cart-coupon-code');
  if (!input || !input.value.trim()) {
    showToast('Vui lòng nhập mã giảm giá!');
    return;
  }
  showToast('Áp dụng mã giảm giá ' + input.value.trim().toUpperCase() + ' thành công! (-10%)');
  input.value = '';
}


function toggleCheckoutCouponBox() {
  const box = document.getElementById('checkout-coupon-box');
  if (!box) return;
  if (box.style.display === 'none' || !box.style.display) {
    box.style.display = 'block';
  } else {
    box.style.display = 'none';
  }
}

function applyCheckoutCoupon() {
  const input = document.getElementById('chk-coupon-input');
  if (!input || !input.value.trim()) {
    showToast('Vui lòng nhập mã giảm giá!');
    return;
  }
  showToast('Áp dụng mã ' + input.value.trim().toUpperCase() + ' thành công!');
  input.value = '';
}

function switchPaymentMethod(method) {
  const descBacs = document.getElementById('desc-bacs');
  const descCod = document.getElementById('desc-cod');
  if (method === 'bacs') {
    if (descBacs) descBacs.style.display = 'block';
    if (descCod) descCod.style.display = 'none';
  } else {
    if (descBacs) descBacs.style.display = 'none';
    if (descCod) descCod.style.display = 'block';
  }
}

function handlePlaceOrder() {
  showToast('🎉 Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại Camping.');
  setTimeout(() => {
    location.href = 'index.html';
  }, 2500);
}


// Checkout Page Logic & QR Modal
function toggleCheckoutCouponBox() {
  const box = document.getElementById('checkout-coupon-box');
  if (!box) return;
  if (box.style.display === 'none' || !box.style.display) {
    box.style.display = 'block';
  } else {
    box.style.display = 'none';
  }
}

function applyCheckoutCoupon() {
  const input = document.getElementById('chk-coupon-input');
  if (!input || !input.value.trim()) {
    showToast('Vui lòng nhập mã giảm giá!');
    return;
  }
  showToast('Áp dụng mã ' + input.value.trim().toUpperCase() + ' thành công!');
  input.value = '';
}

function switchPaymentMethod(method) {
  const descBacs = document.getElementById('desc-bacs');
  const descCod = document.getElementById('desc-cod');
  if (method === 'bacs') {
    if (descBacs) descBacs.style.display = 'block';
    if (descCod) descCod.style.display = 'none';
  } else {
    if (descBacs) descBacs.style.display = 'none';
    if (descCod) descCod.style.display = 'block';
  }
}

function handlePlaceOrder() {
  const selectedMethod = document.querySelector('input[name="payment_method"]:checked')?.value || 'bacs';
  
  if (selectedMethod === 'bacs') {
    // Generate order code
    const orderCode = '#CAM' + Math.floor(1000 + Math.random() * 9000);
    const orderCodeEl = document.getElementById('qr-order-code');
    if (orderCodeEl) orderCodeEl.innerText = 'Thanh toan ' + orderCode;
    
    // Open QR Payment Modal
    const modal = document.getElementById('qr-payment-modal');
    const backdrop = document.getElementById('overlay-backdrop');
    if (modal) modal.classList.add('active');
    if (backdrop) backdrop.classList.add('active');
  } else {
    // COD Place order directly
    showToast('🎉 Đặt hàng thành công! Chúng tôi sẽ giao hàng thu tiền tận nơi (COD).');
    setTimeout(() => {
      location.href = 'index.html';
    }, 2500);
  }
}

function closeQrModal() {
  const modal = document.getElementById('qr-payment-modal');
  const backdrop = document.getElementById('overlay-backdrop');
  if (modal) modal.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');
}

function copyStkToClipboard(stk) {
  navigator.clipboard.writeText(stk).then(() => {
    showToast('Đã sao chép số tài khoản: ' + stk);
  }).catch(() => {
    showToast('Số tài khoản: ' + stk);
  });
}

function confirmTransferDone() {
  closeQrModal();
  showToast('🎉 Đã xác nhận chuyển khoản thành công! Cảm ơn bạn đã mua hàng.');
  setTimeout(() => {
    location.href = 'index.html';
  }, 2500);
}
