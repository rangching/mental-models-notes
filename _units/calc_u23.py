"""EP23 天擇：p'=p(1+s)/(1+ps)；odds*(1+s)^n；λ^n。"""
import math
p=0.01;s=0.1
print("Q1 p' =", round(p*(1+s)/(1+p*s),5))
odds=p/(1-p)*(1+s)**50
print("Q2 50代 p =", round(odds/(1+odds),4))
print("Q3 1000*0.9^10 =", round(1000*0.9**10,1))
print("Q4 半衰代 =", round(math.log(.5)/math.log(.9),2))
q=0.5
for n in range(1,200):
    pass
odds=0.01/0.99
n=math.log(0.5/0.5/odds)/math.log(1.1)
print("Q5 s=.1 p 0.01->0.5 代數 =", round(n,2))
