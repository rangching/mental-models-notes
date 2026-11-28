"""EP25 競爭：Lotka–Volterra 競爭模型。"""
K1,K2,a12,a21=100,80,0.6,0.5
d=1-a12*a21
n1=(K1-a12*K2)/d; n2=(K2-a21*K1)/d
print("Q1 N1* =", round(n1,2)); print("Q2 N2* =", round(n2,2))
print("Q3 dN/dt =", 0.4*50*(1-50/100))
print("Q4 競爭損失 =", round(K1-n1,2))
print("Q5 最大成長率 rK/4 =", 0.4*100/4, "; r=0.2,K=300 →", 0.2*300/4)
