"""EP30 合作：重複囚徒困境。T5 R3 P1 S0。"""
T,R,P,S=5,3,1,0
print("Q1 δ≥", (T-R)/(T-P))
print("Q2 期望回合 =", 1/(1-0.8))
print("Q3 TFT vs TFT 10 =", 10*R)
print("Q4 TFT vs AllD 10 (TFT) =", S+9*P)
print("Q5 AllD (對 TFT) 10 =", T+9*P)
d=0.8
print("Q6 合作 =", R/(1-d), " 背叛 =", T+d*P/(1-d))
