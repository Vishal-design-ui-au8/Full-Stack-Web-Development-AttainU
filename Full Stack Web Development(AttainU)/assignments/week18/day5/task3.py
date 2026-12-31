def reverse(A, start, end):
    while start<end:

        #A[start] will assign to A[end] and A[end] will assign to A[start]
        A[start], A[end] = A[end], A[start]

        #print from left to right
        start = start+1

        #print right to left
        end=end-1
A=[3,1,2,4,5,6]
print("Input:\n",A)
reverse(A,0,5)
print("Reverse Array is:")
print(A)

##--------------------------------------------------------------------------------------------------------------------------------------

##method2
# import math
# import os
# import random
# import re
# import sys

# def reverseArray(a):
#      a.reverse()
#      #or a=a[::-1]
#      return a

# if __name__ == "__main__":
#     fptr=open(os.environ["OUTPUT_PATH"], "w")
#     arr_count=int(input())
#     arr=list(map(int, input().rstrip().split()))
#     res=reverseArray(arr)
#     fptr.write(' '.join(map(str,res)))
#     fptr.write("\n")
#     fptr.close()


