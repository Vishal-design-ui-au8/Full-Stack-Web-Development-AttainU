
# #E.x-1:-

a=[2,4,6,8,9,10,12]
b=[2,4,6,8,10,12]

def find(arr1,arr2,n):
    for i in range(0,n):      #------>O(n)
        if(arr1[i]!=arr2[i]):
            return i
    return n
n=len(b)
print(find(a,b,n))    


# #E.x-2:-

# a=[3,5,7,9,11,13]
# b=[3,5,7,11,13]

# def find(arr1,arr2,n):
#     index=n
#     left=0
#     right=n-1

#     while(left<=right):
#         mid=(int) ((left+right)/2)

#         if(arr2[mid]==arr1[mid]):
#             left=mid+1
#         else:
#             index=mid
#             right=mid-1
#     return index
# n=len(b)
# print(find(a,b,n))

# #-->O(logn)

