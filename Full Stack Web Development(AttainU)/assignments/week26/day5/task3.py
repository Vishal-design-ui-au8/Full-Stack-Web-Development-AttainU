Deadlock is a situation where a set of processes are blocked because each process is holding a resource and waiting for another resource 
acquired by some other process

  In bankers algorithm some kind of tables used like allocation, request to understand what is the state of system. Similarly, instead
  of using the table, you can represent the same information in the graph. the graph is called Resource Allocation graph.
  Resource allocation graph is explained what is the state of system in terma of processes and resource.
  How many resource are available, how many are allocated and what is the request of each process.

  Graph contains vertices and edges. 
  1. Process vertex – Every process will be represented as a process vertex.the process will be represented with a circle.
  2. Resource vertex – Every resource will be represented as a resource vertex. It has two type –
                       -> Single instance type resource – It represents as a box, inside the box, there will be one dot.So the number of 
                          dots indicate how many instances are present of each resource type.
                       -> Multi-resource instance type resource – It also represents as a box, inside the box, there will be many dots present.
  1. Assign Edge – If you already assign a resource to a process then it is called Assign edge.
  2. Request Edge – It means in future the process might want some resource to complete the execution, that is called request edge                     
