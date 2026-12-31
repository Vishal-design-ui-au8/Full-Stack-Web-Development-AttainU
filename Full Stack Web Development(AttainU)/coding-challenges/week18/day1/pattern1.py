size=3
asciiCode=97

#number of spaces
m=(2*size)-2 

#outer loop to handle no.of rows                             
for i in range(0, size):  
    
    #inner loop to handle no. spaces values chage according to requirement                
    for j in range(0,m):  

        #ends with a new line                    
        print(end=" ")      
   
    #it will start decrementing the m after each loop                
    m=m-1                             
     
     #inner loop to handle no.of columns values change according to outer loop
    for j in range(0,i+1):                 
        character=chr(asciiCode)

         #print the character and ends with a new line
        print(character, end=" ")  
        asciiCode+=1
    print(" ")        