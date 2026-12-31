def is_palindrome(s):
    if len(s)<1:
        return True

    #If the last letter is equal to the first letter, recursively call the fn with the argument as sliced list with first 
    # character and last character else return false   
    elif s[0]==s[-1]:
        return is_palindrome(s[1:-1])
    else:
        return False
n=str(input("Enter a string:"))
if(is_palindrome(n)==True):
    print("String is a palindrome")
else:
    print("String is not a palindrome")                
        