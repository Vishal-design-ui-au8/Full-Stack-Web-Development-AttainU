#Sets operations
print("sets operations:")
A={1,2,3,4,6}
B={3,6,8,7,2}
print("Union:", A | B)
print("Intersection:", A & B)
print("Difference:", A - B)
print("Symmetric difference:", A ^ B)
print("\n")
#Dict operations

#Creating Python dictionary
print("Dict operations:")
print("\n")
print("Creating python dictionary:")
dict={}   #empty dictionary
print(dict)
dict={1: "ball", 2: "pilot"}   #dictionary with integer keys
print(dict)
dict={"name": "John", 2: [2,3,4]}  #dictionary with mixed keys
print(dict)
print("\n")


#Accessing elements from dictionary
print("Accessing elements from dictionary:")
dict={"name": "Jack", "age": 23}
print(dict["name"])
print(dict.get("age"))
print("\n")


#Changing and adding dictionary elements
print("Changing and adding dictionary elements:")
dict={"name": "Jack", "age": 23}
dict["age"]=27
print("Updated value:", dict)
dict["address"]="Downtown"
print("Add item:", dict)
print("\n")

#Removing elements from dictionary
print("Removing elements from dictionary:")
squares={1:1,2:4,3:9}
print("After removing element:",squares.pop(2))

