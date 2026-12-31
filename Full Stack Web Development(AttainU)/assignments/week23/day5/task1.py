a)Binary Tree:-
            A binary tree is either empty or consists of a node called the root together with two binary trees called the
            left subtree and the right subtree.


     If h = height of a binary tree,A binary tree with height h and 2h + 1 - 1 nodes (or 2h leaves) is called a full binary tree

   E.x of binary tree:-
                   1                  1
                  /                    \                  1
                 /                      \                / \
          a)    2             b)         2        c)    2   3   
                 \                      /
                  \                    /
                   3                  3

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------      

b)Full binary tree/ Strict binary tree/Proper binary tree:-


            1)A binary tree in which every node has either two or zero number of children is called Strictly Binary Tree.       
            2)In a binary tree, every node can have a maximum of two children. But in strictly binary tree, every node should have 
              exactly two children or none. That means every internal node must have exactly two children
                           
            ->Strictly binary tree is also called as Full Binary Tree or Proper Binary Tree or 2-Tree

                                    a 
                                  /   \
                                 /     \
                                b       c   
                               / \     / \
                              /   \   /   \
                             d     f g     h
                            / \
                           /   \ 
                          i     j

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

c)complete binary tree:-
               1)A binary tree in which every internal node has exactly two children and all leaf nodes are at same level is called Complete Binary Tree.
               2)In a binary tree, every node can have a maximum of two children. But  in complete binary tree all the nodes must have exactly 
                 two children and at every level of complete binary tree there must be 2(power level) number of nodes. 
                 
                 e.x:- at level 2 there must be 2(power 2) = 4 nodes and at level 3 there must be 2(power 3) = 8 nodes.

               -->Complete binary tree is also called as Perfect Binary Tree



                                                            a  
                                                         /     \
                                                        /       \
                                                       b         c  
                                                     /  \        /  \
                                                    /    \      /    \
                                                   d     f      g      h
                                                 / \    / \     / \    / \
                                                /   \  /   \   /   \  /   \
                                                i   j k    l  m     n o    p    

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

d)Perfect Binary tree:- 
                    A perfect binary tree is a type of binary tree in which every internal node has exactly two child nodes 
                    and all the leaf nodes are at the same level.

                                                          1
                                                         / \
                                                        /   \
                                                       2     3
                                                      / \    / \
                                                     /   \  /   \
                                                    4     5 6    7

-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

e)Balanced Binary Tree:-
                    A balanced binary tree, also referred to as a height-balanced binary tree, is defined as a binary tree in 
                    which the height of the left and right subtree of any node differ by not more than 1.

                    conditions for a height-balanced binary tree:
                       -->difference between the left and the right subtree for any node is not more than one
                       -->the left subtree is balanced
                       -->the right subtree is balanced


                                                         1
                                                     diff = 1
                                                     /      \ 
                                                    /        \
                                                   2          3
                                               diff = 0      diff = 0
                                               /   \
                                              /     \
                                             4       5 
                                             diff = 0

                 Note:- if node differ by more than 1 it is unbalanced binary tree                            