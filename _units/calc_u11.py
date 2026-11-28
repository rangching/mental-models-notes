"""u11 必要與充分。"""
print("Q1 4必要各0.8 =", round(0.8**4,4))
pw=1-0.8*0.9
print("Q2 地濕 =", round(pw,4), " P(雨|濕) =", round(0.2/pw,4))
print("Q3 蘊涵為真組合數 =", sum(1 for P in (0,1) for Q in (0,1) if (not P) or Q))
print("Q4 5元件各0.98 =", round(0.98**5,4))
print("Q5 必要且充分：8條件各0.95 =", round(0.95**8,4))
