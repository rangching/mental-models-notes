"""u04 思想實驗：落體、無知之幕。"""
import math
g=9.8
print("Q1 h=20 t =", round(math.sqrt(2*20/g),2))
print("Q2 h=80 t =", round(math.sqrt(2*80/g),2), " 倍數", round(math.sqrt(4),2))
print("Q3 綁一起 11/10 =", 11/10)
A=[10,20,30,40,100]; B=[28,30,32,34,36]
print("Q4 A平均 =", sum(A)/5, " B平均 =", sum(B)/5, " 最低差 =", min(B)-min(A))
print("Q5 10次重來 成功率30% 期望 =", 10*0.3, " 至少一次成功 =", round(1-0.7**10,4))
