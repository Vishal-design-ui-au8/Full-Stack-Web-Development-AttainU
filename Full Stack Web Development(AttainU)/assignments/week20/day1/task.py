m=int(input("Row:"))
n=int(input("Column:"))

#for row in range(m):
#  for col in range(n):
matrix=[[0 for col in range(n)] for row in range(m)]
for row in range(m):
    for col in range(n):
        matrix[row][col]=row*col
print(matrix)        