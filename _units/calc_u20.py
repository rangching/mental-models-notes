"""EP20 活化能：Arrhenius k=A exp(-Ea/RT)。"""
import math
R=8.314
print("Q1 50kJ 300->310K 倍率 =", round(math.exp(50000/R*(1/300-1/310)),3))
print("Q2 Ea 50->40kJ 於300K 倍率 =", round(math.exp(10000/(R*300)),2))
print("Q3 exp(-Ea/RT) ×1e-9 =", round(math.exp(-50000/(R*300))/1e-9,3))
print("Q4 50kJ 300->320K 倍率 =", round(math.exp(50000/R*(1/300-1/320)),3))
print("Q5 Ea 80kJ 300->310K 倍率 =", round(math.exp(80000/R*(1/300-1/310)),3))
