            User Level Thread                              |              Kernel Level Thread
1) User level threads are implemented by usera.            |1) implemented by os.
                                                           |
2) Os doesnt recognizes user level thread                  |2) recognised by os.
                                                           |
3)Implementation is very easy.                             |3) implementation is complicated
                                                           |
4)Context switch time is less                              |4)Context switch time is more
                                                           |
5)Context switch require no hardware support               |5)Hardware support is needed 
                                                           |
6)if one user level thread perform blocking operation then |6)if one kernel thread perform blocking operation then
  entire process will be blocked                           |  another thread can continue execution
                                                           |
E.x:-  Java thread                                         |e.x:- window solaris
                                                           |
                                                           |
                                                