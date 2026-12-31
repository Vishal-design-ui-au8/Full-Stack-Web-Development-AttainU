a) A context switch occurs when the kernel transfers control of the CPU from an executing process to another that is ready to run.
   The kernel first saves the context of the process. The context is the set of CPU register values and other data that describes 
   the process state. The kernel then loads the context of the new process which then starts to execute.
   When the process that was taken off the CPU next runs, it resumes from the point at which it was taken off the CPU. 
   This is possible because the saved context includes the instruction pointer. This indicates the point in the executable code that
   the CPU had reached when the context switch occurred.







b) Interprocess communication is the mechanism provided by the operating system that allows processes to communicate with each other.
   This communication could involve a process letting another process know that some event has occurred or the transferring of data 
   from one process to another   
