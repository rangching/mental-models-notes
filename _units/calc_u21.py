"""EP21 催化劑：速率比 exp(ΔEa/RT)，K=exp(-ΔG/RT)。"""
import math
R=8.314
print("Q1 75->50kJ 298K =", round(math.exp(25000/(R*298)),0))
print("Q2 降10kJ 298K =", round(math.exp(10000/(R*298)),2))
print("Q3 K ΔG=-20kJ 298K =", round(math.exp(20000/(R*298)),0))
print("Q4 100h/50 =", 100/50)
print("Q5 降5kJ 298K =", round(math.exp(5000/(R*298)),3))
