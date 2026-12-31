str=input("Enter a string:")
vowels="AaEeIiOoUu"

#first write each and it will insert each(i.e,, for each in str and we give condition if)
final_str=[each for each in str if each in vowels]
print(final_str)