main();
function bubbleSort(arr) {
    var i, j, swapped, temp;
    swapped = true;
    for (i = 0; swapped && i < arr.length - 1; i++) {
        swapped = false;
        for (j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        console.log('i = ', i, arr);
    }
}
function main() {
    var array;
    array = [
        90,
        11,
        81,
        21,
        71,
        31,
        61,
        41,
        51,
        10
    ];
    console.log('Input array:', array);
    bubbleSort(array);
    console.log('Sorted array:', array);
}
