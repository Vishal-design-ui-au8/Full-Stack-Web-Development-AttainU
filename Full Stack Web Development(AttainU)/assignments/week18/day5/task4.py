#sys module provides access to some variables maintained by interpreter.
#It provides information about constants, functions, methods of python interpreter
import sys
def thirdLargest(arr, arr_size):
    if(arr_size<3):
        print("-1")
        return
    
    #Initialize first, second and third largest element
    first=arr[0]

    #sys.maxsize:- this function returns an integer with max value of a variable
    second=sys.maxsize
    third=sys.maxsize

    #Traverse array elements to find third largest
    #Traverse means to process every character in an array from left to right
    for i in range(1, arr_size):
        if(arr[i]>first):
            third=second
            second=first
            first=arr[i]
        elif(arr[i]>second):
            third=second
            second=arr[i]
        elif(arr[i]>third):
            third=arr[i]
    print("The third largest element:", third)

#giving input from the user   
print("Input:") 
x=[]
for i in range(int(input("How many elements are in list : "))):  
   x.append(int(input())) 
print("A[] =",x)
print("\n")
print("Output:")

#this will satisfies the if condition (arr_size<3) or not
n=len(x)
thirdLargest(x,n)                        

##-------------------------------------------------------------------------------------------------------------------------------------------


##method2
# def thirdLargest(arr,n):
#     arr.sort()
#     if len(arr)>=3:
#         return arr[-3]
#     else:
#         return -1    









 