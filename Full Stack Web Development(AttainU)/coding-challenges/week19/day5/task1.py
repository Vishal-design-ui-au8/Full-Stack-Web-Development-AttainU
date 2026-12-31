List=["buggati","bmw",1997]
#insert at index 2 value 1235
List.insert(2,1235)
print("After Insert function:",List)

#extend()
List1=[1,2,3]
List2=[19,18,76]
#Add List2 to list1
List1.extend(List2)
print("After extend function:",List1)

#sum()
List=[1,2,3,5]
print("After sum function:",sum(List))

#count()
List=[1,2,3,4,2,3,4,9]
print("After count function:",List.count(4))

#length()
List=[1,2,3,5,6,7,6]
print("After length function:",len(List))

#index()
List=[1,2,3,5,6,7,7]
#returns the index of first occurence of the given index number
print("After index function:",List.index(7))

#min()
List=[2,4,5,6,7]
print("After min function:",min(List))

#max()
List=[2,4,5,6,7]
print("After max function:",max(List))

#sort()
List=[3,45,45,6,7,7]
sorted(List)
print("After sort function:",List)

#reverse()
List=[21,3,4,5,6,77,7]
List.sort(reverse=True)
print("After reverse function:",List)

#del()
List=[3,4,5,6,78,8]
del List[0]
print("After del function:",List)
