s1=int(input("Enter s1 marks"))
s2=int(input("Enter s2 marks"))
s3=int(input("Enter s3 marks"))
s4=int(input("Enter s4 marks"))
s5=int(input("Enter s5 marks"))
Perc=(s1+s2+s3+s4+s5)/5
print ("Percentage:",Perc)
if(Perc>=90):
    print("Grade:A")
if(Perc>=70 and Perc<90):
    print("Grade:B")
if(Perc>=50 and Perc<=70):
    print("Grade:C")
if(Perc>=30 and Perc<=50):
    print("Grade:D")
if(Perc<30):
    print("Grade:E")
