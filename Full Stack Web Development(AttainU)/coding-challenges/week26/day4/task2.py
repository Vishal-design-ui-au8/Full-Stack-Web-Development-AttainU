Process control block:- Process Control Block is a data structure that contains information of the process related to it. The process 
                        control block is also known as a task control block, entry of the process table, etc. It is very important 
                        for process management as the data structuring for processes is done in terms of the PCB. It also defines 
                        the current state of the operating system

Attributes of process control block:-

1)Process Id:- Process Id is a unique Id that identifies each process of the system uniquely.
               A process Id is assigned to each process during its creation.

2)Program Counter:- Program counter specifies the address of the instruction to be executed next.
                    Before execution, program counter is initialized with the address of the first instruction of the program.
                    After executing an instruction, value of program counter is automatically incremented to point to the next instruction.
                    This process repeats till the end of the program

3)Process State:- Each process goes through different states during its lifetime.
                  Process state specifies the current state of the process.        

4)Registers:- This specifies the registers that are used by the process. They may include accumulators, index registers, stack pointers,
              general purpose registers etc.

5)List of Open Files:- These are the different files that are associated with the process

6)CPU Scheduling Information:- The process priority, pointers to scheduling queues etc. is the CPU scheduling information that is 
                               contained in the PCB. This may also include any other scheduling parameters  

7)I/O Status Information:- This information includes the list of I/O devices used by the process, the list of files etc.

8)Accounting information:- The time limits, account numbers, amount of CPU used, process numbers etc. are all a part of the PCB 
                           accounting information                               
