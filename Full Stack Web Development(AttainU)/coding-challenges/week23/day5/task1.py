A node's depth is the number of edges backup to the root.So, the root always has a depth of () while leaf nodes always have a
height of ().
                   
                                 A
                              Depth=0
                             /       \
                            /         \ 
                          B             C
                       Depth=1        Depth=1
                      /   |   \             \
                     /    |    \             \
                    D     E     F             G
               Depth=2  Depth=2 Depth=2      Depth=2     
                          /                    /
                         /                    /
                        H                    I
                     Depth=3               Depth=3



Algorithm to find depth:-
     1)Data:- Read Tree Root and Target node
     2)Result:- Target Node Depth
       depth <- 0;
       temp <- target;
       while root != temp do 
          temp <- temp.parent;
          depth <- depth+1;
       end
       return depth;       


What will be the depth of the tree with only the root present?

         1)The depth of a node is the number of edges from the node to the tree's root node.
         2) A root node will have a depth of 0                  