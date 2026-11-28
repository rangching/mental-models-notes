"""u12 因果與相關。"""
import math
x=[20,22,25,28,30,33,35];y=[3,4,6,7,9,10,12]
mx=sum(x)/7;my=sum(y)/7
sxy=sum((a-mx)*(b-my) for a,b in zip(x,y));sxx=sum((a-mx)**2 for a in x);syy=sum((b-my)**2 for b in y)
r=sxy/math.sqrt(sxx*syy)
print("Q1 r =", round(r,4), " Q2 r^2 =", round(r*r,4))
print("Q3 整體A =", round(273/350,4), " 整體B =", round(289/350,4))
print("Q4 小結石 A =", round(81/87,4), " B =", round(234/270,4))
print("Q5 190對 5% =", 20*19/2*0.05)
