def XorSum(A, B, N):

    #stores the XOR of sums of every pair
    result=0
    for i in range(N):
        for j in range(N):

            #Update XOR
            result=result^(A[i]+B[j])
    return result
A=[4,6,0,0,3,3] 
B=[0,5,6,5,0,3]
N=len(A)
print(XorSum(A,B,N))       