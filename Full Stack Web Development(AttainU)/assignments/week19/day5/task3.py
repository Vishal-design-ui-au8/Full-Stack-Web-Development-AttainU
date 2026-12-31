def modify(arr, n):

    #Nothing to do when array size is 1 just return back
    if(n<=1):
        return

    #store current value of arr[0] and update it    
    prev=arr[0]
    arr[0]=arr[0]*arr[1]

    #Update rest of the array elements
    for i in range(1,n-1):

        #Store current value of next iteration
        curr=arr[i]

        #Update current value using previous value
        arr[i]=prev*arr[i+1]

        #Update previous value because 6 is the last element of given array
        prev=curr

    #Update last array element    
    arr[n-1]=prev*arr[n-1]    
arr=[2,3,4,5,6]
n=len(arr)
modify(arr,n)
for i in range(0,n):
    print(arr[i],end=" ")    