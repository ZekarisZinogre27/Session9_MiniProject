let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];
let choice;

do {
    choice = +prompt(
`--- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình
Vui lòng nhập lựa chọn của bạn (1-7):`
    );

    switch (choice) {

        case 1:
            let listPremiumProducts = names.filter((name, index) => prices[index] > 500);
            console.log("Danh sách sản phẩm cao cấp (>500):");
            console.log(listPremiumProducts.join(", "));
            break;

        case 2:
            let outOfStock = stocks.some(stock => stock === 0);
            let pricesAbove100 = prices.every(price => price > 100);
            console.log(`Kết quả kiểm định:
- Có sản phẩm hết hàng: ${outOfStock ? "Có" : "Không"}
- Tất cả sản phẩm giá > 100: ${pricesAbove100 ? "Đúng" : "Sai"}`);
            break;

        case 3:
            let totalValue = prices.reduce((total, price, index) => {
                return total + price * stocks[index];
            }, 0);
            console.log(`Tổng giá trị tài sản hiện có trong kho: ${totalValue.toLocaleString()} USD`);
            break;

        case 4:
            prices = prices.map(price => +(price * 0.9).toFixed(2));
            console.log("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
            break;

        case 5:
            let keyword = prompt("Nhập tên sản phẩm cần tìm:");
            if (!keyword) break;
            keyword = keyword.toLowerCase();

            let result = [];
            names.forEach((name, index) => {
                if (name.toLowerCase().includes(keyword)) {
                    result.push(`${name} - Giá: ${prices[index]} USD - Kho: ${stocks[index]}`);
                }
            });

            if (result.length) {
                console.log("Kết quả tìm kiếm:");
                console.log(result.join("\n"));
            } else {
                console.log("Không tìm thấy sản phẩm nào.");
            }
            break;

        case 6:
            let stockReport = names.map((name, index) => {
                let status = stocks[index] > 0 
                    ? `Còn hàng (${stocks[index]})`
                    : `Hết hàng (0)`;
                return `${name}: ${status}`;
            });
            console.log("Báo cáo tồn kho:");
            console.log(stockReport.join("\n"));
            break;

        case 7:
            console.log("Thoát chương trình.");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }

} while (choice !== 7);