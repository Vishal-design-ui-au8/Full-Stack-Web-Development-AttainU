# #Factorial without recursion

def factorial(n): 
    if n < 0: 
        return 0
    elif n == 0 or n == 1: 
        return 1
    else: 
        fact=1
        while(n > 1): 

            #given n(suppose n=4) value will be multiplied with fact=1 and 4*1=4 and the result is 4
            #and then it decrement and multiplied with the result until the condition satisfied
            fact=fact* n 
            n=n-1
        return fact 
  
# Driver Code 
n = int(input("Enter a number:")); 
print("Factorial of",n,"without recursion:", factorial(n)) 


# #Factorial using recursion
def fact(n):
    if(n<0):
        return 0
    elif(n==0 or n==1):
        return 1

    #recursive functions will not have any loops but they call itself within the fn.
    # suppose for fact(4)   =>fact(4)=4*fact(3)
    #                       =>fact(3)=3*fact(2)
    #                       =>fact(2)=2*fact(1)
    #                       =>fact(1)=1         and again it will start descent process back down to upwards 
    else:
        return n*fact(n-1)
n=int(input("Enter a number:"))
result=fact(n)
print("Factorial of", n, "using recursion:",result)        



