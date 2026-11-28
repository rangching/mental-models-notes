"""EP18 速度：v=Δx/Δt、動能 KE=½mv²、位能 mgh。"""
import math
print("Q1 位移 (3東,4北) 1小時 |v| =", math.hypot(3,4))
print("Q2 6km東+2km西 共1小時 平均速度 =", (6-2)/1)
print("Q3 60*cos60 =", round(60*math.cos(math.radians(60)),2))
print("Q4 KE 1500kg 20m/s =", 0.5*1500*20**2)
print("Q5 速度加倍 KE 倍數 =", (0.5*1500*40**2)/(0.5*1500*20**2))
print("Q6 mgh 2kg 3m =", round(2*9.8*3,1))
