class node:
    def __init__(self, key):
        self.left = None
        self.right = None
        self.data = key
# To add the smallest K elements in a BST
class GetSmall:
    def __init__(self):
        self.i = 0
        self.s = 0
    def sumSmallestK(self,root,k):
        if root:
            if self.i != k:
                #First recur the left child
                self.sumSmallestK(root.left,k)
            if self.i != k:
                print('adding ',root.data)
                self.s = self.s+root.data
                self.i=self.i+1
            if self.i != k:
                #Recur the right child at last
                self.sumSmallestK(root.right,k)
            return self.s

def main():

    root = node(5)  #root node of the tree
    root.left = node(3) #node at left of root
    root.right = node(6) #node at right of root
    root.left.left = node(2)
    root.right.left = node(4)
    root.right.right =node(15)
    print('      ',root.data)
    print('      / \\')
    print('   ',root.left.data,'  ',root.right.data)
    print('    /   / \\')
    print(' ',root.left.left.data,'  ',root.right.left.data,root.right.right.data)
    g = GetSmall()
    k = int(input('Enter the value of k = '))
    print('The sum of smallest ',k,' elements : ',g.sumSmallestK(root,k))

#Driver code
if __name__ == "__main__":
    main()