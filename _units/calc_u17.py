"""u17 摩擦與黏滯。"""
import math
N=20*9.8
print("Q1 f =", round(0.4*N,1))
print("Q2 臨界角 =", round(math.degrees(math.atan(0.4)),2))
print("Q3 Stokes uN =", round(6*math.pi*0.001*1*0.01*1e6,1))
print("Q4 5層各0.9 =", round(0.9**5,4))
print("Q5 摩擦熱 W =", round(0.4*N*5,1))
