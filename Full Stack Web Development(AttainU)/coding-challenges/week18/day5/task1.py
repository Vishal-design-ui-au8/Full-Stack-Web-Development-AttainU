#using list comprehension
list=[10,20,-98,0,30,-87]

#first write num and it will insert num (i.e,,for num in list and we give condition if)
final_list=[num for num in list if num>0]
print(final_list)








#--------------------------------------------------------------------------------------------------------------------------------------------
#without using list comprehension

#list=[1,34,-12,-32,0,98]
#final_list=[]
#for a in list:
#    if(a>0):
#        final_list.append(a)
#print(final_list, end=" ")