#!/usr/bin/env python3
"""
A/B Experimentation & Sample-Size Engine (SME RKO Fintech — "Bank N")
Синтетический расчётный модуль PO-портфолио (без реальных данных банка):
1) Расчёт размера выборки на вариант (двусторонний z-тест долей, alpha=0.05, power=0.80/0.90).
2) Воспроизводимая Монте-Карло симуляция 2 экспериментов (seed=42) для демонстрации
   расчёта Lift, 95% ДИ, p-value, SRM-проверки, Guardrail-метрик и PO-решения.
"""
import csv
import math
import os
import random

OUT_DIR = os.path.dirname(os.path.abspath(__file__))


def norm_cdf(x: float) -> float:
    return 0.5 * (1.0 + math.erf(x / math.sqrt(2.0)))


def norm_ppf(p: float) -> float:
    # Рациональная аппроксимация Абрамовица — Стегана (точность < 4.5e-4)
    if p <= 0.0 or p >= 1.0:
        raise ValueError("p must be in (0, 1)")
    if p < 0.5:
        return -norm_ppf(1.0 - p)
    t = math.sqrt(-2.0 * math.log(1.0 - p))
    c0, c1, c2 = 2.515517, 0.802853, 0.010328
    d1, d2, d3 = 1.432788, 0.189269, 0.001308
    return t - (c0 + c1 * t + c2 * t * t) / (1.0 + d1 * t + d2 * t * t + d3 * t * t * t)


def sample_size_two_proportions(p0: float, mde_abs: float, alpha: float = 0.05, power: float = 0.80) -> int:
    """Размер выборки на 1 вариант для двустороннего z-теста двух долей."""
    p1 = p0 + mde_abs
    p_bar = 0.5 * (p0 + p1)
    z_alpha = norm_ppf(1.0 - alpha / 2.0)
    z_beta = norm_ppf(power)
    num = (z_alpha * math.sqrt(2.0 * p_bar * (1.0 - p_bar))
           + z_beta * math.sqrt(p0 * (1.0 - p0) + p1 * (1.0 - p1))) ** 2
    return math.ceil(num / (mde_abs ** 2))


def chi2_srm_pvalue(n_a: int, n_b: int) -> float:
    """p-value проверки Sample Ratio Mismatch (ожидаемый сплит 50/50, df=1)."""
    total = n_a + n_b
    exp = total / 2.0
    chi2 = ((n_a - exp) ** 2) / exp + ((n_b - exp) ** 2) / exp
    # Для df=1: p = erfc(sqrt(chi2/2)) = 2 * (1 - Phi(sqrt(chi2)))
    return 2.0 * (1.0 - norm_cdf(math.sqrt(chi2)))


def eval_proportion_ab(n_a: int, x_a: int, n_b: int, x_b: int, alpha: float = 0.05) -> dict:
    p_a = x_a / n_a
    p_b = x_b / n_b
    diff = p_b - p_a
    se = math.sqrt(p_a * (1.0 - p_a) / n_a + p_b * (1.0 - p_b) / n_b)
    z_alpha = norm_ppf(1.0 - alpha / 2.0)
    ci_low, ci_high = diff - z_alpha * se, diff + z_alpha * se
    p_pool = (x_a + x_b) / (n_a + n_b)
    se_pool = math.sqrt(p_pool * (1.0 - p_pool) * (1.0 / n_a + 1.0 / n_b))
    z_stat = diff / se_pool if se_pool > 0 else 0.0
    p_val = 2.0 * (1.0 - norm_cdf(abs(z_stat)))
    rel_lift = (diff / p_a) * 100.0 if p_a > 0 else 0.0
    return {
        "p_a": p_a, "p_b": p_b, "diff": diff, "rel_lift": rel_lift,
        "ci_low": ci_low, "ci_high": ci_high, "z": z_stat, "p_value": p_val,
        "srm_p": chi2_srm_pvalue(n_a, n_b),
    }


