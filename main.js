
const outputEL = document.getElementById('output');

//Câu 1: Khai báo constuctor Product
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

//Câu 2: Tạo mảng products
const products = [
    new Product(1, "Laptop MSI Bravo 15", 1500, 10, "Electronics", true),
    new Product(2, "Iphone 17 Plus Pro Max 1TB", 800, 25, "Electronics", true),
    new Product(3, "Iphone Charger 25W", 20, 100, "Accessories", true),
    new Product(4, "Samsung Galaxy S30 Ultra", 1200, 15, "Electronics", false),
    new Product(5, "Dell XPS 13", 1300, 5, "Electronics", true),
    new Product(6, "Sony WH-1000XM4 Headphones", 350, 30, "Accessories", true),
    new Product(7, "Apple Watch Series 8", 400, 20, "Wearables", false),
    new Product(8, "USB-C to HDMI Adapter", 25, 50, "Accessories", true),
    new Product(9, "Logitech MX Master 3 Mouse", 100, 40, "Accessories", true),
    new Product(10, "Aqua Pure Water Filter", 75, 60, "Home Appliances", true)
];

//Câu 3: Tạo mảng mới chỉ chứa name và price của từng sản phẩm
const namepriceList = products.map(p => ({ 
    name: p.name,
    price: p.price
}));

//Câu 4: Lọc các sản phẩm còn hàng (quantity > 0)
const inStockProducts = products.filter(p => p.quantity > 0);
outputEL.textContent += `In-stock Products:\n`;
inStockProducts.forEach(p => {
    outputEL.textContent += `Name: ${p.name}, Quantity: ${p.quantity}\n`;
});
outputEL.innerText += `-------------------\n`;

//Câu 5: Kiểm tra xem có sản phẩm nào có giá trên 30 triệu không
const hasOver30M = products.some(p => p.price > 30000000);
outputEL.innerText += `\nAny product over 30 million: ${hasOver30M}\n`;
outputEL.innerText += `-------------------\n`;

//Câu 6: Lọc các sản phẩm trong danh mục "Accessories" và còn hàng
const availableAccessories = products.filter(p=> p.isAvailable === true && p.category === "Accessories"); ;
outputEL.innerText += `\nAvailable Accessories:\n`;
availableAccessories.forEach(p => {
    outputEL.innerText += `Name: ${p.name}, Price: ${p.price}\n`;
});
outputEL.innerText += `-------------------\n`;

//Câu 7: Tính tổng giá trị hàng tồn kho
const totalInventoryValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
outputEL.innerText += `\nTotal Inventory Value: ${totalInventoryValue}\n`;
outputEL.innerText += `-------------------\n`;

//Câu 8: In ra thông tin chi tiết của từng sản phẩm
outputEL.innerText += `\nProduct Details:\n`;
for(const product of products) {
    outputEL.innerText += `Name: ${product.name}, Category: ${product.category}, Available: ${product.isAvailable}\n`;
}
outputEL.innerText += `-------------------\n`;

//Câu 9: In ra tất cả các thuộc tính của từng sản phẩm
outputEL.innerText += `\nAll Product Properties:\n`;
for(const p of products) {
    for(const key in p){
        outputEL.innerText += `${key}: ${p[key]}\n`;
    }
    outputEL.innerText += `-------------------\n`;
}

//Câu 10: Lọc các sản phẩm đang bán và còn hàng
outputEL.innerText += `\nProducts that are selling and in stock:\n`;
const sellingAndInStock = products.filter(p => p.isAvailable === true && p.quantity > 0);
sellingAndInStock.forEach(p => {
    outputEL.innerText += `Name: ${p.name}\n`;
})
outputEL.innerText += `-------------------END----------------\n`;



