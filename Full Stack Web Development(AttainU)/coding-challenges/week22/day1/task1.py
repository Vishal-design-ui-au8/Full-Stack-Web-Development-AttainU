arr = [(11, 20), (30, 40), (5, 10), (40, 30), (10, 5)]

def findSym(arr):
    h=dict()

    for i in range(len(arr)):
        first=arr[i][0]
        second=arr[i][1]

        if(second in h.keys() and h[second] == first):
            print("(", second,",", first,")")
        else:
            h[first]=second
findSym(arr)                