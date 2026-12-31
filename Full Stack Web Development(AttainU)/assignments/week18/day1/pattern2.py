rows=5

#outer loop to handle no.of rows
for i in range(0, rows):

    #inner loop to handle no.of columns values change according to outer loop
    for j in range(0, i+1):

        #print * ending with a new line
        print("*", end=" ")
    print(" ")

 #as the row gets decremented after reaching the 6 rows    
for i in range(rows, 0, -1):    
    
    #as the last row gets not printed (-1)+1=0
    for j in range(0, i+1):

        #print * ending with a new line      
        print("*", end=" ")
    print(" ")            