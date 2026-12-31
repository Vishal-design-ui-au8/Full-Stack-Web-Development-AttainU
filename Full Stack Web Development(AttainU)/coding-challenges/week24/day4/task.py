 
# #    Algorithm:-

# #                 1)First, create a Node class for creating nodes.
# #                 2)Implement the function InOrder that takes root node as a parameter.
# #                 3)now arr contains the Inorder traversal of the binary search tree.
# #                 4)Now take the k value from the user and print the arr[k-1] because arr is 0 base index


class Node:
    """
        Create new node
    """
    def __init__(self, key):
        self.data = key
        self.left = None
        self.right = None
        
        
def InOrder(root):
    """
        return array that contain Inorder tree traversal
    """
    
    if root != None:
        InOrder(root.left)
        
        arr.append(root.data)
        
        InOrder(root.right)
        
    return


# create test tree
root = Node(6) 
root.left = Node(2) 
root.right = Node(9) 
root.left.left = Node(1) 
root.left.right = Node(3)

# create empty array that will store Inorder traversal value
arr = [] 

# calling InOrder that Add inOrder(increasing order) traversal into arr
InOrder(root)

# take value of k from user
k = int(input("Enter the value of k: "))
while not 0 < k <= len(arr):
    print(f"cannot find the {k}'th smallest")
    print("Total elements in tree is " + str(len(arr)))
    k = int(input("Enter the value of k: "))

# print k'th largest element
# because arr is in increasing order hence largest element stored in last position (arr[-1])
# hence k'th largest number is at arr[-k] 
print(f"{k}'th smallest element is {arr[k-1]}")

