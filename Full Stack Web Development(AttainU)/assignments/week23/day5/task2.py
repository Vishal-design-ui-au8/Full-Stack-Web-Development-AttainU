To represent tree using an array, the numbering of nodes can start either from 0-(n-1) or 1-n.


E.x:-                       A(0)                                                 A(1)      
                           /   \                                                /   \
                          /     \                        (or)                  /     \
                        B(1)    C(2)                                         B(2)    C(3)
                        /   \      \                                         /  \      \
                       /     \      \                                       /    \      \  
                      D(3)   E(4)   F(6)                                  D(4)    E(5)  F(7)


first case(0—n-1):-

                       if (say)father=p; 
                       then left_son=(2*p)+1; 
                       and right_son=(2*p)+2;
second case(1—n):- 
                       if (say)father=p; 
                       then left_son=(2*p); 
                       and right_son=(2*p)+1; 
                       where father, left_son and right_son are the values of indices of the array.
                       