list=[23,35,46,77,90,80]
final_list=[a for a in list if a%5==0]
print(final_list)







#-----------------------------------------------------------------------------------------------------------------------------------------
#without using list comprehension

#current_list=[]
#final_list=[]
#for i in range(0,5):

    #append() method to add the items in the list it will not create a new list either it will modify the original list
#    current_list.append(int(input("Enter list item")))

#a=5
#for i in range(0,5):
#    if(current_list[i]%a==0):
#        final_list.append(current_list[i])
#print("Numbers that are divisible by 5:", final_list)