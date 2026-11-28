"""u13 相對性。"""
import math
print("Q1 同向 =", 100-80, " 對向 =", 100+80)
g=1/math.sqrt(1-0.6**2); print("Q2 gamma =", round(g,4), " 10s ->", round(10*g,2))
print("Q3 GPS 38us/day 誤差 km =", 3e8*38e-6/1000)
print("Q4 薪資比 =", 50000/40000, 60000/80000)
print("Q5 v=0.8c gamma =", round(1/math.sqrt(1-0.64),4))
