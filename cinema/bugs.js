const discount = 5;
//const ცვლადი არასწორად არის მინიჭებული, რადგან ფასის ცვლილება გვჭირდება და ვცვლი let-ით
let price = 25;
price = price - discount;
// ბექტიკი აკლია ბოლოში
console.log(`Final price: ${price} GEL`);
// არასწორი ბრჭყალია გამოყენებული, ბექტიკი ჭირდება.
console.log(`Discount: ${discount} GEL`);
let seat = 7;
//syntaxError ორი ცვლადი ერთი სახელით ეწერა 
seat = 8;
// ReferenceError დიდი ასოთი იყო ცვლადი გამოძახებული.
console.log(seat);