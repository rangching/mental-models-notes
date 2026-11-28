"""EP27 生態區位：Pianka 重疊指數。"""
import math
def O(p,q):
    return sum(a*b for a,b in zip(p,q))/math.sqrt(sum(a*a for a in p)*sum(b*b for b in q))
print("Q1 =", round(O((.5,.3,.2),(.1,.3,.6)),4))
print("Q2 =", O((.5,.3,.2),(.5,.3,.2)))
print("Q3 =", O((1,0,0),(0,0,1)))
print("Q4 =", round(O((.4,.4,.2),(.2,.4,.4)),4))
