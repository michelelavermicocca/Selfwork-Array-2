let array = [3, -4, 10, 88, 999];
let somma = 0;
for (let i = 0; i < array.length; i++) {
    somma+= array[i];
}
let media =  somma / array.length;
let min = [];
let min_media = 0;
let max_media = 0;
for (let i = 0; i < array.length; i++) {
    if (array[i] < media) {
        min.push(array[i]);
        min_media++;
    } else if (array[i] > media) {
        max_media++;
    }
}
console.log("Array di partenza = [" + array.join(", ") + "]");
console.log("Media = " + media + ", Valori minori = [" + min.join(", ") + "]");
console.log("Valori minori della media = " + min_media);
console.log("Valori maggiori della media = " + max_media);

