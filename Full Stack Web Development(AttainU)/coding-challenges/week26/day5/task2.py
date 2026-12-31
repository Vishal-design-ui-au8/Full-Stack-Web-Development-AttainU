System calls:- 1)The interface between a process and an operating system is provided by system calls.
               2)system calls are available as assembly language instructions.
               3)a system call is the programmatic way in which a computer program requests a service from the kernel of the operating 
                 system it is executed on
               4)A system call is a way for programs to interact with the operating system
               5)System call provides the services of the operating system to the user programs via Application Program Interface(API)




fork():- 1)System call fork() is used to create processes. 
         2)The purpose of fork() is to create a new process which is a copy of main process, which becomes the child process of the caller.
         3) After a new child process is created, both processes will execute the next instruction following the fork() system call   

exec():- exec() is a functionality of an operating system that runs an executable file in the context of an already existing process, replacing the previous executable.
         In other words, exec system call will replace the old file or program from the process with a new file or program.