def count(arr,x,n):

    #index of the first occurence
    i=first(arr,x,0,n-1,n)
    if i==-1:
        return -1

    #index of the last occurence    
    j=last(arr,x,i,n-1,n)
    return j-i+1
def first(arr,x,low,high,n):
##    n=len(arr)
##    low=0
##    high=n-1
    if(high>=low):
        mid=low+(high-low)//2
        if((mid==0 or x>arr[mid-1] and arr[mid]==x)):
            return mid
        elif(x>arr[mid]):
            return first(arr,x,(mid+1),high,n)
        else:
            return first(arr,x,low,(mid-1),n)
    return -1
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
first(arr,x,0,n-1,n)
last(arr,x,0,n-1,n)
print(count(arr,x,n))
