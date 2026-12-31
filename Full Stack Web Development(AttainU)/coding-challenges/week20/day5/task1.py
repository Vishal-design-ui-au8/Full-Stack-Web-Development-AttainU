#Fibonacci without recursion:-

#Explanation:- The first two terms are 0 and 1. All other terms are obtained by adding the preceding two terms. 
# This means to say the nth term is the sum of (n-1)th and (n-2)th term.
n=int(input("How many terms you want to print?"))

#first two terms
n1=0
n2=1
count=0

#check if the number of terms is valid
if n<=0:
    print("Enter a positive integer")
else:
    print("Fibonacci sequence without recursion:")
    while count<n:
        print(n1)
        nth=n1+n2 

        #update values
        n1=n2
        n2=nth
        count=count+1


#Fibonacci using recursion:-

#Recursion:- it is a method in which a fn calls itself one or more times in its body.
#            Usually, it is returning the return value of fn call
def fibonacci(n):     #-->fn call:- fibonacci(n)

    #if n is less than or equal to 1 it will print 0 and 1 as first two numbers and go to else all other terms are obtained
    #by adding the preceding two terms i.e,,sum of (n-1)th and (n-2)th term
    if(n<=1):
        return n
    else:    
        return(fibonacci(n-1)+fibonacci(n-2))
n=int(input("How many terms you want to print?"))
if (n<=0):
    print("enter a positive integer")
else:    
   print("Fibonacci sequence using recursion:")
   for i in range(n):
      print(fibonacci(i))           
