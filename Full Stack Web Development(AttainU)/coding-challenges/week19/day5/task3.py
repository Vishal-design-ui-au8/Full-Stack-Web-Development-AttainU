a=[2,-10,11,3,4,-5,1]
cur_sum=0
max_sum=0
for i in range(len(a)):
    cur_sum=cur_sum+a[i]
    if(max_sum<cur_sum):
        max_sum=cur_sum
    if(cur_sum<0):
        cur_sum=0
print(max_sum)            