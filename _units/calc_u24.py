"""EP24 紅皇后：相對適應度 ((1+a)/(1+c))^t。"""
import math
print("Q1 =", round((1.05/1.08)**10,4))
print("Q2 =", round(math.log(.5)/math.log(1.05/1.08),2))
print("Q3 =", round((1.06/1.10)**5,4))
print("Q4 世代數 =", 25*365.25*24*60/20)
print("Q5 相同速度 =", (1.1/1.1)**10)