def main():
    # 1. Sample-size design matrix (CSV #1)
    design_rows = []
    # Exp-1: Витрина + калькулятор РКО (baseline CR визит->заявка = 20.0%, дневной трафик 125 визитов/день)
    for mde_pp in [4.0, 6.0, 8.0, 10.0]:
        mde = mde_pp / 100.0
        n80 = sample_size_two_proportions(0.20, mde, 0.05, 0.80)
        n90 = sample_size_two_proportions(0.20, mde, 0.05, 0.90)
        days80 = math.ceil((2 * n80) / 125.0)
        design_rows.append([
            "Exp-1: Витрина и калькулятор тарифов",
            "Визит -> Заявка (CR)",
            "20.0%",
            f"+{mde_pp:.1f} п.п. (+{round(mde_pp / 20.0 * 100)}%)",
            "alpha=0.05",
            "80%",
            n80,
            2 * n80,
            days80,
            n90,
        ])
    # Exp-2: In-app триггер апсейла "Старт" -> "Бизнес" (baseline CR апсейла за 30 дн = 12.0%, поток 55/день)
    for mde_pp in [3.0, 5.0, 7.0, 9.0]:
        mde = mde_pp / 100.0
        n80 = sample_size_two_proportions(0.12, mde, 0.05, 0.80)
        n90 = sample_size_two_proportions(0.12, mde, 0.05, 0.90)
        days80 = math.ceil((2 * n80) / 55.0)
        design_rows.append([
            "Exp-2: Апсейл «Старт» -> «Бизнес» (D30)",
            "Переход на платный тариф за 30 дн.",
            "12.0%",
            f"+{mde_pp:.1f} п.п. (+{round(mde_pp / 12.0 * 100)}%)",
            "alpha=0.05",
            "80%",
            n80,
            2 * n80,
            days80,
            n90,
        ])

    with open(os.path.join(OUT_DIR, "ab_experiments_design.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "Эксперимент", "Primary Metric", "Baseline", "MDE (абс. / отн.)",
            "Уровень значимости", "Мощность (1-beta)", "Выборка на вариант (80%)",
            "Итого выборка (2 варианта)", "Длительность (дней при плане трафика)", "Выборка на вариант (90%)"
        ])
        w.writerows(design_rows)

    # 2. Reproducible synthetic simulation (seed=42) for portfolio demonstration (CSV #2)
    rng = random.Random(42)

    # Exp-1 simulation: 50/50 split, N_A = 1750, N_B = 1750 (14 days @ 250/day)
    n1_a, n1_b = 1750, 1750
    x1_a = sum(1 for _ in range(n1_a) if rng.random() < 0.200)  # true 20.0%
    x1_b = sum(1 for _ in range(n1_b) if rng.random() < 0.275)  # true 27.5%
    # Guardrail Exp-1: доля платных тарифов (Бизнес+Профи) среди заявок (target >= 50%)
    paid1_a = sum(1 for _ in range(x1_a) if rng.random() < 0.54)
    paid1_b = sum(1 for _ in range(x1_b) if rng.random() < 0.55)
    # Guardrail Exp-1: доля автоотказов 115-ФЗ среди заявок (guardrail <= 25%)
    rej1_a = sum(1 for _ in range(x1_a) if rng.random() < 0.21)
    rej1_b = sum(1 for _ in range(x1_b) if rng.random() < 0.20)

    r1 = eval_proportion_ab(n1_a, x1_a, n1_b, x1_b)
    paid1 = eval_proportion_ab(x1_a, paid1_a, x1_b, paid1_b)
    rej1 = eval_proportion_ab(x1_a, rej1_a, x1_b, rej1_b)

    # Exp-2 simulation: 50/50 split, N_A = 1100, N_B = 1100 (40 days @ 55/day)
    n2_a, n2_b = 1100, 1100
    x2_a = sum(1 for _ in range(n2_a) if rng.random() < 0.120)  # true 12.0% email
    x2_b = sum(1 for _ in range(n2_b) if rng.random() < 0.185)  # true 18.5% in-app calculator
    # Guardrail Exp-2: отток/churn за 30 дней (guardrail <= 8.0%)
    ch2_a = sum(1 for _ in range(n2_a) if rng.random() < 0.065)
    ch2_b = sum(1 for _ in range(n2_b) if rng.random() < 0.068)
    # Secondary Exp-2: активация D14 (>=3 операции)
    act2_a = sum(1 for _ in range(n2_a) if rng.random() < 0.61)
    act2_b = sum(1 for _ in range(n2_b) if rng.random() < 0.67)

    r2 = eval_proportion_ab(n2_a, x2_a, n2_b, x2_b)
    ch2 = eval_proportion_ab(n2_a, ch2_a, n2_b, ch2_b)
    act2 = eval_proportion_ab(n2_a, act2_a, n2_b, act2_b)

    # Exp-3 (negative example — honest PO discipline: DON'T ship tests that hurt core flow!)
    # Exp-3: Поп-ап допродажи эквайринга сразу на экране резерва счёта (отвлекает и роняет подписание)
    n3_a, n3_b = 1200, 1200
    x3_a = sum(1 for _ in range(n3_a) if rng.random() < 0.680)  # базовый CR резерв -> подписание
    x3_b = sum(1 for _ in range(n3_b) if rng.random() < 0.600)  # просадка -8.0 п.п.
    r3 = eval_proportion_ab(n3_a, x3_a, n3_b, x3_b)

    sim_rows = [
        [
            "Exp-1", "Калькулятор тарифов vs PDF (Витрина)", "CR визит -> заявка",
            n1_a, n1_b, f"{r1['p_a']*100:.2f}%", f"{r1['p_b']*100:.2f}%",
            f"+{r1['diff']*100:.2f} п.п.", f"+{r1['rel_lift']:.1f}%",
            f"[{r1['ci_low']*100:+.2f}; {r1['ci_high']*100:+.2f}] п.п.",
            f"{r1['z']:.2f}", f"{r1['p_value']:.6f}", f"{r1['srm_p']:.3f}",
            f"OK (платные {paid1['p_b']*100:.1f}%, 115-ФЗ отказ {rej1['p_b']*100:.1f}%)",
            "SHIP (раскатывать на 100%)",
        ],
        [
            "Exp-2", "In-app триггер апсейла «Старт» -> «Бизнес»", "Апсейл за 30 дней",
            n2_a, n2_b, f"{r2['p_a']*100:.2f}%", f"{r2['p_b']*100:.2f}%",
            f"+{r2['diff']*100:.2f} п.п.", f"+{r2['rel_lift']:.1f}%",
            f"[{r2['ci_low']*100:+.2f}; {r2['ci_high']*100:+.2f}] п.п.",
            f"{r2['z']:.2f}", f"{r2['p_value']:.6f}", f"{r2['srm_p']:.3f}",
            f"OK (churn {ch2['p_b']*100:.1f}% <= 8%; D14 {act2['p_b']*100:.1f}%)",
            "SHIP (раскатывать + мониторинг churn)",
        ],
        [
            "Exp-3", "Баннер эквайринга на экране резерва счёта", "CR резерв -> подписание",
            n3_a, n3_b, f"{r3['p_a']*100:.2f}%", f"{r3['p_b']*100:.2f}%",
            f"{r3['diff']*100:+.2f} п.п.", f"{r3['rel_lift']:+.1f}%",
            f"[{r3['ci_low']*100:+.2f}; {r3['ci_high']*100:+.2f}] п.п.",
            f"{r3['z']:.2f}", f"{r3['p_value']:.4f}", f"{r3['srm_p']:.3f}",
            "WARN (просадка основного шага онбординга)",
            "ROLLBACK (не выкатывать, перенести на D7)",
        ],
    ]

    with open(os.path.join(OUT_DIR, "ab_synthetic_results.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow([
            "ID", "Эксперимент", "Primary Metric", "N (Control)", "N (Treatment)",
            "Control", "Treatment", "Abs Lift", "Rel Lift", "95% CI",
            "z-stat", "p-value", "SRM p-value", "Guardrails", "Решение PO"
        ])
        w.writerows(sim_rows)

    print("=== DESIGN TABLE ===")
    for row in design_rows:
        print(row)
    print("\n=== SYNTHETIC SIMULATION RESULTS (seed=42) ===")
    for row in sim_rows:
        print(row)


if __name__ == "__main__":
    main()
