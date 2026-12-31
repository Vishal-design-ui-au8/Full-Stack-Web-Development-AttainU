rows=6

#number of spaces
n=2*rows-1  

#outer loop to handle no.of rows                             
for i in range(rows+1, 0, -1):
   
    #inner loop to handle no.of spacesvalues change according to requirement
    ##due to n-11 it will print from right otherwise from left and it will print the spaces after satisfying given condition n
    for j in range(n-11, 0):               
        
         # ends with a new line
        print(end=" ")                     
    
    #decrementing n after each loop                      
    n=n-2     
    
    #inner loop to handle no.of columns values change according to outer loop
    for j in range(0, i-1):  

        #print * ending with a new line              
        print("*", end=" ")  
    print(" ")    