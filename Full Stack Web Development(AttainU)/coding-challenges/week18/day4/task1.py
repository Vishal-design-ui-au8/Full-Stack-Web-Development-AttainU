a={1,2,3,4,6}
b={6,8,10}
c={12,18}
print("If two given sets have no elements in common")
print("Compare a and b:")
print(a.isdisjoint(b))
print("Compare a and c:")
print(a.isdisjoint(c))
print("Compare b and c:")
print(b.isdisjoint(c))