class Node:
    def __init__(self, data):
        self.value = data
        self.left = None
        self.right = None


class BST:
    def __init__(self, root):
        self.root = root

    def insert_node(self, root, node):
        if root is None:
            return node
        if node.value < root.value:
            root.left = self.insert_node(root.left, node)
        else:
            root.right = self.insert_node(root.right, node)
        return root

    def in_order(self, start, traversal):
        if start:
            traversal = self.in_order(start.left, traversal)
            traversal.append(start.value)
            traversal = self.in_order(start.right, traversal)
        return traversal

    def get_node(self, root, key):
        if root is None or root.value == key:
            return root
        if root.value < key:
            return self.get_node(root.right, key)

        return self.get_node(root.left, key)

    def find_parent(self, key):
        parent, node = None, self.root
        while True:
            if node is None:
                return (None, None)

            if node.value == key:
                return parent

            parent, node = node, node.left if key < node.value else node.right

    def min_value(self, node, node_val):
        current = node

        while current is not None:
            if current.left is None:
                break
            current = current.left

        if current:
            return current.value
        else:
            return 'In-order successor for {node_val} node doesn\'t exist!'
    

    def max_value(self, node, node_val):
        current = node

        while current is not None:
            if current.right is None:
                break
            current = current.right

        if current:
            return current.value
        else:
            return 'In-order predecessor for {node_val} node doesn\'t exist!'
        

   
    # Using root node
    def get_successor(self, root, node_val):
        if root is None:
            return

        succ = None
        node = self.get_node(root, node_val)
        if node.right != None:
            return self.min_value(node.right, node_val)

        while root != None:
            if node.value < root.value:
                succ = root
                root = root.left
            elif node.value > root.value:
                root = root.right
            else:
                break

        if succ:
            return succ.value
        else:
            return 'In-order successor for {node_val} node doesn\'t exist!'

    def get_predecessor(self, root, node_val):
        if root is None:
            return

        pred = None
        node = self.get_node(root, node_val)
        if node.left != None:
            return self.max_value(node.left, node_val)

        while root:
            if node.value > root.value:
                pred = root
                root = root.right
            elif node.value < root.value:
                root = root.left
            else:
                break

        if pred:
            return pred.value
        else:
            return 'In-order predecessor for {node_val} node doesn\'t exist!'

   
def main():
    root = Node(40)

    bst = BST(root)

    root = bst.insert_node(root, Node(35))
    root = bst.insert_node(root, Node(65))
    root = bst.insert_node(root, Node(70))
    root = bst.insert_node(root, Node(25))
    root = bst.insert_node(root, Node(36))


    print('Enter node value to find its inorder successor and predecessor : ')
    val = int(input())
    if val not in bst.in_order(root, []):
        print('Node doesn\'t exist! Quitting..')
        return
        
    # f means the function is expecting two values here
    print("\nFinding in-order successor and predecessor by searching from the root: \n" +
           f"In-order successor : {bst.get_successor(root, val)}\n" +
           f"In-order predecessor : {bst.get_predecessor(root, val)}")

if __name__ == '__main__':
    main()