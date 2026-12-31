class Subjects:
   def __init__(self,id,name):
       self.name=name
       self.id=id
 
   #self will call any person with name,id..otherwise have to mention for every change
   def add_subject(self,subject):
       self.subjects.append(subject)

   def remove_subject(self,subject):
       self.subjects.remove(subject)

   def display_subject(self):
       return self.subjects            

class Student(Subjects):
    def __init__(self,name,id,age,batch_id,subjects):
        self.name=name
        self.id=id
        self.age=age
        self.batch_id=batch_id
        self.subjects=[]     

student1=Student("Virtu","1",24,"50",[])
student1.add_subject("Maths")
student1.add_subject("Physics")
student1.remove_subject("Physics")
print(student1.display_subject())

