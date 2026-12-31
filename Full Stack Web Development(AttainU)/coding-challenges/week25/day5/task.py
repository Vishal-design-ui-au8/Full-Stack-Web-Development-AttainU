1) Adjacency Matrix:- 
                       -> Adjacency matrix is a sequential representation.
                       -> It is used to represent which nodes are adjacent to each other. i.e. is there any edge connecting nodes 
                          to a graph.
                       -> In this representation, we have to construct a nXn matrix A. If there is any edge from a vertex i to 
                          vertex j, then the corresponding element of A, ai,j = 1, otherwise ai,j= 0

         E.x:-     
         Undirected graph representation:-                                
                                                                              A  B  C  D  E
                A----------B                                            A     0  1  1  1  0     
                | \        | \                                          B     1  0  0  1  1
                |   \      |  \                                         C     1  0  0  1  0
                |     \    |   E             ---------->                D     1  1  1  0  1
                |       \  |  /                                         E     0  1  0  1  0
                |         \| /                                           
                C----------D                

         directed graph representation:-
                                                                       A  B  C  D
              A----------->B                                        A  0  1  1  0
              |            |                                        B  0  0  0  1
              |            |                --------->              C  0  0  0  1
             \|/          \|/                                       D  0  0  0  0
              C----------->D     

      undirected weighted graph representation:-
                   7                                              A  B  C  D  E
              A-----------B                                  A    0  7  8  0  0
              |           | \  6                             B    7  0  0  10 6
              |           |  \                               C    8  0  0  9  0
           8  |        10 |   E                 ------>      D    0  10 9  0  15
              |           |  /                               E    0  6  0  15 0
              |           | /  15
              C-----------D
                    9


2. Incidence Matrix
                   
                   -> In Incidence matrix representation, graph can be represented using a matrix of size:

                   -> Total number of vertices by total number of edges.

                   -> It means if a graph has 4 vertices and 6 edges, then it can be represented using a matrix of 4X6 class. In 
                      this matrix, columns represent edges and rows represent vertices.

                   -> This matrix is filled with either 0 or 1 or -1. Where,

                          1)0 is used to represent row edge which is not connected to column vertex.
                          2)1 is used to represent row edge which is connected as outgoing edge to column vertex.
                          3)-1 is used to represent row edge which is connected as incoming edge to column vertex.   

           E.x:-
                directed graph representation

                   E1                                                     E1   E2   E3   E4   E5   E6   E7
              A---------->B                                         A     1    1    -1   0    0    0    0       
              |/\\        | \ E6                                    B     -1   0    0    1    0    1    0 
              |   \    E4 | _\/                  ------------>      C     0    -1   0    0    1    0    0
           E2 |     \     |   E                                     D     0    0    1    -1   -1   0    1
              |   E3  \   | //\ E7                                  E     0    0    0    0    0    -1   -1
             \|/        \\|//
              C---------->D    
                    E5