## Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping the adjacent elements if they are in wrong order

a=[9,4,5,7,8,3,6]

#repeating loop taking range as len(a) i.e,, repeat 7 times as length of a is 7
for j in range(len(a)):
    swap=False
    i=0

    #this loop gets repeated until the condition satisftes 
    while(i<len(a)-1):

        #comparing the adjacent elements if current element is greater than next element swapping will be done in ascending order
        if a[i]>a[i+1]:
            
            #swapping
            a[i],a[i+1]=a[i+1],a[i]

            #changing the swapped value
            swap=True
        i=i+1

    #if swap is False then the list is sorted we can stop the loop
    if swap==False:
        break    
print(a)     