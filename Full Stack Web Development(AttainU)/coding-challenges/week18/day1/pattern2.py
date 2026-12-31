num=1
for row in range(1,5):
    for col in range(1,row+1):

        # executes the condition ending with new line
        print((num*2-1),end=" ")      

        # the printed number which is incremented by 1 will not print it will print after that number
        num=num+1                      
    print()                     