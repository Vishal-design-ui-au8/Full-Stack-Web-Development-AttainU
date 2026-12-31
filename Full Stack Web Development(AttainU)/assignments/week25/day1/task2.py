N = int(input("Enter the length of an array:"))
 
arr = list(map(int , input().split()))
 
for i in range(len(arr)):
    
    temp = []
    for j in range(i+1):        
        temp.append(arr[j])       
   
    if len(temp) < 3:
        print(-1)
    else:
        
        temp.sort(reverse=True)
        prod = temp[0] * temp[1] * temp[2]
        print(prod)

# # Input:- 
# #            5
# #            1 2 3 4 5
# # Output:-   -1
# #            -1
# #            6
# #            24
# #            60           