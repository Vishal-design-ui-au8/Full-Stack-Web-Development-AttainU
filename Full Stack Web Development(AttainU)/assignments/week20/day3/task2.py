
def last(arr,x,low,high,n):
##    n=len(arr)
##    low=0
##    high=n-1
    if(high>=low):
        mid=low+(high-low)//2
        if((mid==n or x<arr[mid+1] and arr[mid]==x)):
            return mid
        elif(x<arr[mid]):
            return last(arr,x,low,(mid-1),n)
        else:
            return last(arr,x,(mid+1),high,n)
    return -1
arr=[2,5,9,11,11,11,11,15]          
x=11
n=len(arr)
print(last(arr,x,0,n-1,n))          
