function sort012(a, arr_size) {
    lower = 0
    high = arr_size - 1
    mid = 0
    temp = 0
    while (mid <= high) {
        if (a[mid] == 0) {
            temp = a[lower]
            a[lower] = a[mid]
            a[mid] = temp
            lower = lower + 1
            mid = mid + 1
        } else if (a[mid] == 1) {
            mid = mid + 1
        } else {
            temp = a[mid];
            a[mid] = a[high];
            a[high] = temp;
            high = high - 1
        }
    }
    return a
}

arr = [0, 1, 1, 0, 1, 2, 1, 2, 0, 0, 0, 1]
arr_size = arr.length
console.log(sort012(arr, arr_size))
