N Queen Problem:-
        The N Queen is the problem of placing N chess queens on an N×N chessboard so that no two queens attack each other.
        The expected output is a binary matrix which has 1s for the blocks where queens are placed. For example, following is the
        output matrix for above 4 queen solution.

              { 0,  1,  0,  0}
              { 0,  0,  0,  1}
              { 1,  0,  0,  0}
              { 0,  0,  1,  0}

        Main Idea:-
                   The idea is not to check every element in diagonal instead you can check by following properties of diagonal:
                   1)The sum of i and j is unique for each right diagonal where i is the row and j is the column  
                   2)The difference of i and j is unique for each left diagonal   

        Let us discuss N Queen as another example problem that can be solved using Backtracking.

Backtracking:-
        1)In Backtracking we explore every possible solutions
        2)We will be traversing the path and when we find the path won't give solution
        3)we will go back and change path        

        We will solve this problem by using Backtracking algorithm following is the algorithm:-
        1) The idea is to place queens one by one in different columns, starting from the leftmost column. 
        2) When we place a queen in a column, we check for clashes with already placed queens. 
        3) In the current column, if we find a row for which there is no clash, we mark this row and column as part of the solution.
        4) If we do not find such a row due to clashes then we backtrack and return false




