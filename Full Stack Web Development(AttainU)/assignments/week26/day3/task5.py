Difference between shell and kernel:-
   
     1) Definition:- The kernel is a computer program which acts as the core of the computer’s operating system and has the control 
                     over everything in the system. A shell is a computer program which works as the interface to access the services 
                     provided by the operating system.
     2)Usage:- Kernel is the core of the system that controls all the tasks of the system. Shell is the interface between the kernel and user          
     3)Types:- Kernel does not have different types. Shell has different types such as Bourne shell, C shell, Korn Shell...
     4)Conclusion:- The difference between kernel and shell is that the kernel is the core of the operating system that controls
                    all the tasks of the system while the shell is the interface that allows the users to communicate with the 
                    kernel. In brief, the shell is the interface that helps the users to access the services provided by the operating system



Kernel mode:- the executing code has complete and unrestricted access to the underlying hardware. It can execute any CPU instruction
              and reference any memory address. Kernel mode is generally reserved for the lowest-level, most trusted functions of the operating system

User mode:- In User mode, the executing code has no ability to directly access hardware or reference memory. Code running in user mode
            must delegate to system APIs to access hardware or memory. Due to the protection afforded by this sort of isolation, crashes
            in user mode are always recoverable. Most of the code running on your computer will execute in user mode
