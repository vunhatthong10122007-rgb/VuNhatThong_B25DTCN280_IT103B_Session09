let names = ["iPhone 15 Pro Max", "Samsung Galaxy S24 Ultra", "Xiaomi Redmi Note 13", "Xiaomi 14 Ultra", "OPPO Find X7 Ultra"];
let prices = [2500, 2250, 450, 2400, 2000];
let stocks = [15, 25, 0, 14, 7];
let choice;
do {
    choice = +prompt(
        "--------Quản lý kho hàng--------\n"+
        "1.Sản phẩm trên 500\n"+
        "2.Kiểm định trạng thái (còn/hết)\n"+
        "3.Phân tích giá trị vốn hóa\n"+
        "4.Triển khai chiến dịch chiết khấu(giảm 10%)\n"+
        "5.Truy vấn sản phẩm theo từ khóa\n"+
        "6.Báo cáo tình trạng tồn kho\n"+
        "7.Thoát chương trình"
    );
    switch (choice) {
        case 1:
            const mobile = names.filter((_,index) => prices[index]>500);
            alert(`danh sách sản phẩm cao cấp trên 500: ${mobile}`);
            break;
        case 2:
            const status = names.some((_,index) => stocks[index] === 0);
            if (status===true) {
                alert("sản phẩm hết hàng: có");
            }else{
                alert("sản phẩm hết hàng: không");
            }
            const price = names.every((_,index) => prices[index] === 0);
            if (price===true) {
                alert("tất cả sản phẩm > 100: đúng");
            }else{
                alert("tất cả sản phẩm > 100: sai");
            }
            break;
        case 3:
            const money = prices.reduce((sum, cur, index) => sum+cur*stocks[index] , 0);
            alert(`tổng giá trị mặt hàng hiện có : ${money} Tr VNĐ`)
            break;
        case 4:
            prices.forEach((value, index, arr) =>{
                arr[index]=value*0.9;
            })
            alert("đã cập nhật giảm giá 10% tất cả các sản phẩm.");
            break;
        case 5:
            let keyword = prompt("Nhập tên sản phẩm cần tìm:").toLowerCase();
            let results = [];

            names.forEach((name, index) => {
                if (name.toLowerCase().includes(keyword)) {
                    results.push(`${name} - Giá: ${prices[index]} - Kho: ${stocks[index]}`);
                }
            });

            alert(results.length > 0
                ? "Kết quả tìm kiếm:\n" + results.join("\n"): "Không tìm thấy sản phẩm nào."
            );
            break;
        case 6:
            let statusReport = stocks.map((qty, index) => {
            let status = qty > 0 ? "Còn hàng" : "Hết hàng";
                return `${names[index]}: ${status} (${qty})`;
            });
            alert("Báo cáo tồn kho:\n" + statusReport.join("\n"));
            break;
        case 7:
            alert("cám ơn đã sử dụng.Đã thoát chương trình")
            break;
        default:
            alert("Vui lòng nhập đúng lựa chọn từ 1-7!!!");
            break;
    }
} while (choice!==7);