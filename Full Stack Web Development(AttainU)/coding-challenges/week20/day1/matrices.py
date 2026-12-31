#Numpy which stands for Numerical Python is a library consisting of multidimensional array objects.
#Using Numpy, mathematical and logical operations on array can be performed
import Numpy
x=Numpy.arr([[1,2],[3,2]])
y=Numpy.arr([[6,4],[5,3]])
print("Addition of two matrices:")
print(Numpy.add(x,y))
print("Subtraction of two matrices:")
print(Numpy.sub(x,y))
print("Matrix Division:")
print(Numpy.div(x,y))
print("Multiplication of two matrices:")
print(Numpy.mul(x,y))
print("Product of two matrices:")
print(Numpy.dot(x,y))
print("Square root:")
print(Numpy.sqrt(x))
print("summation of elements:")
print(Numpy.sum(y))
print("column wise summation:")
print(Numpy.sum(y,axis=0))
print("rowwise summation:")
print(Numpy.sum(y,axis=1))

#using "T" to transpose matrix
print("Matrix transposition:")
print(x.T)