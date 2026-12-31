Dynamic programming:- Dynamic Programming (DP) is an algorithmic technique for solving an optimization problem by breaking it down 
                      into simpler subproblems and utilizing the fact that the optimal solution to the overall problem depends upon
                      the optimal solution to its subproblems.

              Let’s take the example of the Fibonacci numbers. As we all know, Fibonacci numbers are a series of numbers in which
              each number is the sum of the two preceding numbers. The first few Fibonacci numbers are 0, 1, 1, 2, 3, 5, and 8, and 
              they continue on from there.

              If we are asked to calculate the nth Fibonacci number, we can do that with the following equation,

                          Fib(n) = Fib(n-1) + Fib(n-2), for n > 1
              As we can clearly see here, to solve the overall problem (i.e. Fib(n)), we broke it down into two smaller subproblems
              (which are Fib(n-1) and Fib(n-2)). This shows that we can use DP to solve this problem
                     
              Insertion sort is an example of dynamic programming.

Characteristic of dynamic programming:- 1) Overlapping subproblems
                                        2) optimal substructure property
1) Overlapping subproblems:- Subproblems are smaller versions of the original problem. Any problem has overlapping sub-problems if
                             finding its solution involves solving the same subproblem multiple times. Take the example of the 
                             Fibonacci numbers; to find the fib(4), we need to break it down into the following sub-problems:

                                                   fib(4)
                                                  /      \
                                                 /        \
                                               fib(3)      fib(2)
                                               /    \         |   \
                                              /      \        |    \
                                            fib(2)   fib(1)  fib(1)  fib(0)
                                            /  \ 
                                           /    \
                                        fib(0)  fib(1)
Recursion tree for calculating Fibonacci numbers

We can clearly see the overlapping subproblem pattern here, as fib(2) has been evaluated twice and fib(1) has been evaluated three times 

2)Optimal Substructure Property:- Any problem has optimal substructure property if its overall optimal solution can be constructed 
                                  from the optimal solutions of its subproblems. For Fibonacci numbers, as we know,

                                                           Fib(n) = Fib(n-1) + Fib(n-2)
                                  This clearly shows that a problem of size ‘n’ has been reduced to subproblems of size ‘n-1’ and ‘n-2’.
                                  Therefore, Fibonacci numbers have optimal substructure property

Dynamic programming methods:- 1) Memoization
                              2) Tabulation

1)Memoization:- In this approach, we try to solve the bigger problem by recursively finding the solution to smaller sub-problems. 
                Whenever we solve a sub-problem, we cache its result so that we don’t end up solving it repeatedly if it’s called
                multiple times. Instead, we can just return the saved result. This technique of storing the results of already solved 
                subproblems is called Memoization

2)Tabulation:-  Tabulation is the opposite of Memoization, as in Memoization we solve the problem and maintain a map of already 
                solved sub-problems. In other words, in memoization, we do it top-down in the sense that we solve the top problem
                first (which typically recurses down to solve the sub-problems).
                        In this approach, we solve the problem “bottom-up” (i.e. by solving all the related sub-problems first)                