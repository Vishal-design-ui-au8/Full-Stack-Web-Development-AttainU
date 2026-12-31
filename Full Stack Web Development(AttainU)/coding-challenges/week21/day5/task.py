
#Merge sort


merge(a,l,h)
if(l<h)
q=[l+h/2]
mergesort(l,q)
mergesort(q+1,h)
merge

     2 6 8 9 4 5 8 3

     2 6 8 9           4 5 8 3

     2 6 8 9
       
     2   6   8    9

    T(n)=T(n/2)+T(n/2)+C(n)
         T(n/4)+T(n/4)+C(n)
         t(n/8)+T(n/8)+c(n)

    T(n)=T(T(n/4)+T(n/4)+C(n) ) + T(T(n/4)+T(n/4)+C(n))
    T(n)=T^2(n/2^2)+T^2(n/2^2)
    T^3 n/2^3
    T^i(n/2^i)
    n/2^i  --------- n(logn)



#Quick sort
 

   pivot

   2 6 8 9 4 5 8 3

    2 4 5 6 8   9 10 12

    2 4   5 6 8     9    10 12


    T(n)=T(n1)+T(n2)+C(n)

          0 +  t(n2)  + c(n)

   t(n)=t(n/2)+t(n/2)+C(n/2)

O(n2)
 O(nlogn)    