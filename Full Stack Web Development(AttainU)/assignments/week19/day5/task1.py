#Function which pushes all zeroes to end of an array
def pushZeroesToEnd(arr, n):

    #Count of non-zero elements
    count=0

    #traverse the array.If element encountered is non-zero, then replace the element at index
    #'count' with this element
    for i in range(n):
        if arr[i]!=0:

            #count is incremented
            arr[count]=arr[i]
            count+=1

    #Now all non-zero elements have been shifted to front and 'count' is set as index of first 0.Make all elements 0 from count to end       
    while count<n:
        arr[count]=0
        count+=1
arr=[1,2,3,0,4,0,5,0]
n=len(arr)
pushZeroesToEnd(arr,n)
print(arr)                