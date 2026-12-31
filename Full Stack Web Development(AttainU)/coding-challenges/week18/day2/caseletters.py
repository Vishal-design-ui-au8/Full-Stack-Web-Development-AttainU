string=input("Enter a string")
ch1=0
ch2=0
for i in string:
    if(i.islower()):
        ch1=ch1+1
    elif(i.isupper()):
        ch2=ch2+1
print("The number of lowercase characters:", ch1)
print("The number of uppercase characters:", ch2)            