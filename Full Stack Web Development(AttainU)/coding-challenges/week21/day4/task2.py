# we are doing this by following these three conditions:-
#         1)left<=right
#         2)a[left]<=pivot
#         3)a[right]>=pivot


# to get the correct position of pivot element
def pivot_place(myList,start,end):

    #pivot is the starting index of the element
    pivot=myList[start]

   #we want first index as pivot index+1
    left=start+1

    #we want lastindex
    right=end
    while True:
        while left<=right and myList[left]<=pivot:
            left=left+1
        while left<=right and myList[right]>=pivot:
            right=right-1

        # in while loop if left<=right fails if condition will be executed    
        if right<left:
            break

        #else part executes when myList[left]<=pivot fails and myList[right]>=pivot fails in while loop
        # swapping will be done withe last element and the current element at which the condition fails
        else:
            myList[left],myList[right]=myList[right],myList[left]

    #to make this while loop finite we are keeping break in if condition if the condition becomes true it will break of the loop and swap this line
    # swapping of pivot element and right element so loop gets terminated and executes only swap    
    myList[start],myList[right]=myList[right],myList[start]

    #we will return the end of this function
    return right

#to divide it into sublists    
def quicksort(myList,start,end):

    #if the values of beginning are less than last then it will solve the sublist recursively
    #here base case is when start=end then stop everything no need to execute anything
    if start<end:
        p=pivot_place(myList,start,end)

        #left sublist which was divided 
        quicksort(myList,start,p-1)

        #right sublist which was didvided
        quicksort(myList,p+1,end)                    
#main
myList=[56,26,93,17,31,44]
n=len(myList)
quicksort(myList,0,n-1)#myList,first and last index as index starts from 0 it is n-1
print(myList)


#----------------------------------------------------------------------------------------------------------------------------------------
#explanation:-
        #  |4|3|7|2|9|1|8|
        # take first element as a pivot
        #    |
        #  |4|3|7|2|9|1|8|
        #    |     
        # we have partioning frontier,represented by the vertical line.Elements <= pivot will got to left of the vertical line 
        # by extending the line to the right and larger ones will stay at the right.
        # we will traverse the array
        #      |
        #  |4|3|7|2|9|1|8|
        #      |   
        # if an element is smaller than pivot we extend our frontier and if larger element comes skip it and keep on traversing from the next element
        # if the smaller element comes note that there is a larger element between
        # so we have to swap that elements to bring small element near to vertical line,then
        #        |  
        #  |4|3|2|7|9|1|8|
        #        |   
        # so after swapping the smaller elemnt will goes left of vertical line
        # keep repeating the steps until the array has been traversed
        #          |
        #  |4|3|2|1|9|7|8|      
        #          |
        # here 7 and 1 has been swapped and 1 is the smallest element comparing with pivot it moves to the left of the vertical line
        #  |1|3|2|  |4|  |9|7|8|
        # here we swap the pivot with the element before the vertical line.Now the pivot was in its appropriate position
        # left and right arrays are passed to the recursive calls 
        #  |1|2|3|  |4|  |7|8|9|
        # we will join the sorted arrrays and pivot in betwwen them
        #  |1|2|3|4|7|8|9|
        # sorted