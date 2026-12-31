Benefits of multithreading
1)Responsiveness:-  Multithreading is an interactive application may allow a program to continue running even if a part of it is blocked
                    or performing a lengthy operation
              e.x:- a multithread web browser allow user interaction in one thread while an video is being loaded in another thread.
                    So instead of waiting for the whole webpage to load the user can continue viewing some portion of the web page.

2)Resource Sharing:- Processes may share resources only through techniques as-
                     i)Message Passing
                     ii)Shared Memory
                     The benefit of sharing code and data is that it allows an application to have several threads of activity within
                     same address space

3)Economy:- Process creation is costly job in terms of time and space than threads. Allocating memory and resources for process creation
            is hard compare to threads.Since, threads share memory with the process belongs, it is more economical to create.More
            time is consumed in creating and managing process than in thread

4)Scalability:- The benefits of multi programming greatly increase in case of multiprocessor architecture, where threads may be running
                on multiple processors. If there is only one thread then it is not possible to divide the processes into smaller tasks
                that different processors can perform.                                                          