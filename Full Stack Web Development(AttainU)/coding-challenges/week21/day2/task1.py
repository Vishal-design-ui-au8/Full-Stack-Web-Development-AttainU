def recursive_sum(n):
    if(n==0):
        return 0
    else:

        #if you want to give negative numbers then the fn should be recursive_sum(n+1)
        return n + recursive_sum(n-1)
n=int(input("Enter a number:"))
print("Sum of N natural numbers using recursion:",recursive_sum(n))        