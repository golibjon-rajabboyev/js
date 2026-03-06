// for loops - takrorlash operatori

// while - davomida
let num = 10;

while (num > 0) {
    console.log(num); // 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
    // infinty loop  
    num = num - 1;
}

// do while
do {
    console.log(num);
    num = num - 1;
}while(num > 0)


// for - array elementlari va index muhim bo'lganda ishlatiladi
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < array.length; i++) {
    console.log(arr[i]); // array elementlari
    console.log(i); // array elementlarining indexlari
    
}
// for of - index muhim bo'lmaganda vaqtlari ishlatiladi
for(key of arr) {
    console.log(key, 'for of');
    
}
// Iteratsiya - array elemetlarini for loop yordamida ishlatish
// Iterable - for loop bilan ishlatsa bo'ladigan ma'lumot

// for each - index muhim bo'lganda ishlatiladi
arr.forEach((arr) =>{
    console.log(arr, 'for each');
    
})

// for in - objects