def replace(num):
    num=AddedValue(num)+num
    return num

#returns the number to be added to the input to replace all zeroes with five    
def AddedValue(num):
    result=0 
    decimalPlace=1

    #if the input is of all 0's it will return 5
    if(num==0):
        result=(5*decimalPlace)+result

    #if we given num=1006(i.e,,input) it will take a=6(i.e,,num%10 will take the last digit of that num)
    #so 6 is not equals to 0 which return result 0 and go with the num //=10 so it will take another digit
    #0 which is equals to 0 whose decimalPlace is 10(i.e,, (5*10)+0) which will return result 50+0=50 and go with the 
    #num //=10 take next digit 0 equals to 0 whose decimalPlace is 100(i.e,,(5*100)+0) which will return 500+50+0=550 
    #and go with num //=10 take next didit 1 not equals to 0 which will return result 0+500+50+0=550
    #550 is the AddedValue(num) so final output which we define in replace(num):num=AddedValue(num)+num=550+1006=1556
    while(num>0):
        a=num%10
        if(a==0):
            result=(5*decimalPlace)+result 

        #num will be divided by 10 after each loop to move one decimal place       
        num //=10

        #decimalPlace gets multiplied by 10 after each loop
        decimalPlace*=10
    return result   
num=int(input("Enter number:")) 
print(replace(num))


##--------------------------------------------------------------------------------------------------------------------------------------------------

##method2

# def converFive(n):
#     str1=str(n)
#     str1=str1.replace('0','5')
#     return str1