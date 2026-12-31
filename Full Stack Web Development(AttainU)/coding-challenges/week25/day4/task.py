#!/bin/python3

import math
import os
import random
import re
import sys

# Complete the unboundedKnapsack function below.
def unboundedKnapsack(k, a):
    a.sort()
    dp=[[]]
    p=k
    for i in range(k+1):
        dp[0].append(k)
    for i in range(len(a)):
        dp.append([])
        for j in range(k+1):
            dp[i+1].append(k)
    for i in range(1,len(a)+1):
        for j in range(k+1):
            if a[i-1]>k:
                dp[i][j]=min(dp[i-1][j],dp[i][j-1])
                continue
            
            dp[i][j]=min(dp[i-1][j],dp[i][j-a[i-1]]-a[i-1] if dp[i][j-a[i-1]]-a[i-1]>=0 and j>=a[i-1] else dp[i][j-1])
    #print(dp)
    return dp[-1][-1]

    
if __name__ == '__main__':
    fptr = open(os.environ['OUTPUT_PATH'], 'w')

    t = int(input())
    while t:

        nk = input().split()

        n = int(nk[0])

        k = int(nk[1])

        arr = list(map(int, input().rstrip().split()))

        result = k-unboundedKnapsack(k, arr)

        fptr.write(str(result) + '\n')
        t-=1

    fptr.close()