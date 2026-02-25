let name = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];
let choice;

function filterMenu() {
    let result = name.map(function (element, index) {
        return element + " - " + prices[index];
    });
    let newResult = result.filter(function (element) {
        let arr = element.split(" - ");
        let price = Number(arr[1]);
        return price > 500;
    });
    alert("Danh sách sản phẩm cao cấp (>500)\n" +
        newResult.join("\n"));
}

function checkMenu() {
    let flag = false;
    let flag_1 = true;

    for (let i = 0; i < stocks.length; i++) {
        flag = stocks[i] == 0 ? true : flag;
    }

    for (let i = 0; i < prices.length; i++) {
        flag_1 = prices[i] <= 100 ? false : flag_1;
    }

    alert(`
        Kết quả kiểm định sản phẩm:
        - Có sản phẩm hết hàng: ${flag ? "Có" : "Không"}
        - Tất cả sản phẩm giá > 100: ${flag_1 ? "Đúng" : "Sai"}
    `);
}

function calculateInventoryWorth() {
    const inventoryWorth = prices.reduce((sum, cost, i) => {
        return sum + cost * stocks[i];
    }, 0);

    alert(
        `Tổng giá trị hàng tồn kho hiện tại: ${inventoryWorth.toLocaleString()} USD`
    );
}

function Analysis() {
    prices.forEach((price, index) => {
        prices[index] = price * 0.9;
    });
    alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
}

function searchProduct() {
    const key = prompt("Nhập tên sản phẩm cần tìm:");
    if (!key) return;

    const keyword = key.trim().toLowerCase();
    const foundList = [];

    for (let i = 0; i < name.length; i++) {
        const productName = name[i].toLowerCase();

        if (productName.includes(keyword)) {
            foundList.push(
                `${name[i]} | Giá: ${prices[i]} | Kho: ${stocks[i]}`
            );
        }
    }
    alert(
        foundList.length
            ? `Kết quả tìm kiếm:\n${foundList.join("\n")}`
            : "Không tìm thấy sản phẩm phù hợp."
    );
}

function showInventoryStatus() {
    const reportList = stocks.map((amount, i) => {
        const availability = amount > 0 ? "Còn hàng" : "Hết hàng";
        return `${name[i]} | Trạng thái: ${availability} | Số lượng: ${amount}`;
    });
    alert("Báo cáo tình trạng kho:\n" + reportList.join("\n"));
}

do {
    choice = +prompt(`
    --- HỆ THỐNG QUẢN LÝ KHO HÀNG ---
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
3. Phân tích giá trị vốn hóa (Tổng tài sản)
4. Triển khai chiến dịch chiết khấu (Giảm 10%)
5. Truy vấn sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát chương trình

Vui lòng nhập lựa chọn của bạn (1-7):
`);

    switch (choice) {
        case 1:
            filterMenu();
            break;
        case 2:
            checkMenu();
            break;
        case 3:
            calculateInventoryWorth();
            break;
        case 4:
            Analysis();
            break;
        case 5:
            searchProduct();
            break;
        case 6:
            showInventoryStatus();
            break;
        case 7:
            alert(`Đã thoát chương trình. Hẹn gặp lại!`);
            break;
        default:
            alert(`Lựa chọn không hợp lệ. Vui lòng nhập từ 1 đến 7.`);
    }
} while (choice !== 7)

