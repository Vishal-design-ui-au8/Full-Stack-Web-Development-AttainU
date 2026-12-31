rows=5

#number of spaces
n=2*rows-1

#outer loop to handle no.of rows
for i in range(0,rows):

    #inner loop to handle no. spaces values change according to requirement
    for j in range(0,n):  
        
         #it will print space until the condition n satisfies
         #ends with a new line
        print(end=" ")     

    #decrementing n after each loop    
    n=n-2     

    #inner loop to handle no.of columns values change according to outer loop                  
    for j in range(0,i+1):

        #print * ending with a new line
        print("* ", end="")
    print("")        