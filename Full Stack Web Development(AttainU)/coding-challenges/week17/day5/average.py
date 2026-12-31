num=10
total_sum=0
print("Enter 10 numbers")
for i in range(num):
    number=float(input("Enter a number: "))
    total_sum += number

avg=total_sum/num
print("Average value:", num)    