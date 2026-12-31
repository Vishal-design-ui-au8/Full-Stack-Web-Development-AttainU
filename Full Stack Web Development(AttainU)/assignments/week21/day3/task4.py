# #  The selection sort algorithm sorts an array by repeatedly finding the minimum element (considering ascending order) from unsorted
# #  part and putting it at the beginning

# #  Working:-                      A=[64,25,12,22,11]
#                     #   1)Find the min element in A[0....4] and place it beginning by swapping the two elements
#                     #             A=[11,25,12,22,64]  
#                     #   2)Find the min element in A[1....4] and place it beginning by swapping the two elements
#                     #             A=[11,12,25,22,64]
#                     #                    .
#                     #                    .    Repeat the steps until the loop condition satisfies and sorted
#                     #                    .
#                     #             A=[11,12,22,25,64]     
                      
##-----------------------------------------------------------------------------------------------------------------------------------
A = [64, 25, 12, 22, 11] 

# Traverse through all array elements 
for i in range(len(A)): 
	
	# Find the minimum element in remaining unsorted array  
	min_index = i 
	for j in range(i+1, len(A)): 
		if A[min_index] > A[j]: 
			min_index = j 
			
	# Swap the found minimum element with the first element	 
	A[i], A[min_index] = A[min_index], A[i]  
print(A)


## Time complexity of selection sort is O(n^n) as there are two nested loops.
