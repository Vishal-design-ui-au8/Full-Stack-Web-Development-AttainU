#   Merge sort:- Break the problem into sub-problems and then solve it in an sorted manner
#       E.x:-    |2|4|1|6|8|5|7|3|
#               => |2|4|1|6|  \   |8|5|7|3|
#               => |2|4|   \  |1|6|   \  |8|5|   \   |7|3|
#               => |2|\|4| \  |1|\|6| \  |8|\|5| \   |7|\|3|
#          Now merge the divided sublists in an sorted manner by taking each element
#               => |2|4|  \ |1||6|    \   |5|8|   \  |3|7|
#               => |1|2|4|6|    \     |3|5|7|8|
#               => |1|2|3|4|5|6|7|8|  

#    Merge sort is related to divide and conquer sorting algorithm

def mergeSort(myList):

    #Base case
    if len(myList) > 1:
        mid = len(myList) // 2

        #it will take from the beginning to midpoint
        left = myList[:mid]

        #it will take all the elements after mid till the end
        right = myList[mid:]

        # Recursive call on each half to divide again left list and right list
        #to write recursive function we need recursive calls and base case below two are the recursive calls
        #Base case is stopping condition to avoid infinite loop running recursive calls we have used if condition above 
        # so if myList is greater than 1 it will start dividing until to the single element of the sublist
        mergeSort(left)
        mergeSort(right)

        # Two iterators for traversing the two halves
        i = 0
        j = 0
        
        # Iterator for the myList(i.e,, to put the values in myList we want index of the myList by taking new variable k and indexing 0)
        k = 0
        
        while i < len(left) and j < len(right):
            if left[i] < right[j]:
              
              # The value from the left half has been used in myList
              myList[k] = left[i]
              
              # Move the iterator forward of left half
              i += 1
            else:

                #The value from the right half has been used
                myList[k] = right[j]

                #Move the iterator forward of right half
                j += 1
            
            # Move to the next slot of myList which need to be displayed while merging
            k += 1

        # For all the remaining values which were not sorted after merged
        while i < len(left):
            myList[k] = left[i]
            i += 1
            k += 1

        while j < len(right):
            myList[k]=right[j]
            j += 1
            k += 1

myList = [54,26,93,17,77,31,44,55,20]
mergeSort(myList)
print(myList)
   
       
