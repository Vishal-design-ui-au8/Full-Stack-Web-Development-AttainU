class Node:
    def __init__(self, data):
        self.item=data
        self.ref=None

class LinkedList:
    def __init__(self):
        self.start_node=None

    def insert_at_start(self,data):
        new_node=Node(data)
        new_node.ref=self.start_node
        self.start_node=new_node

    def insert_at_end(self,data):
        new_node=Node(data)
        if self.start_node is None:
            self.start_node=new_node
            return            
        n=self.start_node
        while n.ref is not None:
            n=n.ref
        n.ref=new_node

    def insert_at_index(self,index,data):
        if index==1:
            new_node=Node(data)
            new_node.ref=self.start_node
            self.start_node=new_node
        i=1
        n=self.start_node
        while i<index-1 and n is not None:
            n=n.ref
            i=i+1
        if n is None:
            print("Index is not present") 
        else:
            new_node=Node(data)
            new_node.ref=n.ref
            n.ref=new_node

    def delete_at_start(self):
        if self.start_node is None:
            print("No element present")
            return
        self.start_node=self.start_node.ref    

    def delete_at_end(self):
        if self.start_node is None:
            print("No element present")
            return
        n=self.start_node
        while n.ref.ref is not None:
            n=n.ref
        n.ref=None    


    def traverse_list(self):
        if self.start_node is None:
            print("List is empty")
            return
        else:
            n=self.start_node
            while n is not None:
                print(n.item, " ")
                n=n.ref

new_linked_list=LinkedList()

new_linked_list.insert_at_start(1)
new_linked_list.insert_at_start(2)
new_linked_list.insert_at_end(5)
new_linked_list.insert_at_end(6)
new_linked_list.traverse_list()
new_linked_list.delete_at_end()
new_linked_list.traverse_list()
new_linked_list.delete_at_start()
new_linked_list.traverse_list()