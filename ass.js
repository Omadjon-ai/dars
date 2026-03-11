// 1-masala  foydalanuvchi matn kiritiadi uni uzunigini toping va konsolega chiqaring

// let soz = prompt("matn kiriting");

// let uzunlik = soz.length;

// console.log(uzunlik);

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+
// 2-masala foydalanuvchi ismini kiritadi uni uni katta harflarda qaytaring

// let soz = prompt("matn kiriting");

// let uzunlik = soz.toUpperCase();
// console.log(uzunlik);

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 3-masala foydalanuvchi ismini kiritadi uni uni katta kichik harflarda qaytaring qaytaring

// let soz = prompt("matn kiriting");

// let uzunlik = soz[0].toUpperCase() + soz[1].toLowerCase();
// console.log(uzunlik);
// aralashtrb chiqara olmadm
//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

// 4-masala foydalanuvchi ismini kiritadi uni biirnchi harfini katta qolganlaini kichik harfda qaytring

// let ism = prompt("Ism kiriting");

// let matn = "";

// for (let i = 0; i < ism.length; i++) {
//   if (i == 0) {
//     result = matn + ism[i].toUpperCase();
//   } else {
//     result = matn + ism[i].toLowerCase();
//   }
// }

// console.log(amtn);

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+

//5-  foydalanuvchi matn va harf kiritadi harf shu matn ichida bormi yoqi boolean type qaytarsin

// let matn = prompt("matn kiriting");
// let harf = prompt("qaysi harfni tekshirmoqchisiz");

// if (matn.includes(harf)) {
//   console.log("bor");
// } else {
//   console.log("yoq");
// }

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+
//6-masala foydalanuvchi matn kiritadi unda nechta unli harf borligini qaytaring

//7-mASALA foydalanuvchi matn kiritadi unda nechta element qatnashganini aniqlang bunda probellar yani bosh joylar inobatga olinmasin

//8-masala matn kiritadi va harf kiritadi shu harfni indexsini toping

// let matn = prompt("mat kiriting");
// let harf = prompt("qaysi harf indexni topmoqchisiz");

// let index = matn.indexOf(harf);

// console.log(index);

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+
//9-masala matn kiritadi va harf kiritadi shu harfni indexsini toping bunda indexOf() methodidan foydalanmang

// let matn = prompt("Matn kiriting");
// let harf = prompt("Qaysi harfni topmoqchisiz");

// let index = 0;

// for (let i = 0; i < matn.length; i++) {
//   if (matn[i] == harf) {
//     index = i;
//     break;
//   }
// }

// console.log(index);

//_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+_+
// 10-masala foydalanuvchi raqam va matn aralash string kiritadi bundan raqamlarni ajratib olib qaytaring
let matn = prompt("matn kiriting");
let raqamlar = "";

for (let i = 0; i < matn.length; i++) {
  if (matn[i] >= "0" && matn[i] <= "9") {
    raqamlar += matn[i];
  }
}
console.log(raqamlar);
