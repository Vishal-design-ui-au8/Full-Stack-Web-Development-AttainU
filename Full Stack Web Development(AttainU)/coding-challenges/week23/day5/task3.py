Derive a formula for finding the maximum number of nodes present in a perfect binary tree of height “h”

                   
                             a              
                          depth=0       -->2(power 0)  nodes
                        /       \
                       /         \
                      b           c 
                     / \         / \
                    /   \       /   \
                   g     e     f     h
                  / \      depth=2  / \     --> 2(power 2) nodes
                 /   \             /   \
                           depth=h          --> 2(power h) nodes


    nodes=2(power 0)+2(power 1) +......2(power h) = 2(power h+1)-1

    Proof:-    
             S = 1 + 2 + 2(power 2) + .......+ 2(power h)
           2*S =     2 + 2(power 2) + .......+ 2(power h) + 2(power h+1)        ---->(subtract)
    -----------------------------------------------------------------------------------------------------       
       2*S - S = 2(power h+1) - 1

       Therefore, S= 2(power h+1) - 1





derive a formula for finding the height of a perfect binary tree with “n” nodes


          1)If there are n nodes in binary tree, maximum height of the binary tree is n-1 and minimum height is floor(log2n). 
              E.x:- left skewed binary tree shown in Figure 1(a) with 5 nodes has height 5-1 = 4

                  5
                 / 
                3
               /
              2
             /
            4
           /
          1       