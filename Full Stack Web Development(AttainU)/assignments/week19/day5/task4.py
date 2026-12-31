def removeDuplicates(arr):
    duplicateItems=[]
    uniqueItems={}
    for x in arr:
        if x not in uniqueItems:
            uniqueItems[x]=1
        else:
            if uniqueItems[x]==1:  
                duplicateItems.append(x)
            uniqueItems[x]+=1
    print(duplicateItems)
arr=[5,2,1,7,1,5,2,6,8,1,2,9]
removeDuplicates(arr)              