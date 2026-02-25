


let orders = ["đơn hàng A ", "đơn hàng B ","đơn hàng C ","đơn hàng D ","đơn hàng E "];
let revenues = [1500, 2800, 1200, -500, 3200];


let orderReports = (orders,revenues).forEach((item,index) => {
    console.log(`${item[0]} mang về ${index[0]} USD. `);
    
});

console.log(orderReports);



